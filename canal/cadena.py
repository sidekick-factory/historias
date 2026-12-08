"""La fábrica en cadena (5): varias filas («carriles») que trabajan a la vez; cada una, al terminar una historia,
pide la siguiente al instante. Un vigía revisa cada rato que cada carril tenga una corrida viva.

    python canal/cadena.py siguiente 3   # al final de una corrida del carril 3: pide la siguiente si corresponde
    python canal/cadena.py vigia         # arranca los carriles que no tienen ninguna corrida viva
    python canal/cadena.py traducir <nombre> <idioma>   # 4-dic: al terminar un video, lanza su traducción al otro idioma

Se controla con canal/fila.json: {"simultaneas": 6, "max_por_dia": 40, "pausa": false}.
Carriles impares = español, pares = inglés (lo decide canal/plan.py).
"""
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
AQUI = Path(__file__).resolve().parent


def gh(*a, ok=False):
    r = subprocess.run(["gh", *a], capture_output=True, text=True)
    if r.returncode and not ok:
        raise RuntimeError((r.stderr or r.stdout).strip()[:300])
    return r.stdout


def fila():
    try:
        f = json.loads((AQUI / "fila.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        f = {}
    out = {"simultaneas": max(0, min(int(f.get("simultaneas", 6)), 12)), "max_por_dia": int(f.get("max_por_dia", 40)),
           "pausa": bool(f.get("pausa", False)), "fuente": "canal/fila.json"}
    # 8-dic: si Studio dejó su «Plan del día», manda él: cuántas por día, si produce sola y si hoy no se produce.
    import plan_studio
    p = plan_studio.leer()
    if p is not None:
        out.update({"max_por_dia": p["producir"], "pausa": not plan_studio.produce_hoy(p), "fuente": "Plan del día de Studio"})
    return out


def registro():
    """El registro más nuevo de main (una línea por corrida)."""
    txt = gh("api", f"repos/{REPO}/contents/canal/registro.jsonl", "-H", "Accept: application/vnd.github.raw", ok=True)
    out = []
    for l in txt.splitlines():
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def hechas_hoy(reg=None):
    """Historias con video hechas hoy (día de Argentina)."""
    hoy = (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    return sum(1 for x in (registro() if reg is None else reg) if (x.get("dia") or x.get("fecha")) == hoy and x.get("ok"))


def corridas():
    """Las corridas de historia.yml, las más nuevas primero (solo lo que hace falta)."""
    r = json.loads(gh("api", f"repos/{REPO}/actions/workflows/historia.yml/runs?per_page=60", ok=True) or "{}")
    return r.get("workflow_runs", [])


def carril_de(run):
    t = run.get("display_title") or ""
    return t.rsplit("carril ", 1)[1].split()[0] if "carril " in t else None


def lanzar(carril):
    gh("workflow", "run", "historia.yml", "-R", REPO, "-f", f"carril={carril}")
    print(f"carril {carril}: arrancado")


def puede(f):
    if f["pausa"]:
        print(f"la fila está en pausa ({f.get('fuente', 'canal/fila.json')})")
        return False
    n = hechas_hoy()
    if n >= f["max_por_dia"]:
        print(f"ya hay {n} historias hoy (tope {f['max_por_dia']})")
        return False
    return True


def siguiente(carril):
    f = fila()
    if int(carril) > f["simultaneas"]:
        print(f"carril {carril} apagado (simultaneas={f['simultaneas']})")
        return
    if puede(f):
        lanzar(carril)


def vigia():
    f = fila()
    if not puede(f):
        return
    runs = corridas()
    sin_video = {str(x.get("run")): True for x in registro() if not x.get("ok")}
    vivos = {carril_de(r) for r in runs if r.get("status") in ("queued", "in_progress", "waiting", "requested", "pending")}
    ahora = datetime.now(timezone.utc)
    for c in range(1, f["simultaneas"] + 1):
        c = str(c)
        if c in vivos:
            continue
        ult = next((r for r in runs if carril_de(r) == c and r.get("status") == "completed"), None)
        # «falló» = la corrida falló o terminó sin video (el registro dice ok: false)
        if ult and (ult.get("conclusion") != "success" or sin_video.get(str(ult.get("id")))):
            fin = datetime.strptime(ult["updated_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
            if ahora - fin < timedelta(minutes=40):
                print(f"carril {c}: la última falló hace poco; espero antes de reintentar")
                continue
        lanzar(c)


def otro_idioma(idioma):
    return "en" if (idioma or "").lower().startswith("es") else "es-MX"


def traducir(nombre, idioma):
    """Lanza «Convertir idioma» (GitHub, en paralelo; no usa el agente caro) con el video recién hecho como origen.
    No se frena por el cierre: sea «claro», «dudoso» o «sin_revisar», la traducción corre (decide Stephano al aprobar).
    Salvo que fila.json diga «traducir»: false, que el video ya sea una traducción, o que ya exista su traducción."""
    if fila_extra().get("traducir", True) is False:
        print("traducción automática apagada (canal/fila.json: traducir=false)")
        return
    if re.match(r"^\d{8}-v[0-9a-f]{4}-", nombre):
        print("este video ya es una traducción: no se vuelve a traducir")
        return
    destino = otro_idioma(idioma)
    hechas = [x for x in registro() if x.get("conversion_de") == nombre and x.get("ok") and (x.get("idioma") or "").lower()[:2] == destino.lower()[:2]]
    if hechas:
        print(f"{nombre} ya tiene su traducción ({hechas[-1].get('nombre')})")
        return
    # 7-dic: si esa historia ya existe en el otro idioma (otra tanda la hizo), no se traduce (canal/temas.py)
    try:
        import temas
        v = AQUI.parent / "base" / "videos" / nombre
        h = temas.buscar(temas.texto_de(v)) if v.is_dir() else None
        if h and destino.lower()[:2] in h.get("idiomas", []):
            print(f"«{h.get('titulo') or h['id']}» ya existe en {destino}: no se traduce")
            return
    except Exception as e:  # noqa: BLE001  (el registro nunca frena la cadena)
        print(f"no pude mirar temas.json: {e}")
    gh("workflow", "run", "convertir.yml", "-R", REPO, "-f", f"origen={nombre}", "-f", f"idioma={destino}")
    print(f"traducción lanzada: {nombre} → {destino}")


def fila_extra():
    try:
        return json.loads((AQUI / "fila.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "siguiente":
        siguiente(sys.argv[2])
    elif len(sys.argv) > 3 and sys.argv[1] == "traducir":
        try:
            traducir(sys.argv[2], sys.argv[3])
        except Exception as e:                       # una traducción que no arranca nunca frena la cadena
            print(f"no pude lanzar la traducción: {e}")
    elif len(sys.argv) > 1 and sys.argv[1] == "vigia":
        vigia()
    else:
        print(__doc__)
