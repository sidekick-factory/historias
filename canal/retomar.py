"""Retomar lo guardado (7): antes de empezar una historia nueva, la fábrica busca un video que quedó a medias (su
paquete «video-<nombre>» de una corrida anterior) y lo termina, en vez de gastar desde cero.

    python canal/retomar.py elegir <idioma>                 # imprime nombre=… y art=… del pendiente (o nada)
    python canal/retomar.py traer <art_id> <carpeta>        # baja el paquete y lo deja listo para «producir»
    python canal/retomar.py boton [nombre]                  # 21-dic: el botón «Retomar una historia cortada» (retomar.yml)

Pendiente = el registro dice que esa historia no dejó video, se intentó una sola vez, su paquete no venció y su hueco
(carril-idioma-nicho) no lo terminó ya otra tanda (5-dic: así no se rehace la misma historia).
Cada historia se retoma como mucho una vez (dos intentos en total): si tampoco sale, queda en la biblioteca y no se insiste.
Se elige la más nueva del idioma pedido.
"""
import io
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
RAIZ = Path(__file__).resolve().parent.parent
MOTOR = RAIZ / "base" / "motor"
CARPETAS_MOTOR = ["src", "kit", "vendor", "fuentes"]       # lo que _monta_escena copia del motor (sin tocar la plantilla)


def gh_json(ruta):
    r = subprocess.run(["gh", "api", ruta], capture_output=True, text=True)
    try:
        return json.loads(r.stdout or "{}")
    except ValueError:
        return {}


def registro():
    out = []
    f = RAIZ / "canal" / "registro.jsonl"
    for l in (f.read_text(encoding="utf-8").splitlines() if f.exists() else []):
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def hueco(nombre):
    """El «hueco» de la cadena sin la fecha-hora de la tanda: «20261202-2347-c2-en-hackers…» -> «c2-en-hackers…».
    5-dic-2026: dos tandas distintas usan el mismo hueco; si una ya lo terminó, la otra es la misma historia repetida."""
    return re.sub(r"^\d{8}-\d{4}-", "", nombre)


