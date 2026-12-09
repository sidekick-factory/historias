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
        out.update({"max_por_dia": 10 ** 6 if p.get("seguir") else p["producir"], "pausa": not plan_studio.produce_hoy(p),
                    "fuente": "Plan del día de Studio" + (" · seguir produciendo" if p.get("seguir") else "")})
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
    """Historias con video hechas hoy (día de Argentina). 8-dic: una historia = su video + su traducción, así que las
    traducciones (las que traen «conversion_de») no suman aparte: «6 por día» son 6 historias, en los dos idiomas."""
    hoy = (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    return sum(1 for x in (registro() if reg is None else reg)
               if (x.get("dia") or x.get("fecha")) == hoy and x.get("ok") and not x.get("conversion_de"))


WORKFLOWS = ("historia.yml", "motor-perillas.yml")   # 9-dic: los dos motores cuentan como carril vivo


def corridas():
    """Las corridas de los dos motores (historia.yml y motor-perillas.yml), las más nuevas primero."""
    out = []
    for w in WORKFLOWS:
        r = json.loads(gh("api", f"repos/{REPO}/actions/workflows/{w}/runs?per_page=40", ok=True) or "{}")
        out += r.get("workflow_runs", [])
    return sorted(out, key=lambda r: r.get("created_at") or "", reverse=True)


def carril_de(run):
    t = run.get("display_title") or ""
    return t.rsplit("carril ", 1)[1].split()[0] if "carril " in t else None


def motor_video():
    """9-dic: qué motor hace los videos (Studio, Plan del día → «Motor»). Sin dato o sin plan = perillas."""
    try:
        import plan_studio
        p = plan_studio.leer()
        return (p or {}).get("motorVideo", "perillas")
    except Exception:  # noqa: BLE001
        return "perillas"


def idioma_siguiente(reg):
    """Alterna idiomas: el contrario del último original con video (las traducciones no cuentan). Pura."""
    for x in reversed(reg):
        if x.get("ok") and not x.get("conversion_de") and x.get("idioma"):
            return otro_idioma(x["idioma"])
    return "es-MX"


def lanzar(carril):
    if motor_video() == "actual":
        gh("workflow", "run", "historia.yml", "-R", REPO, "-f", f"carril={carril}")
        print(f"carril {carril}: arrancado (motor actual)")
        return
    idioma = idioma_siguiente(registro())
    # el motor con perillas vive en su rama: Kaggle con GPU (si no responde, GitHub), IA plan o API según Studio,
    # y al terminar su traducción y la siguiente del carril
    gh("workflow", "run", "motor-perillas.yml", "-R", REPO, "--ref", "motor-perillas", "-f", "tarea=piloto",
       "-f", f"idioma={idioma}", "-f", "render=kaggle", "-f", "traducir=si", "-f", "motor=studio", "-f", f"carril={carril}")
    print(f"carril {carril}: arrancado (motor con perillas, {idioma})")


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


def traducciones_pendientes(reg, vivos, ahora=None):
    """8-dic: originales de los últimos 3 días con video y sin su traducción terminada. Cada historia sale siempre en
    los dos idiomas: si la traducción falló o no arrancó, el vigía la vuelve a lanzar (máximo 2 fallos por historia).
    No se lanza si ya corre una conversión de ese video (vivos = nombres de origen con corrida viva). Pura: se prueba sin red."""
    ahora = ahora or datetime.now(timezone.utc)
    desde = (ahora - timedelta(days=3, hours=3)).strftime("%Y-%m-%d")
    hechas, fallos = set(), {}
    for x in reg:
        o = x.get("conversion_de")
        if o and x.get("ok"):
            hechas.add(o)
        elif o:
            fallos[o] = fallos.get(o, 0) + 1
    out = []
    for x in reg:
        n = x.get("nombre") or ""
        if (not x.get("ok") or x.get("conversion_de") or re.match(r"^\d{8}-v[0-9a-f]{4}-", n)
                or (x.get("dia") or x.get("fecha") or "") < desde or n in hechas or n in vivos or fallos.get(n, 0) >= 2):
            continue
        if ya_en_el_otro_idioma(n, x.get("idioma")):
            continue        # 8-dic: esa historia ya existe en el otro idioma (registro único): no se repite
        if (n, x.get("idioma")) not in out:
            out.append((n, x.get("idioma")))
    return out


def ya_en_el_otro_idioma(nombre, idioma, temas_d=None):
    try:
        import temas
        h = temas.historia_de_video(nombre, temas_d)
        return bool(h) and otro_idioma(idioma)[:2].lower() in h.get("idiomas", [])
    except Exception:  # noqa: BLE001
        return False


def conversiones_vivas():
    r = json.loads(gh("api", f"repos/{REPO}/actions/workflows/convertir.yml/runs?per_page=30", ok=True) or "{}")
    vivos = set()
    for x in r.get("workflow_runs", []):
        if x.get("status") in ("queued", "in_progress", "waiting", "requested", "pending"):
            m = re.match(r"Convertir (\S+) a ", x.get("display_title") or "")
            if m:
                vivos.add(m.group(1))
    return vivos


def vigia():
    # 8-dic: primero, que ninguna historia quede sin su traducción (aunque la fábrica esté en pausa o en el tope)
    try:
        for n, idioma in traducciones_pendientes(registro(), conversiones_vivas()):
            print(f"{n}: le falta la traducción; la lanzo")
            traducir(n, idioma)
    except Exception as e:  # noqa: BLE001  (nunca frena la cadena)
        print(f"no pude revisar traducciones pendientes: {e}")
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
    # 8-dic: se mira por el NOMBRE del video (anotado al producir), no por su carpeta: en el vigía la carpeta no existe
    # y por eso se relanzó la KGB. Si el video no está anotado, se mira el texto de su carpeta (si la hay).
    try:
        import temas
        v = AQUI.parent / "base" / "videos" / nombre
        h = temas.historia_de_video(nombre) or (temas.buscar(temas.texto_de(v)) if v.is_dir() else None)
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
    elif len(sys.argv) > 1 and sys.argv[1] == "probar":
        # 8-dic: con el registro real, el vigía no relanza ninguna traducción de una historia que ya existe en el otro idioma
        import temas
        reg = [json.loads(l) for l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
        for dia in ("2026-12-08T20:00:00", "2026-12-09T02:00:00"):
            pend = traducciones_pendientes(reg, set(), datetime.fromisoformat(dia).replace(tzinfo=timezone.utc))
            for n, idioma in pend:
                h = temas.historia_de_video(n)
                assert not (h and otro_idioma(idioma)[:2] in h.get("idiomas", [])), f"relanzaría una repetida: {n}"
        assert ya_en_el_otro_idioma("20261202-2347-c2-en-hackers-y-tecnolog-a", "en")       # la KGB ya está en español
        assert ya_en_el_otro_idioma("20261208-p18b0-es-mx-estafas-timos-y-tram", "es-MX")   # el aceite ya está en inglés
        assert not ya_en_el_otro_idioma("video-que-no-existe", "en")
        assert idioma_siguiente([{"ok": True, "idioma": "en"}, {"ok": True, "idioma": "es-MX", "conversion_de": "x"}]) == "es-MX"
        assert idioma_siguiente([{"ok": True, "idioma": "es-MX"}]) == "en" and idioma_siguiente([]) == "es-MX"
        assert carril_de({"display_title": "Perillas piloto en carril 1"}) == "1" and carril_de({"display_title": "Historia carril 2"}) == "2"
        print("cadena: 6 pruebas ok (no relanza traducciones repetidas; alterna idiomas; ve los dos motores)")
    else:
        print(__doc__)