def descartados():
    """7-dic: paquetes cuya HISTORIA ya existe (lo decide canal/temas.py al abrirlos); uno por línea."""
    f = RAIZ / "canal" / "descartados.txt"
    return {l.strip() for l in f.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")} if f.exists() else set()


def candidatos_a_retomar(reg, arts, idioma, fuera=frozenset()):
    """Paquetes guardados que vale la pena terminar. Pura (sin red) para poder probarla.
    7-dic: ya no se descarta por «hueco» (el lugar en la fila no dice qué historia es: así se perdían historias nuevas);
    se descarta por la historia, con canal/temas.py, al abrir el paquete. Lo descartado queda en canal/descartados.txt."""
    intentos, ok = {}, set()
    for x in reg:
        n = x.get("nombre") or ""
        intentos[n] = intentos.get(n, 0) + 1
        if x.get("ok"):
            ok.add(n)
    out = []
    for a in arts:
        n = a["name"][6:] if a["name"].startswith("video-") else ""
        if not n or a.get("expired") or n in ok or intentos.get(n, 0) != 1:
            continue
        if re.search(r"^\d{8}-v[0-9a-f]{4}-", n):          # 4-dic: los paquetes de «Convertir idioma» no son videos a medias
            continue
        if n in fuera:
            continue                                           # 7-dic: su historia ya existe (canal/descartados.txt)
        if not (f"-{idioma.lower()}-" in n or (idioma.startswith("es") and "-es-" in n)):
            continue
        out.append((a["created_at"], n, a["id"]))
    return out


def artefacto_de(nombre):
    """17-dic: el paquete guardado MÁS NUEVO de un video por su nombre exacto (para terminarlo sí o sí). None si no hay o venció."""
    arts = gh_json(f"repos/{REPO}/actions/artifacts?name=video-{nombre}&per_page=20").get("artifacts", [])
    vivos = [(a["created_at"], a["id"]) for a in arts if not a.get("expired") and a.get("name") == f"video-{nombre}"]
    return max(vivos)[1] if vivos else None


# ---- 21-dic-2026 · El botón «Retomar una historia cortada» (.github/workflows/retomar.yml) ----
# Para una historia que se cortó por el tope de horas de GitHub, el límite del plan de Claude o una API sin saldo o caída.
# Termina ESA historia desde su paquete guardado (lo ya hecho no se rehace ni se vuelve a pagar). A diferencia de la retoma
# automática, no importa cuántas veces se intentó: apretar el botón es a propósito.
NOMBRE_OK = re.compile(r"\d{8}-\d{4}-c\d-[a-z0-9-]{3,80}")   # el mismo que exige canal/plan.py para «retomar»
VIVAS = ("queued", "in_progress", "waiting", "requested", "pending")
PUERTAS = ((1, "investigacion.md", "investigación"), (2, "guion.txt", "guion"), (3, "voz/palabras.json", "voz"),
           (4, "planos.md", "planos"), (5, "escena/actos", "escenas armadas"), (6, "audio/mezcla.wav", "sonido"),
           (7, "renders/previa.mp4", "previa"))


def cortadas(reg, arts, fuera=frozenset()):
    """Historias cortadas que el botón puede retomar, la más nueva primero. Pura.
    Cortada = nunca salió bien con ese nombre y su paquete «video-<nombre>» sigue guardado (GitHub lo guarda 7 días)."""
    ultima, ok = {}, set()
    for x in reg:
        n = x.get("nombre") or ""
        if n:
            ultima[n] = x
            if x.get("ok"):
                ok.add(n)
    vivos = {}
    for a in arts:
        nom = a.get("name") or ""
        n = nom[6:] if nom.startswith("video-") else ""
        if n and not a.get("expired") and (n not in vivos or a["created_at"] > vivos[n][0]):
            vivos[n] = (a["created_at"], a["id"])
    out = [{"nombre": n, "art": vivos[n][1], "guardado": vivos[n][0], "registro": x}
           for n, x in ultima.items() if n not in ok and n not in fuera and n in vivos and NOMBRE_OK.fullmatch(n)]
    return sorted(out, key=lambda c: c["guardado"], reverse=True)


def en_marcha(nombre, pedido, runs):
    """La corrida viva que ya está haciendo o retomando esta historia (o None). Pura: así el botón no la lanza dos veces."""
    for r in runs:
        t = r.get("display_title") or ""
        if r.get("status") in VIVAS and (f"retoma {nombre}" in t or (pedido and f"pedido {pedido}" in t)):
            return r
    return None


def orden_boton(c):
    """Los datos de la corrida que termina la historia c. Pura. Mismo carril y pedido que tenía: al salir bien, el pedido de
    Studio queda hecho y la traducción sale como siempre."""
    x = c["registro"]
    out = ["carril=1", f"retomar={c['nombre']}", f"traducir={'no' if x.get('sin_traduccion') else 'si'}"]
    if x.get("pedido"):
        out.append(f"pedido={x['pedido']}")
    return out


def resumen(c):
    """Lo que ya estaba hecho y lo que gastó, en palabras simples (para el resumen de la corrida del botón). Pura."""
    x = c["registro"]
    g = x.get("gasto") or {}
    etapas = ", ".join(sorted((g.get("por_etapa") or {}).keys())) or "sin datos"
    return [f"### Retomando «{c['nombre']}»",
            f"- Paquete guardado: {c['guardado'][:16].replace('T', ' ')} UTC (se termina desde ahí; no empieza de cero)",
            f"- Ya estaba hecho y no se rehace: {etapas}",
            f"- Lo que ya gastó (no se vuelve a pagar): {round(float(g.get('total_usd') or x.get('coste_claude_usd') or 0), 2)} USD de uso",
            f"- Idioma: {x.get('idioma', '?')} · pedido de Studio: {x.get('pedido') or 'ninguno'}"]


def boton(nombre=""):
    nombre = (nombre or "").strip()
    sumario = os.environ.get("GITHUB_STEP_SUMMARY")

    def decir(lineas, error=False):
        print("\n".join(lineas))
        if sumario:
            with open(sumario, "a", encoding="utf-8") as f:
                f.write("\n".join(lineas) + "\n")
        if error:
            sys.exit(1)

    if nombre and not NOMBRE_OK.fullmatch(nombre):
        decir([f"::error title=Nombre raro::«{nombre[:80]}» no es un nombre de historia (ejemplo: 20261221-1133-c1-en-estafas-timos-y-trampas)"], True)
    arts = gh_json(f"repos/{REPO}/actions/artifacts?per_page=100").get("artifacts", [])
    lista = cortadas(registro(), arts, descartados())
    if nombre:
        lista = [c for c in lista if c["nombre"] == nombre]
        if not lista:
            decir([f"::error title=No la puedo retomar::«{nombre}» ya salió bien, ya se descartó o su paquete venció (se guardan 7 días). No empiezo otra en su lugar."], True)
    if not lista:
        decir(["No hay ninguna historia cortada con su paquete guardado: no hay nada que retomar."])
        return
    c = lista[0]
    runs = gh_json(f"repos/{REPO}/actions/workflows/historia.yml/runs?per_page=50").get("workflow_runs")
    if runs is None:
        decir(["::error title=No pude ver las corridas::no lanzo nada para no hacer la misma historia dos veces"], True)
    viva = en_marcha(c["nombre"], c["registro"].get("pedido"), runs)
    if viva:
        decir([f"«{c['nombre']}» ya está en marcha: {viva.get('html_url', '')}. No lanzo otra."])
        return
    r = subprocess.run(["gh", "workflow", "run", "historia.yml", "-R", REPO, *[y for x in orden_boton(c) for y in ("-f", x)]],
                       capture_output=True, text=True)
    if r.returncode:
        decir([f"::error title=No pude lanzarla::{(r.stderr or r.stdout).strip()[:200]}"], True)
    otras = [o["nombre"] for o in lista[1:6]]
    decir(resumen(c) + ["", f"Lanzada en «Historia del dia» como «retoma {c['nombre']}»."]
          + ([f"Otras cortadas que se pueden retomar: {', '.join(otras)}"] if otras else []))


def elegir(idioma):
    arts = gh_json(f"repos/{REPO}/actions/artifacts?per_page=100").get("artifacts", [])
    candidatos = candidatos_a_retomar(registro(), arts, idioma, descartados())
    if not candidatos:
        return None
    _, n, art = max(candidatos)
    return n, art


def traer(art, carpeta):
    r = subprocess.run(["gh", "api", f"repos/{REPO}/actions/artifacts/{art}/zip"], capture_output=True)
    if r.returncode:
        sys.exit(f"no pude bajar el paquete {art}")
    v = Path(carpeta)
    v.mkdir(parents=True, exist_ok=True)
    zipfile.ZipFile(io.BytesIO(r.stdout)).extractall(v)
    _preparar(v)


def traer_guardado(nombre, carpeta):
    """22-dic: el paquete guardado PARA SIEMPRE en el Release «paquetes» (los artefactos vencen a los 7 días). False si no está."""
    import tarfile
    import tempfile
    with tempfile.TemporaryDirectory() as t:
        r = subprocess.run(["gh", "release", "download", "paquetes", "-R", REPO, "-p", f"{nombre}.tgz", "-D", t],
                           capture_output=True, text=True)
        tgz = Path(t) / f"{nombre}.tgz"
        if r.returncode or not tgz.is_file():
            return False
        v = Path(carpeta)
        v.mkdir(parents=True, exist_ok=True)
        with tarfile.open(tgz) as tf:
            seguros = [m for m in tf.getmembers() if not m.name.startswith(("/", "..")) and ".." not in Path(m.name).parts
                       and (m.isfile() or m.isdir())]
            tf.extractall(v, members=seguros)
    _preparar(v)
    return True


def _preparar(v):
    dentro = v / v.name                       # por si el paquete trae la carpeta del video dentro
    if not (v / "encargo.json").exists() and (dentro / "encargo.json").exists():
        for x in dentro.iterdir():
            shutil.move(str(x), str(v / x.name))
        dentro.rmdir()
    # el paquete viaja sin el motor (pesa): se vuelve a copiar, sin pisar historia.js ni los platós ya hechos
    escena = v / "escena"
    if escena.is_dir():
        for c in CARPETAS_MOTOR:
            if (MOTOR / c).is_dir():
                shutil.copytree(MOTOR / c, escena / "motor" / c, dirs_exist_ok=True)
    # el encargo se termina con el modelo de ahora (Sonnet), no con el que lo empezó
    enc = v / "encargo.json"
    if enc.exists():
        e = json.loads(enc.read_text(encoding="utf-8"))
        e["modelo"] = os.environ.get("FABRICA_MODELO", e.get("modelo"))
        e["retomado"] = True
        enc.write_text(json.dumps(e, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # cuántas sesiones traía, para medir aparte lo que cuesta terminarla
    (v / "retomado.txt").write_text(str(len(list(v.glob("sesion-*.jsonl")))), encoding="utf-8")
    hecho = [p for p, q in ((1, "investigacion.md"), (2, "guion.txt"), (3, "voz/palabras.json"), (4, "planos.md"),
                            (5, "escena/actos"), (6, "audio/mezcla.wav"), (7, "renders/previa.mp4")) if (v / q).exists()]
    print(f"retomado {v.name}: ya tenía las puertas {hecho or 'ninguna'}")


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "elegir":
        e = elegir(sys.argv[2])
        if e:
            print(f"nombre={e[0]}\nart={e[1]}")
    elif len(sys.argv) > 3 and sys.argv[1] == "traer":
        traer(sys.argv[2], sys.argv[3])
    elif len(sys.argv) > 3 and sys.argv[1] == "traer-guardado":
        sys.exit(0 if traer_guardado(sys.argv[2], sys.argv[3]) else 4)
    elif len(sys.argv) > 1 and sys.argv[1] == "boton":
        boton(sys.argv[2] if len(sys.argv) > 2 else "")
    else:
        print(__doc__)
