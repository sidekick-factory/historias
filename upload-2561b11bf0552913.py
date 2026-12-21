"""Motor con perillas (rama motor-perillas, 8-dic-2026): la IA escribe el guion y una FICHA corta; el video lo arma código
con platós del catálogo, que se cargan tal cual y solo se les giran perillas. Lo que falta se crea en ese momento, ya como
plató con perillas, y queda en el catálogo para siempre (así cada vez se crea menos).

    python canal/perillas/fabrica.py cosechar                 # baja de los paquetes guardados la escena COMPLETA (platós + piezas)
    python canal/perillas/fabrica.py catalogo                 # arma biblioteca/perillas/ (platós que cargan solos, con su esquema)
    python canal/perillas/fabrica.py nuevo <carpeta> <idioma> [<nicho>] [<idea>]   # encargo + escena (copia del motor)
    python canal/perillas/fabrica.py guion <carpeta>          # investigación + guion (Sonnet con búsqueda web, 1 llamada)
    python canal/perillas/fabrica.py ficha <carpeta>          # ficha del video (Sonnet, 1 llamada + 1 arreglo si hace falta)
    python canal/perillas/fabrica.py construir <carpeta>      # los platós que la ficha pide y no existen (uno por llamada)
    python canal/perillas/fabrica.py montar <carpeta>         # después de la voz: historia, actos, platós y sonido, por código
    python canal/perillas/fabrica.py informe <carpeta>        # gasto por etapa + uso del catálogo (para el registro)
    python canal/perillas/fabrica.py probar                   # pruebas sin red

El gasto de cada llamada se apunta en <carpeta>/perillas-gasto.json (por etapa) y en sesiones.jsonl (lo suma publicar.py).
"""
from __future__ import annotations

import hashlib
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
import zipfile
from datetime import datetime, timezone
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
BASE = RAIZ / "base"
MOTOR = BASE / "motor"
BIB = RAIZ / "biblioteca"
CAT = BIB / "perillas"
KITS = BIB / "kits"
REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
MODELO = os.environ.get("PERILLAS_MODELO", "claude-sonnet-5-5")
sys.path.insert(0, str(RAIZ / "canal"))
sys.path.insert(0, str(AQUI))

import contexto                                   # noqa: E402  (capas duras: época, lugar, institución)
import ojos                                       # noqa: E402  (los ojos del constructor: fotos del plato y reglas)

LUCES = ["dia", "amanecer", "atardecer", "noche", "interior_calido", "interior_frio"]
PLANOS = ["detalle", "primer", "medio", "americano", "entero", "conjunto", "general", "gran_general"]
TRANSICIONES = ["corte", "destello", "fundido", "barrido"]
MODOS_CAM = ["rafaga", "suave", "lineal", "corte"]
LUZ_INTERIOR = ["interior_calido", "interior_frio"]
LUZ_EXTERIOR = ["dia", "amanecer", "atardecer", "noche"]
PISOS = ["sillares", "ladrillo", "tablones", "madera", "tejas", "paja", "enlucido", "hierba", "tierra", "adoquin",
         "baldosa", "chapa", "hormigon", "papel", "marmol", "agua", "roca", "tela", "alfombra"]


# ------------------------------------------------------------------ utilidades
def leer(p: Path, defecto=""):
    return p.read_text(encoding="utf-8") if p.is_file() else defecto


def leer_json(p: Path, defecto=None):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return defecto


def escribir_json(p: Path, d) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", str(s or "").lower())
    return re.sub(r"[\W_]+", "", "".join(c for c in s if not unicodedata.combining(c)))


def h8(texto: str) -> str:
    return hashlib.sha1(texto.replace("\r", "").encode()).hexdigest()[:8]


def listas_api() -> dict:
    """Las listas de nombres del motor (poses, expresiones, objetos, efectos…) y los nombres del kit, sacados de API.md."""
    api = leer(MOTOR / "API.md")
    out = {}
    for clave, titulo in (("expresiones", "Expresiones"), ("poses", "Poses"), ("sombreros", "Sombreros"), ("pelos", "Pelos"),
                          ("patrones", "Patrones de ropa"), ("objetos", "Objetos en la mano"), ("efectos", "Efectos")):
        m = re.search(r"\*\*" + re.escape(titulo) + r"\*\* \(\d+\): ([^\n]+)", api)
        out[clave] = [x.strip() for x in m.group(1).split(",")] if m else []
    out["kit"] = re.findall(r"^- \*\*([a-z_0-9]+)\*\* — ", api, re.M)
    kit_desc = {}
    for n, d in re.findall(r"^- \*\*([a-z_0-9]+)\*\* — ([^·\n]+)", api, re.M):
        kit_desc[n] = d.strip()[:90]
    out["kit_desc"] = kit_desc
    return out


def gasto(video: Path, etapa: str, usd: float, detalle: str = "", tokens: dict | None = None) -> None:
    g = leer_json(video / "perillas-gasto.json", {"etapas": {}, "llamadas": []})
    g["etapas"][etapa] = round(g["etapas"].get(etapa, 0) + usd, 4)
    t = {k: int((tokens or {}).get(k) or 0) for k in ("input_tokens", "output_tokens", "cache_read_input_tokens", "cache_creation_input_tokens")}
    tot = g.setdefault("tokens", {})
    for k, n in t.items():
        tot[k] = tot.get(k, 0) + n
    g.setdefault("tokens_por_etapa", {}).setdefault(etapa, {})
    for k, n in t.items():
        g["tokens_por_etapa"][etapa][k] = g["tokens_por_etapa"][etapa].get(k, 0) + n
    g["motor"] = os.environ.get("FABRICA_MOTOR") or "plan"
    g["llamadas"].append({"etapa": etapa, "usd": round(usd, 4), "que": detalle[:80], "tokens": t,
                          "cuando": datetime.now(timezone.utc).strftime("%H:%M:%S")})
    g["total_usd"] = round(sum(g["etapas"].values()), 4)
    escribir_json(video / "perillas-gasto.json", g)
    with (video / "sesiones.jsonl").open("a", encoding="utf-8") as f:   # publicar.py suma coste_api_usd
        f.write(json.dumps({"coste_api_usd": round(usd, 4), "etapa": f"perillas:{etapa}"}) + "\n")


def extraer_json(texto: str):
    """El primer objeto JSON de una respuesta (con o sin ```json)."""
    m = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", texto, re.S)
    cands = [m.group(1)] if m else []
    i = texto.find("{")
    if i >= 0:
        cands.append(texto[i:texto.rfind("}") + 1])
    for c in cands:
        try:
            return json.loads(c)
        except ValueError:
            continue
    return None


def llamar(video: Path, etapa: str, prompt: str, herramientas: list[str] | None = None, cwd: Path | None = None,
           timeout: int = 900, modelo: str = MODELO) -> str:
    """Una llamada al CLI de Claude. Devuelve el texto; apunta el gasto. Falla con RuntimeError (el paso lo ve)."""
    exe = os.environ.get("FABRICA_CLAUDE_BIN") or shutil.which("claude")
    if not exe:
        raise RuntimeError("no hay CLI claude")
    cmd = [exe, "-p", "--model", modelo, "--output-format", "json"]
    if herramientas:
        cmd += ["--allowedTools", ",".join(herramientas)]
        if any(h.startswith(("Write", "Edit", "Bash")) for h in herramientas):
            cmd += ["--permission-mode", "acceptEdits"]
    lugar = cwd or Path(tempfile.mkdtemp())
    r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, timeout=timeout, cwd=lugar)
    try:
        sobre = json.loads(r.stdout)
    except ValueError:
        raise RuntimeError(f"respuesta ilegible ({r.returncode}): {(r.stderr or r.stdout)[:300]}")
    usd = float(sobre.get("total_cost_usd") or sobre.get("cost_usd") or 0)
    gasto(video, etapa, usd, prompt[:60].replace("\n", " "), sobre.get("usage") or {})
    if r.returncode or sobre.get("is_error"):
        raise RuntimeError(f"Claude falló en {etapa}: {str(sobre.get('result'))[:300]}")
    print(f"[{etapa}] {usd:.3f} USD")
    return str(sobre.get("result") or "")


# ------------------------------------------------------------------ cosecha (escena completa de cada paquete)
def gh_json(ruta: str):
    r = subprocess.run(["gh", "api", ruta], capture_output=True, text=True)
    try:
        return json.loads(r.stdout or "{}")
    except ValueError:
        return {}


GUARDAR = re.compile(r"(?:^|/)(escena/(?:platos|piezas|actos)/[^/]+\.js|escena/(?:reparto|historia|ayudas)\.js|guion\.txt|planos\.md|"
                     r"voz/palabras\.json|sonido\.json|encargo\.json|escena/fotos-banco/[^/]+/[^/]+\.(?:jpg|png))$")


def cosechar() -> None:
    """Guarda en biblioteca/kits/<video>/ la escena completa de cada paquete vivo: los platós CON sus piezas propias (antes
    solo se guardaba el plató, y 103 de 106 no podían cargar sin sus piezas: por eso la IA siempre los reescribía)."""
    KITS.mkdir(parents=True, exist_ok=True)
    # 9-dic: el dibujo en paralelo sube ~10 artefactos por video, así que con una sola página de 100 los paquetes
    # «video-…» quedaban fuera de la lista y no se cosechaba nada. Se recorren varias páginas hasta encontrarlos.
    arts = []
    for pagina in range(1, 8):
        lote = gh_json(f"repos/{REPO}/actions/artifacts?per_page=100&page={pagina}").get("artifacts", [])
        arts += lote
        if len(lote) < 100:
            break
    print(f"artefactos mirados: {len(arts)} · paquetes de video: "
          f"{sum(1 for a in arts if a['name'].startswith('video-') and not a.get('expired'))}")
    hechos = 0
    for a in sorted(arts, key=lambda x: x.get("created_at", "")):
        if not a["name"].startswith("video-") or a.get("expired"):
            continue
        video = a["name"][6:]
        dest = KITS / video
        marca = dest / ".paquete"
        if marca.is_file() and marca.read_text().strip() == str(a["id"]):
            continue
        r = subprocess.run(["gh", "api", f"repos/{REPO}/actions/artifacts/{a['id']}/zip"], capture_output=True)
        if r.returncode:
            print("no pude bajar", a["name"])
            continue
        z = zipfile.ZipFile(io.BytesIO(r.stdout))
        n = 0
        fotos = {}
        for nombre in z.namelist():
            m = GUARDAR.search(nombre)
            if not m:
                continue
            rel = m.group(1)
            datos = z.read(nombre)
            if rel.startswith("escena/fotos-banco/"):
                plato = rel.split("/")[2]
                if len(datos) > 350_000 or fotos.get(plato, 0) >= 2:
                    continue
                fotos[plato] = fotos.get(plato, 0) + 1
            (dest / rel).parent.mkdir(parents=True, exist_ok=True)
            (dest / rel).write_bytes(datos)
            n += 1
        if n:
            marca.write_text(str(a["id"]))
            hechos += 1
            print(f"{video}: {n} archivos")
    print(f"paquetes cosechados: {hechos}")


# ------------------------------------------------------------------ catálogo de platós con perillas
IMPORT = re.compile(r"""import\s+(?:[\w{}\s,*]+\s+from\s+)?['"]([^'"]+)['"]""")


def deps_de(plato: Path, kit: Path) -> tuple[list[Path], list[str]]:
    """Las piezas propias que un plató necesita (cerradas: las piezas que importan otras piezas también), y lo que falta."""
    faltan, vistos, cola = [], [], [plato]
    while cola:
        f = cola.pop()
        for ruta in IMPORT.findall(leer(f)):
            if "motor/" in ruta or ruta.endswith("ayudas.js"):
                continue
            destino = (f.parent / ruta).resolve()
            if "/piezas/" not in str(destino):
                faltan.append(ruta)          # reparto.js, actos… : un plató que depende del video no es reutilizable
                continue
            if not destino.is_file():
                faltan.append(ruta)
                continue
            if destino not in vistos:
                vistos.append(destino)
                cola.append(destino)
    return vistos, faltan


def escena_de_prueba() -> Path:
    t = Path(tempfile.mkdtemp(prefix="perillas-"))
    for c in ("src", "kit", "vendor"):
        shutil.copytree(MOTOR / c, t / "motor" / c)
    shutil.copyfile(AQUI / "perillas.js", t / "perillas.js")
    (t / "platos").mkdir()
    (t / "piezas").mkdir()
    return t


def leer_plato(escena: Path, rel: str) -> dict:
    r = subprocess.run(["node", str(AQUI / "leer.mjs"), str(escena), rel], capture_output=True, text=True, timeout=60)
    try:
        return json.loads(r.stdout or "{}")
    except ValueError:
        return {"ok": False, "error": (r.stderr or r.stdout)[:200]}


def desc_de(texto: str) -> str:
    m = re.match(r"\s*//\s*(.+)", texto)
    d = m.group(1).strip() if m else ""
    d = re.sub(r"^Plató\s+«?[\w-]+»?\s*:?\s*", "", d)
    return d[:140]


def ok_por_video() -> dict:
    out = {}
    for l in leer(RAIZ / "canal" / "registro.jsonl").splitlines():
        try:
            x = json.loads(l)
        except ValueError:
            continue
        if x.get("ok"):
            out[x.get("nombre")] = True
    return out


def traduccion_de(video: str) -> str:
    """21-dic: el video del que este es la traducción («» si es un original). Una traducción usa los MISMOS decorados que
    su original, solo con los carteles traducidos: si se cosechan, el almacén se llena de copias (había 38 de 233)."""
    try:
        enc = json.loads(leer(KITS / video / "encargo.json") or "{}")
        de = str((enc.get("conversion") or {}).get("de") or "")
        if de:
            return de
    except (ValueError, AttributeError):
        pass
    m = re.match(r"^\d{8}-v([0-9a-f]{4})-", video)
    if not m:
        return ""
    # el nombre de una traducción lleva las 4 primeras cifras del sha1 de su original (canal/convertir.py nombre())
    for k in sorted(KITS.glob("*")) if KITS.is_dir() else []:
        if k.name != video and hashlib.sha1(k.name.encode()).hexdigest()[:4] == m.group(1):
            return k.name
    return "?"


def marcar_copias(cat: dict) -> int:
    """Marca «copia_de» en los decorados que vinieron de una traducción y tienen su gemelo (mismo sitio) del original.
    No borra nada: el reparto (preparar_platos.py) los salta, y el original sigue disponible."""
    por_origen = {}
    for pid, x in cat["platos"].items():
        por_origen.setdefault(x.get("origen"), []).append(pid)
    n = 0
    for pid, x in cat["platos"].items():
        de = traduccion_de(str(x.get("origen") or ""))
        if not de or x.get("copia_de"):
            continue
        gemelos = [q for q in por_origen.get(de, []) if cat["platos"][q].get("nombre") == x.get("nombre")]
        if gemelos:
            x["copia_de"] = gemelos[0]
            n += 1
    return n


def catalogo() -> dict:
    """biblioteca/perillas/<id>/ = el plató tal cual + sus piezas propias; catalogo.json = su esquema (marcas, carteles,
    colores de sala, luz) y CATALOGO.md = una línea por plató para la ficha. Solo entra lo que carga solo en node."""
    CAT.mkdir(parents=True, exist_ok=True)
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})
    vistos = {v.get("huella") for v in cat["platos"].values()}
    oks = ok_por_video()
    fuentes = []
    for kit in sorted(KITS.glob("*")) if KITS.is_dir() else []:
        if traduccion_de(kit.name):               # 21-dic: una traducción no trae decorados nuevos, solo carteles traducidos
            continue
        for p in sorted((kit / "escena" / "platos").glob("*.js")):
            fuentes.append((kit.name, p, kit / "escena"))
    for p in sorted((BIB / "platos").glob("*.js")):           # los de la biblioteca vieja que no dependen de nada
        fuentes.append(("biblioteca", p, None))
    prueba = escena_de_prueba()
    nuevos = descartes = 0
    for video, p, escena in fuentes:
        txt = leer(p)
        if len(txt) < 300 or "export default" not in txt:
            continue
        deps, faltan = deps_de(p, escena or p.parent)
        if faltan:
            descartes += 1
            continue
        huella = h8(txt + "".join(leer(d) for d in sorted(deps)))
        if huella in vistos:
            continue
        nombre = re.sub(r"[^a-z0-9]+", "_", (re.sub(r"^plato-|-[0-9a-f]{10}$", "", p.stem)).lower()).strip("_")[:24] or "plato"
        pid = f"{nombre}-{huella}"
        # prueba en node: ¿carga solo, con sus piezas?
        shutil.rmtree(prueba / "platos"); shutil.rmtree(prueba / "piezas")
        (prueba / "platos").mkdir(); (prueba / "piezas").mkdir()
        shutil.copyfile(p, prueba / "platos" / "x.js")
        for d in deps:
            shutil.copyfile(d, prueba / "piezas" / d.name)
        info = leer_plato(prueba, "platos/x.js")
        if not info.get("ok"):
            descartes += 1
            print(f"  fuera {video}/{p.name}: {info.get('error') or info.get('faltan')}")
            continue
        dest = CAT / pid
        (dest / "piezas").mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, dest / "plato.js")
        for d in deps:
            shutil.copyfile(d, dest / "piezas" / d.name)
        foto = None
        if escena is not None:
            fb = sorted((escena / "fotos-banco" / p.stem).glob("*.jpg")) + sorted((escena / "fotos-banco" / p.stem).glob("*.png"))
            if fb:
                foto = f"foto{fb[0].suffix}"
                shutil.copyfile(fb[0], dest / foto)
        carteles = {x["k"]: x["texto"] for x in info["piezas"] if x.get("texto")}
        cat["platos"][pid] = {
            "nombre": nombre, "desc": desc_de(txt), "huella": huella, "origen": video, "video_ok": bool(oks.get(video)),
            "interior": info["sala"], "luz": info["luz"], "marcas": info["marcas"], "carteles": carteles,
            "piezas_con_nombre": [x["k"] for x in info["piezas"] if not re.search(r"@\d+$", x["k"])][:20],
            "sala": info["salaColores"], "fondos": info["fondos"], "multitudes": info["multitudes"],
            "piezas_propias": [d.name for d in deps], "foto": foto, "usos": [], "creado_en": "cosecha",
            "entro": datetime.now(timezone.utc).strftime("%Y-%m-%d")}
        vistos.add(huella)
        nuevos += 1
    shutil.rmtree(prueba, ignore_errors=True)
    copias = marcar_copias(cat)
    escribir_json(CAT / "catalogo.json", cat)
    escribir_md()
    print(f"catálogo: {len(cat['platos'])} platós ({nuevos} nuevos, {descartes} no cargan solos, "
          f"{copias} copias de traducciones marcadas)")
    return cat


def ctx_txt(c: dict | None) -> str:
    """Las capas duras de un plató en una línea, para que la ficha las vea: [época · lugar · institución]."""
    if not c:
        return "sin fichar: NO se reutiliza"
    if c.get("abstracto"):
        return "explicación · sin época ni país · se reutiliza siempre"
    epoca = "?" if c.get("anio") is None else (f"{c['anio']} (supuesto)" if c.get("supuesto") else str(c["anio"]))
    lugar = "cualquier país" if c.get("pais_libre") else (c.get("ciudad") or c.get("pais") or "?")
    return f"{epoca} · {lugar} · {c.get('institucion') or 'sitio común'}"


def linea_md(pid: str, x: dict) -> str:
    marcas = ", ".join(list(x.get("marcas", {}))[:10])
    cart = "; ".join(f"{k}=«{' '.join(v.split())[:18]}»" for k, v in list(x.get("carteles", {}).items())[:4])
    return (f"- `{pid}` · [{ctx_txt(x.get('contexto'))}] · {'interior' if x.get('interior') else 'exterior'} · "
            f"luz {x.get('luz')} · {' '.join(x.get('desc', '').split())[:110]}"
            f" · marcas: {marcas or '—'}" + (f" · carteles: {cart}" if cart else "")
            + (f" · sala: {','.join(x['sala'])}" if x.get("sala") else "") + (" · ✔" if x.get("video_ok") else ""))


def escribir_md() -> None:
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})
    lineas = ["# Catálogo de platós con perillas", "",
              "Cada línea: id · [CAPAS DURAS: época · lugar · institución] · interior/exterior · luz de serie · de qué va · "
              "sus marcas (donde se paran los personajes) · carteles que se pueden reescribir · colores de sala · "
              "✔ = salió en un video terminado.", "",
              "Un plató se reutiliza SOLO si sus tres capas duras calzan con el sitio que pide la historia. Si no calza "
              "una sola, se pide una variante del más cercano o uno nuevo: la época y el lugar no se negocian; la luz, la "
              "hora, los carteles, los colores, el suelo, la gente y la cámara sí (son perillas).", ""]
    for pid, x in sorted(cat["platos"].items(), key=lambda kv: (not kv[1].get("video_ok"), kv[0])):
        if x.get("copia_de"):                     # 21-dic: la copia de una traducción no se ofrece: está su original
            continue
        lineas.append(linea_md(pid, x))
    (CAT / "CATALOGO.md").write_text("\n".join(lineas) + "\n", encoding="utf-8")


# ------------------------------------------------------------------ guion (1 llamada con búsqueda web)
def _seccion(texto: str, desde: str, hasta: str) -> str:
    i = texto.find(desde)
    j = texto.find(hasta, i + 1) if i >= 0 else -1
    return texto[i:j] if i >= 0 and j > i else (texto[i:] if i >= 0 else "")


def guion(video: Path, intento: int = 1, evitar: str = "") -> None:
    enc = leer_json(video / "encargo.json", {})
    biblia = leer(BASE / "formato" / "BIBLIA.md")
    temas_txt = subprocess.run([sys.executable, str(RAIZ / "canal" / "temas.py"), "lista"], capture_output=True, text=True).stdout
    prompt = f"""Eres el guionista de un canal de shorts animados de historias con truco. Escribe UN guion nuevo.

ENCARGO: idioma {enc.get('idioma')} ({enc.get('idioma_nombre', '')}) · nicho: {enc.get('nicho')} · idea: {enc.get('idea') or '(elígela tú dentro del nicho)'}
{('LA IDEA DE ARRIBA ES UNA ORDEN, no una sugerencia: escribe ESA historia y ninguna otra, aunque aparezca en la lista de ya hechas (seria un rehacer a proposito y NO cuenta como repeticion). Si de verdad no sirve para el formato, empieza "historia" con NO SIRVE: y explica por que; lo que no puedes es cambiarla por otra historia distinta.') if enc.get('idea') else ''}

HISTORIAS YA HECHAS (prohibido repetirlas, ni con otro nombre):
{temas_txt.strip()}
{('OJO: la propuesta anterior ya existía (' + evitar + '). Busca OTRA historia distinta.') if evitar else ''}

REGLAS DEL FORMATO:
{_seccion(biblia, '## 3. El guion', '## 5.')}

EL CIERRE MANDA:
{leer(RAIZ / 'canal' / 'cierre-regla.md')[:2600]}

LO APRENDIDO:
{leer(RAIZ / 'canal' / 'aprendizajes.md')}

CÓMO TRABAJAR: busca en la web (WebSearch/WebFetch) una historia real que cumpla las cuatro cosas del 3.1; comprueba el hecho
central y las cifras en dos fuentes. Escribe 3 ganchos y quédate con el mejor. Escribe el guion: entre 195 y 225 palabras,
de 13 a 17 frases (una frase = una línea; cada frase se dice de un tirón). Cuenta las palabras.

RESPONDE SOLO con un JSON (sin texto alrededor):
{{"historia": "<en 6-10 palabras de qué va>", "claves": ["5 a 8 palabras clave de la historia: quién, qué, dónde, año"],
 "investigacion": "<markdown corto: qué pasó de verdad, cifras, con los enlaces de las 2 fuentes; lo comprobado y lo que es leyenda>",
 "mensaje_cierre": "<una frase: lo que el espectador debe llevarse>",
 "reparto_y_lugares": "<lista corta: personajes (nombre corto + cómo se ve) y lugares>",
 "frases": ["F1 ...", "F2 ...", "..."],
 "titulos": ["5 títulos cortos para YouTube, en el idioma del video"],
 "animo": "<uno de: travieso, sigiloso, aventura, epico, tension, misterio, tecnologico, elegante, antiguo, western, alegre, sobrio>"}}
Las frases SIN el prefijo «F1» (solo el texto)."""
    texto = llamar(video, "guion", prompt, herramientas=["WebSearch", "WebFetch"], timeout=1200)
    d = extraer_json(texto)
    if not d or not d.get("frases"):
        raise RuntimeError("el guion no vino en JSON")
    frases = [re.sub(r"^\s*F?\d+[.):-]?\s+", "", f).strip() for f in d["frases"] if str(f).strip()]
    import temas
    repetida = temas.buscar(" ".join(frases) + " " + " ".join(d.get("claves", [])))
    if repetida and intento < 2:
        print(f"historia repetida ({repetida.get('titulo') or repetida.get('id')}): se pide otra")
        return guion(video, 2, str(repetida.get("titulo") or repetida.get("id")))
    (video / "guion.txt").write_text("\n".join(frases) + "\n", encoding="utf-8")
    # 9-dic: la huella de la historia, para que el registro unico (canal/temas.py, al publicar) la anote apenas se produce
    escribir_json(video / "huella.json", {"titulo": str(d.get("historia") or ""), "claves": [str(c) for c in (d.get("claves") or [])]})
    (video / "mensaje-cierre.txt").write_text(str(d.get("mensaje_cierre", "")).strip() + "\n", encoding="utf-8")
    (video / "investigacion.md").write_text(str(d.get("investigacion", "")) + "\n", encoding="utf-8")
    (video / "guion.md").write_text("## Reparto y lugares\n\n" + str(d.get("reparto_y_lugares", "")) + "\n\n## Frases\n\n" +
                                    "\n".join(f"F{i + 1}. {f}" for i, f in enumerate(frases)) + "\n", encoding="utf-8")
    escribir_json(video / "guion.json", d)
    print(f"guion: {len(frases)} frases, {sum(len(f.split()) for f in frases)} palabras · {d.get('historia')}")


# ------------------------------------------------------------------ ficha (1 llamada + 1 arreglo)
def _listas_txt(L: dict) -> str:
    return "\n".join(f"- {k}: {', '.join(L[k])}" for k in ("poses", "expresiones", "objetos", "efectos", "sombreros", "pelos", "patrones"))


def ficha(video: Path) -> dict:
    L = listas_api()
    frases = [l.strip() for l in leer(video / "guion.txt").splitlines() if l.strip()]
    g = leer_json(video / "guion.json", {})
    catalogo_md = leer(CAT / "CATALOGO.md")
    kit = ", ".join(L["kit"])
    prompt = f"""Eres el director de un short animado 3D (personajes planos de dibujos en mundos 3D). NO escribes código: rellenas
una FICHA en JSON que un programa convierte en el video. El narrador nunca sale en pantalla.

GUION (una frase por número; la voz dura ~58 s):
{chr(10).join(f'{i + 1}. {f}' for i, f in enumerate(frases))}

Reparto y lugares que pensó el guionista: {g.get('reparto_y_lugares', '')}
Mensaje del cierre: {leer(video / 'mensaje-cierre.txt').strip()}

CATÁLOGO DE PLATÓS (decorados ya hechos; se cargan TAL CUAL y solo se les giran las perillas). Cada línea lleva entre
corchetes sus CAPAS DURAS: [época · lugar · institución].
{catalogo_md}

REGLAS DEL DECORADO (la calidad manda; el ahorro sale de reutilizar BIEN, no de reutilizar a la fuerza):
- Para CADA sitio de la historia declara primero su contexto: "contexto": {{"epoca": <año, o "hoy">, "lugar": "<país>",
  "institucion": "<fbi|kgb|policia|juzgado|carcel|banco|bolsa|laboratorio|escuela|militar|telefonica|hospital|iglesia|
  hotel|oficina_empresa|taller|teatro>" o null si es un sitio común (calle, cocina, plaza, casa…)}}.
- Reutiliza un plató del catálogo SOLO si sus TRES capas duras calzan con ese contexto. Si falla una sola, NO lo uses
  aunque se parezca: un despacho del FBI no hace de oficina de la KGB, una comisaría no es el FBI, y una calle de hoy no
  hace de calle de 1890. Un plató «sin fichar» no se reutiliza nunca.
- Si ninguno calza pero hay uno del MISMO tipo de sitio en otra época o país, pide una VARIANTE de ese:
  {{"variante": "<id del catálogo>", "cambia": "<qué hay que cambiar: época, país, institución, qué objetos>",
  "marcas": [...], "carteles": [...]}}. Sale más barata y más fina que crear de cero.
- Si no hay ni eso, pide uno NUEVO. NO hay tope de nuevos: pide los que la historia necesite. Cada uno queda en el
  catálogo para siempre, así que el próximo video que pase por esa época y ese lugar ya no gasta nada.
- Dos sitios DISTINTOS de la historia nunca comparten plató. Si la historia vuelve al mismo lugar, usa el MISMO alias
  (eso es coherencia, y está bien). Si son dos lugares distintos, pide variante o nuevo.
- Los platós de explicación (la mente, un mapa vivo, un corte de libro de texto) no tienen época ni país: se reutilizan
  siempre.
- RITMO (medido en los canales que funcionan): **9 a 14 planos** en 5 a 8 sitios, no más. Cortan MENOS que nosotros,
  pero dentro de cada toma la cámara NO se queda quieta nunca. Mejor pocas tomas vivas que muchas tomas tiesas.
- Cada frase, su imagen literal. Ninguna imagen quieta: todo plano de más de 1,5 s lleva movimiento de cámara.
- TRES TOMAS OBLIGATORIAS en cada video, al menos una de cada una:
  · un `detalle` del objeto del que se habla, ocupando la pantalla (el freno, la moneda, la carta);
  · un `primer` plano de la cara del protagonista reaccionando;
  · un `general` o `gran_general` que muestre el tamaño de lo que pasa.
- La luz cuenta el tiempo: cambia 2 a 4 veces, y el video tiene que tener un momento OSCURO (noche, interior_frio) y
  otro LUMINOSO (dia, amanecer). Sin eso, todo queda a media luz y se ve plano.
- Los personajes reaccionan a todo (pose, expresión, efecto). El protagonista lleva un color que nadie más lleva.
  El vestuario va con la época y con la institución: un agente federal de los 80 no se viste como un policía de 1890.
- CÁMARA: no repitas el mismo encuadre. Cada plano, 1 a 3 claves:
  `plano` de la lista, `lado` (-35..35), `altura` (-10..25), `focal` (24 angular · 35 normal · 50-85 tele),
  `empuje` (0 quieta · 0,045 normal · 0,1 en una palabra fuerte), `sigue` true para acompañar a alguien que anda,
  `balanceo` grados (inclinar la cámara en un momento de tensión), `desenfoque` px (0 = todo nítido).
  Con 2 o 3 claves, la 2ª y la 3ª llevan `en` (una palabra de esa frase) y `mov` (rafaga|suave|lineal|corte): así la
  cámara se mueve DENTRO del plano. Primeros planos para reacciones, generales para el tamaño de algo, detalle para un
  objeto que importa. Varía lado y focal entre planos seguidos.

PERILLAS de cada plató (todas opcionales; son lo que hace que un mismo decorado no se vea dos veces igual):
luz ({', '.join(LUCES)}); sol {{"az": 0-360, "el": 5-70}} (de dónde viene la luz); grado {{"exposicion","saturacion","contraste",
"vineta"}} (el tono de la imagen); niebla {{"cerca","lejos"}}; carteles {{"<clave del catálogo>": "TEXTO CORTO EN MAYÚSCULAS"}}
(aquí va el idioma y la época de los rótulos); colores {{"<clave>": "#rrggbb"}};
pared/suelo/techo/zocalo "#rrggbb" (solo si el catálogo dice «sala»); piso ({', '.join(PISOS[:12])}…)
(en exteriores: el empedrado de 1890 no es el asfalto de hoy); nubes 0-20; fondo {{"bruma": 0-1, "luces": true,
"encendidas": 0-1}} (el horizonte: ventanas encendidas = ciudad moderna de noche); gente 0-2 (multiplica las multitudes del
plató: 0 lo deja vacío, 2 lo llena); quitar ["<clave>"] (fuera lo que no es de la época);
extras [{{"pieza": "<del kit>", "en": "<marca>", "mueve": [x,y,z] en metros, "gira": grados, "escala": 1, "texto": "..."}}].
Si reutilizas un plató que ya salió en otro video, cambia al menos luz y carteles, y mira el sitio desde otro lado.
Piezas del kit para extras: {kit}

LISTAS (usa solo estos nombres):
{_listas_txt(L)}
- planos de cámara: {', '.join(PLANOS)}
- transiciones: {', '.join(TRANSICIONES)}

RESPONDE SOLO con este JSON:
{{"platos": {{"<alias corto>": {{"contexto": {{"epoca": 1985, "lugar": "eeuu", "institucion": "fbi"}},
                              "de": "<id del catálogo que calza>", "perillas": {{...}}}},
             "<alias>": {{"contexto": {{"epoca": 1985, "lugar": "urss", "institucion": "kgb"}},
                          "variante": "<id del catálogo del mismo tipo de sitio>", "cambia": "<qué cambia>",
                          "marcas": ["<3 a 6>"], "carteles": ["<id si hace falta>"]}},
             "<alias>": {{"contexto": {{"epoca": "hoy", "lugar": "mexico", "institucion": null}},
                          "nuevo": "<qué sitio es, en 2 frases: qué se ve, colores, objetos clave>", "interior": true,
                          "marcas": ["<3 a 6 nombres de sitios donde se paran personajes>"], "carteles": ["<id de un cartel si hace falta>"]}}}},
 "reparto": {{"<nombre sin tildes>": {{"cuerpo": "tubo|tunica", "altura": 1.7, "ropa": {{"color": "#rrggbb", "color2": "#rrggbb", "patron": "<lista>"}},
              "sombrero": "<lista o null>", "pelo": "<lista o null>", "colorPelo": "#rrggbb", "barba": null, "bigote": null, "gafas": null}}}},
 "planos": [
   {{"frase": 1, "desde": null, "plato": "<alias>", "luz": null, "transicion": "corte",
     "camara": [{{"a": "<actor, marca o [actor1, actor2]>", "plano": "medio", "lado": 10, "altura": 5, "focal": 35,
                 "empuje": 0.045}},
                {{"en": "<una palabra de esa frase>", "a": "...", "plano": "primer", "lado": -12, "focal": 65,
                 "mov": "rafaga", "sigue": false}}],
     "actores": {{"<nombre>": {{"en": "<marca del plató>", "mira": "der|izq", "pose": "...", "expresion": "...", "objeto": null, "habla": false}}}},
     "acciones": [{{"en": "<palabra de la frase>", "actor": "<nombre>", "pose": "...", "expresion": "...", "anda": "<marca>", "salta": 0.4, "cae": true, "tiembla": true}}],
     "efectos": [{{"en": "<palabra>", "tipo": "<lista>", "sobre": "<actor>"}}]}}
 ],
 "animo_musica": "{g.get('animo', 'travieso')}"}}
- Todas las frases (1 a {len(frases)}) tienen que quedar cubiertas, en orden. Un plano empieza al principio de su frase o, con
  "desde": "<palabra de esa frase>", a mitad de ella (así hay 15-25 planos).
- "habla": true solo si ese personaje dice en voz alta una frase de diálogo en ese plano.
- En «en» de actores, solo marcas que tenga ESE plató (están en el catálogo) o las que declares en un plató nuevo."""
    texto = llamar(video, "ficha", prompt, timeout=900)
    f = extraer_json(texto)
    if not f:
        raise RuntimeError("la ficha no vino en JSON")
    errores = validar(f, frases, L)
    # 8-dic: solo se paga un arreglo si hay errores GRAVES (un plató que no existe, frases sin plano, actores sin reparto).
    # Una palabra mal copiada, una pose o una marca inexistentes las corrige el código (limpiar/montar), sin gastar.
    graves = [x for x in errores if re.search(r"no está en el catálogo|frases sin plano|no está declarado|"
                                              r"no está en el reparto|no calza con lo que pide|usa el mismo plató", x)]
    if errores and not graves:
        print("la ficha tiene detalles que corrige el código (sin otra llamada):\n  " + "\n  ".join(errores[:25]))
    if graves:
        print("la ficha tiene errores; un arreglo:\n  " + "\n  ".join(errores[:25]))
        arreglo = (prompt + "\n\nTU FICHA ANTERIOR:\n" + json.dumps(f, ensure_ascii=False) + "\n\nTIENE ESTOS ERRORES; "
                   "devuelve la ficha ENTERA corregida (solo el JSON):\n- " + "\n- ".join(errores[:40]))
        f2 = extraer_json(llamar(video, "ficha", arreglo, timeout=900))
        if f2:
            f = f2
            errores = validar(f, frases, L)
    limpiar(f, frases, L)                    # lo que siga mal se corrige por código (nunca frena el video)
    escribir_json(video / "ficha.json", f)
    if errores:
        escribir_json(video / "ficha-avisos.json", errores)
    print(f"ficha: {len(f.get('planos', []))} planos, {len(f.get('platos', {}))} platós "
          f"({sum(1 for p in f.get('platos', {}).values() if p.get('nuevo'))} nuevos)")
    return f


def _palabra_en(frase: str, palabra) -> bool:
    if not palabra:
        return True
    return norm(palabra) in [norm(w) for w in frase.split()] or norm(palabra) in norm(frase)


def pedido_de(p: dict) -> dict:
    """Las capas duras que pide la historia para un sitio (lo que declaró la ficha), normalizadas."""
    c = p.get("contexto") or {}
    anio = c.get("epoca")
    if isinstance(anio, str):
        anio = contexto.anio_de(anio)
    elif isinstance(anio, float):
        anio = int(anio)
    lugar = str(c.get("lugar") or "")
    pais, _ciudad = contexto.lugar_de(lugar)
    pais = pais or (contexto.norm(lugar) or None)
    inst = c.get("institucion")
    if isinstance(inst, str) and inst.strip().lower() in ("", "null", "none", "ninguna", "ninguno"):
        inst = None
    return {"anio": anio if isinstance(anio, int) else None, "pais": pais, "institucion": inst or None,
            "ambito": None, "abstracto": anio is None and pais is None and not inst}


def validar(f: dict, frases: list[str], L: dict) -> list[str]:
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    e = []
    platos = f.get("platos") or {}
    marcas = {}
    usados = {}
    for alias, p in platos.items():
        if p.get("nuevo") or p.get("variante"):
            marcas[alias] = set(p.get("marcas") or [])
            if p.get("variante") and p["variante"] not in cat:
                e.append(f"plató {alias}: la variante parte de «{p['variante']}», que no está en el catálogo")
            if not (p.get("contexto") or {}):
                e.append(f"plató {alias}: no declaró su contexto (época, lugar, institución)")
            continue
        x = cat.get(p.get("de"))
        if not x:
            e.append(f"plató {alias}: «{p.get('de')}» no está en el catálogo")
            continue
        if p["de"] in usados:
            e.append(f"plató {alias}: usa el mismo plató «{p['de']}» que «{usados[p['de']]}»; si son dos sitios "
                     f"distintos no calza: pide una variante o uno nuevo (si es el mismo lugar, usa un solo alias)")
        usados[p["de"]] = alias
        sirve, motivo = contexto.calza(pedido_de(p), x.get("contexto") or {})
        if not sirve:
            e.append(f"plató {alias}: «{p['de']}» no calza con lo que pide la historia: {motivo}")
        marcas[alias] = set(x.get("marcas", {}))
        per = p.get("perillas") or {}
        if per.get("luz") and per["luz"] not in LUCES:
            e.append(f"plató {alias}: luz «{per['luz']}» no existe")
        for k in (per.get("carteles") or {}):
            if k not in x.get("carteles", {}) and k not in x.get("piezas_con_nombre", []):
                e.append(f"plató {alias}: el cartel «{k}» no existe en {p.get('de')}")
        for k in ("pared", "suelo", "techo", "zocalo"):
            if per.get(k) and k not in x.get("sala", []):
                e.append(f"plató {alias}: no tiene «{k}» que recolorear")
        if x.get("usos") and per and per == (x.get("ultimas_perillas") or {}):
            e.append(f"plató {alias}: «{p['de']}» sale con EXACTAMENTE las mismas perillas que la última vez "
                     f"(se vería reciclado): cambia al menos la luz y los carteles")
        elif x.get("usos") and not per:
            e.append(f"plató {alias}: «{p['de']}» ya salió en {len(x['usos'])} video(s) y no le giras ninguna perilla: "
                     f"cambia al menos la luz")
        if per.get("gente") is not None and not isinstance(per.get("gente"), (int, float)):
            e.append(f"plató {alias}: «gente» va de 0 a 2")
        if per.get("piso") and x.get("interior"):
            e.append(f"plató {alias}: «piso» es solo para exteriores (en interiores es «suelo»)")
        if per.get("piso") and not str(per["piso"]).startswith("#") and per["piso"] not in PISOS:
            e.append(f"plató {alias}: el piso «{per['piso']}» no es una textura del motor (hay: {', '.join(PISOS)})")
        for ex in per.get("extras") or []:
            if ex.get("pieza") not in L["kit"]:
                e.append(f"plató {alias}: la pieza «{ex.get('pieza')}» no está en el kit")
            if isinstance(ex.get("en"), str) and ex["en"] not in marcas[alias]:
                e.append(f"plató {alias}: la marca «{ex['en']}» no existe")
    reparto = f.get("reparto") or {}
    for n, r in reparto.items():
        for k, lista in (("sombrero", "sombreros"), ("pelo", "pelos")):
            if r.get(k) and r[k] not in L[lista]:
                e.append(f"reparto {n}: {k} «{r[k]}» no está en la lista")
        pat = (r.get("ropa") or {}).get("patron")
        if pat and pat not in L["patrones"]:
            e.append(f"reparto {n}: patrón «{pat}» no está en la lista")
    cubiertas = set()
    for i, pl in enumerate(f.get("planos") or []):
        n = pl.get("frase")
        if not isinstance(n, int) or not 1 <= n <= len(frases):
            e.append(f"plano {i + 1}: frase {n} no existe")
            continue
        cubiertas.add(n)
        frase = frases[n - 1]
        if pl.get("desde") and not _palabra_en(frase, pl["desde"]):
            e.append(f"plano {i + 1}: «{pl['desde']}» no está en la frase {n}")
        if pl.get("plato") not in platos:
            e.append(f"plano {i + 1}: plató «{pl.get('plato')}» no está declarado en platos")
        m = marcas.get(pl.get("plato"), set())
        for a, x in (pl.get("actores") or {}).items():
            if a not in reparto:
                e.append(f"plano {i + 1}: actor «{a}» no está en el reparto")
            if isinstance(x.get("en"), str) and x["en"] not in m:
                e.append(f"plano {i + 1}: la marca «{x['en']}» no existe en el plató {pl.get('plato')} (hay: {', '.join(sorted(m))})")
            if x.get("pose") and x["pose"] not in L["poses"]:
                e.append(f"plano {i + 1}: pose «{x['pose']}» no existe")
            if x.get("expresion") and x["expresion"] not in L["expresiones"]:
                e.append(f"plano {i + 1}: expresión «{x['expresion']}» no existe")
            if x.get("objeto") and x["objeto"] not in L["objetos"]:
                e.append(f"plano {i + 1}: objeto «{x['objeto']}» no existe")
        for c in pl.get("camara") or []:
            if c.get("plano") and c["plano"] not in PLANOS:
                e.append(f"plano {i + 1}: plano de cámara «{c['plano']}» no existe")
            if c.get("en") and not _palabra_en(frase, c["en"]):
                e.append(f"plano {i + 1}: la palabra «{c['en']}» no está en la frase {n}")
        for a in pl.get("acciones") or []:
            if a.get("actor") not in (pl.get("actores") or {}):
                e.append(f"plano {i + 1}: acción de «{a.get('actor')}», que no está en ese plano")
            if not _palabra_en(frase, a.get("en")):
                e.append(f"plano {i + 1}: la palabra «{a.get('en')}» no está en la frase {n}")
            for k, lista in (("pose", "poses"), ("expresion", "expresiones"), ("objeto", "objetos")):
                if a.get(k) and a[k] not in L[lista]:
                    e.append(f"plano {i + 1}: {k} «{a[k]}» no existe")
        for ef in pl.get("efectos") or []:
            if ef.get("tipo") not in L["efectos"]:
                e.append(f"plano {i + 1}: efecto «{ef.get('tipo')}» no existe")
    faltan = [n for n in range(1, len(frases) + 1) if n not in cubiertas]
    if faltan:
        e.append(f"frases sin plano: {faltan}")
    # ritmo: pocas tomas pero vivas, las tres tomas obligatorias y rango de luz
    planos_l = f.get("planos") or []
    if len(planos_l) > 16:
        e.append(f"ritmo: {len(planos_l)} planos es picar demasiado (van 9 a 14): junta tomas y mueve la cámara dentro")
    if 0 < len(planos_l) < 8:
        e.append(f"ritmo: solo {len(planos_l)} planos (van 9 a 14)")
    usados = {c.get("plano") for pl in planos_l for c in (pl.get("camara") or [])}
    for falta, nombre in ((("detalle",), "un `detalle` del objeto del que se habla"),
                          (("primer",), "un `primer` plano de reacción"),
                          (("general", "gran_general"), "un `general` que muestre el tamaño")):
        if not usados & set(falta):
            e.append(f"ritmo: falta {nombre}")
    luces = {pl.get("luz") if isinstance(pl.get("luz"), str) else (pl.get("luz") or {}).get("base")
             for pl in planos_l} - {None}
    if luces and not (luces & {"noche", "interior_frio"} and luces & {"dia", "amanecer"}):
        e.append("ritmo: el video no tiene un momento oscuro y otro luminoso (luces: "
                 + (", ".join(sorted(luces)) or "ninguna") + ")")
    return e


def limpiar(f: dict, frases: list[str], L: dict) -> None:
    """Lo que sigue mal tras el arreglo se quita o se cambia por algo seguro (nunca un video roto por un nombre)."""
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    platos = f.setdefault("platos", {})
    for alias in list(platos):
        p = platos[alias]
        if p.get("nuevo") or p.get("variante"):
            continue
        ctx = p.get("contexto") or {}
        if p.get("de") not in cat:
            platos[alias] = {"contexto": ctx, "nuevo": f"{alias}: sitio de la historia",
                             "marcas": ["centro", "izq", "der"], "interior": False}
            continue
        sirve, motivo = contexto.calza(pedido_de(p), (cat[p["de"]].get("contexto") or {}))
        if not sirve:
            # la IA insistió con un plató que rompe la época, el lugar o la institución: se construye el que toca
            cerca = [q for q, y in cat.items()
                     if contexto.cercano(pedido_de(p), y.get("contexto") or {}) and y.get("video_ok")]
            print(f"plató {alias}: «{p['de']}» descartado ({motivo})"
                  + (f"; se hace una variante de {cerca[0]}" if cerca else "; se hace nuevo"))
            nuevo = {"contexto": ctx, "marcas": sorted(cat[p["de"]].get("marcas", {}))[:6] or ["centro", "izq", "der"],
                     "interior": bool(cat[p["de"]].get("interior")),
                     "cambia": f"la época y el lugar: {motivo}"}
            if cerca:
                nuevo["variante"] = cerca[0]
            else:
                nuevo["nuevo"] = f"{alias}: {(cat[p['de']].get('desc') or alias)[:90]} — pero {motivo}"
            platos[alias] = nuevo
            continue
        per = p.get("perillas") or {}
        if per.get("luz") and per["luz"] not in LUCES:
            per.pop("luz")
        if per.get("piso") and not str(per["piso"]).startswith("#") and per["piso"] not in PISOS:
            per.pop("piso")
        x = cat.get(p.get("de")) or {}
        if x.get("usos") and (not per or per == (x.get("ultimas_perillas") or {})):
            # mismo decorado y misma luz que la última vez: se gira la luz para que no se vea reciclado
            opciones = LUZ_INTERIOR if x.get("interior") else LUZ_EXTERIOR
            actual = per.get("luz") or x.get("luz")
            per["luz"] = opciones[(opciones.index(actual) + 1) % len(opciones)] if actual in opciones else opciones[0]
            p["perillas"] = per
            print(f"plató {alias}: ya salió igual antes; se le cambia la luz a «{per['luz']}» para que no se repita")
        if per.get("extras"):
            # una pieza que no está en el kit tumbaría el plató (pantalla roja): fuera
            per["extras"] = [x for x in per["extras"] if isinstance(x, dict) and x.get("pieza") in L["kit"]]
    reparto = f.setdefault("reparto", {})
    for r in reparto.values():
        if r.get("sombrero") and r["sombrero"] not in L["sombreros"]:
            r["sombrero"] = None
        if r.get("pelo") and r["pelo"] not in L["pelos"]:
            r["pelo"] = None
        if (r.get("ropa") or {}).get("patron") and r["ropa"]["patron"] not in L["patrones"]:
            r["ropa"]["patron"] = "liso"
    buenos = []
    for pl in f.get("planos") or []:
        if not isinstance(pl.get("frase"), int) or not 1 <= pl["frase"] <= len(frases):
            continue
        if pl.get("plato") not in platos:
            pl["plato"] = next(iter(platos)) if platos else None
            if not pl["plato"]:
                continue
        pl["actores"] = {a: x for a, x in (pl.get("actores") or {}).items() if a in reparto}
        for x in pl["actores"].values():
            for k, lista in (("pose", "poses"), ("expresion", "expresiones"), ("objeto", "objetos")):
                if x.get(k) and x[k] not in L[lista]:
                    x[k] = None
        pl["acciones"] = [a for a in pl.get("acciones") or [] if a.get("actor") in pl["actores"]]
        for a in pl["acciones"]:
            for k, lista in (("pose", "poses"), ("expresion", "expresiones"), ("objeto", "objetos")):
                if a.get(k) and a[k] not in L[lista]:
                    a.pop(k)
        pl["efectos"] = [x for x in pl.get("efectos") or [] if x.get("tipo") in L["efectos"]]
        pl["camara"] = [c for c in pl.get("camara") or [] if isinstance(c, dict)] or [{"a": "centro", "plano": "general"}]
        if pl.get("luz") and pl["luz"] not in LUCES:
            pl["luz"] = None
        for c in pl["camara"]:
            if c.get("plano") not in PLANOS:
                c["plano"] = "medio"
        if pl.get("transicion") not in TRANSICIONES:
            pl["transicion"] = "corte"
        buenos.append(pl)
    f["planos"] = buenos


# ------------------------------------------------------------------ construir en el momento lo que falta
def construir(video: Path) -> None:
    """Cada plató «nuevo» de la ficha se hace ahora (una llamada con herramientas), ya con perillas: marcas con nombre y
    carteles con id. Si carga solo, entra al catálogo para siempre y la ficha pasa a usarlo como uno más."""
    f = leer_json(video / "ficha.json")
    if not f:
        raise RuntimeError("no hay ficha.json")
    L = listas_api()
    api = leer(MOTOR / "API.md")
    guia = _seccion(api, "## 1. Convenios", "## 2.") + _seccion(api, "## 3. Platós", "### El banco") + \
        _seccion(api, "## 4. Luz", "## 5.") + _seccion(api, "## 12. Escribir una pieza nueva", "## 13.")
    kit = "\n".join(f"- {n}: {d}" for n, d in L["kit_desc"].items())
    cambio = False
    for alias, p in (f.get("platos") or {}).items():
        if not (p.get("nuevo") or p.get("variante")):
            ojos.repasar(p, alias, llamar, video, escena_de_prueba)   # 10-dic: la biblioteca se mejora al usarse
            continue
        taller = escena_de_prueba()
        marcas = p.get("marcas") or ["centro", "izq", "der"]
        carteles = p.get("carteles") or []
        base_pid = p.get("variante")
        de_donde = ""
        if base_pid:
            origen_dir = CAT / base_pid
            if (origen_dir / "plato.js").is_file():
                (taller / "piezas").mkdir(parents=True, exist_ok=True)
                (taller / "platos").mkdir(parents=True, exist_ok=True)
                shutil.copyfile(origen_dir / "plato.js", taller / "platos" / f"{alias}.js")
                for pz in sorted((origen_dir / "piezas").glob("*.js")):
                    shutil.copyfile(pz, taller / "piezas" / pz.name)
                cat0 = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"].get(base_pid, {})
                de_donde = (f"""
PARTES DE UN PLATÓ QUE YA FUNCIONA: platos/{alias}.js ya está escrito (es «{base_pid}»: {(cat0.get('desc') or '')[:140]}).
NO lo rehagas de cero: cámbiale solo lo que pide el nuevo contexto → {p.get('cambia') or 'otra época o otro país'}.
Mantén la estructura, la calidad, los nombres de las marcas y los id de los carteles que ya tenga; cambia materiales,
colores, rótulos (idioma incluido), vehículos, aparatos y todo lo que delate la otra época o el otro país. Quita lo que
no existía entonces y pon lo que sí.""")
            else:
                base_pid = None
        prompt = f"""Construye UN plató (decorado 3D) para el motor de dibujos de la fábrica. Escribe el archivo platos/{alias}.js
(y, solo si de verdad hace falta una pieza que el kit no tiene, piezas/<nombre>.js importado desde el plató con
`import '../piezas/<nombre>.js';`). Nada más.

QUÉ SITIO ES: {p.get('nuevo') or ((p.get('cambia') or '') + ' (variante de ' + str(base_pid) + ')')}
ÉPOCA, LUGAR E INSTITUCIÓN (manda sobre todo lo demás; que se reconozca a la primera):
{json.dumps(p.get('contexto') or {}, ensure_ascii=False)}
{de_donde}
{'Es un INTERIOR: usa `sala`.' if p.get('interior') else 'Es un EXTERIOR.'}
MARCAS OBLIGATORIAS (puntos donde se paran los personajes, con estos nombres exactos, separadas al menos 1,2 m, en y = 0,
dentro de lo que se ve desde +Z): {', '.join(marcas)}
CARTELES: {('piezas con texto y con estos id exactos: ' + ', '.join(carteles)) if carteles else 'ninguno obligatorio'}
Da `id` a las 3-6 piezas principales (para que la cámara pueda apuntarles). Colores saturados y claros. Que se lea a la
primera en un móvil vertical. Este plató se va a reutilizar en muchos videos: nada que dependa de esta historia (ni reparto,
ni actos), y con `banco: {{ centro, amplitud }}`.

COMPRUEBA antes de terminar (tiene que salir "ok":true):
  node {AQUI / 'leer.mjs'} . platos/{alias}.js
Si sale un error, arréglalo antes de seguir.
{ojos.mirar(taller, alias, str(p.get('nuevo') or p.get('cambia') or alias)[:90], bool(base_pid))}

REFERENCIA DEL MOTOR (lo justo):
{guia}

PIEZAS DEL KIT (úsalas antes que crear piezas nuevas):
{kit}"""
        try:
            ojos.veredicto(alias, llamar(video, "plato_nuevo", prompt, herramientas=["Read", "Write", "Edit", f"Bash(node:*)"], cwd=taller, timeout=2400))
        except Exception as e:  # noqa: BLE001
            print(f"plató nuevo {alias}: {e}")
        archivo = taller / "platos" / f"{alias}.js"
        info = leer_plato(taller, f"platos/{alias}.js") if archivo.is_file() else {"ok": False, "error": "no escribió el plató"}
        if not info.get("ok"):
            ped = pedido_de(p)
            ctx_pedido = dict(p.get("contexto") or {})
            texto_busca = alias + " " + str(p.get("nuevo") or p.get("cambia") or "")
            sustituto = parecido(texto_busca, ped)
            revisar = False
            if not sustituto:
                # nada que calce: antes que un video a medias, el más cercano del mismo tipo de sitio, MARCADO para revisar
                cat_todo = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
                cercanos = {k: v for k, v in cat_todo.items()
                            if contexto.cercano(ped, v.get("contexto") or {})}
                sustituto = parecido(texto_busca, None) if not cercanos else sorted(cercanos)[0]
                revisar = True
            print(f"plató nuevo {alias}: no carga ({info.get('error') or info.get('faltan')}); se usa {sustituto}"
                  + (" (NO calza del todo: queda marcado para la revisión final)" if revisar
                     else " (el más parecido de los que calzan)"))
            p.clear(); p.update({"de": sustituto, "perillas": {}, "contexto": ctx_pedido})
            if revisar:
                p["revisar"] = "el plató nuevo no cargó y el sustituto no calza en época/lugar"
            cambio = True
            continue
        txt = leer(archivo)
        deps = sorted((taller / "piezas").glob("*.js"))
        huella = h8(txt + "".join(leer(d) for d in deps))
        nombre = re.sub(r"[^a-z0-9]+", "_", alias.lower())[:24]
        pid = f"{nombre}-{huella}"
        dest = CAT / pid
        (dest / "piezas").mkdir(parents=True, exist_ok=True)
        shutil.copyfile(archivo, dest / "plato.js")
        for d in deps:
            shutil.copyfile(d, dest / "piezas" / d.name)
        cat = leer_json(CAT / "catalogo.json", {"platos": {}})
        cat["platos"][pid] = {
            "nombre": nombre, "desc": desc_de(txt) or str(p.get("nuevo"))[:140], "huella": huella, "origen": video.name,
            "video_ok": False, "interior": info["sala"], "luz": info["luz"], "marcas": info["marcas"],
            "carteles": {x["k"]: x["texto"] for x in info["piezas"] if x.get("texto")},
            "piezas_con_nombre": [x["k"] for x in info["piezas"] if not re.search(r"@\d+$", x["k"])][:20],
            "sala": info["salaColores"], "fondos": info["fondos"], "multitudes": info["multitudes"],
            "piezas_propias": [d.name for d in deps], "foto": None, "usos": [], "creado_en": video.name,
            "entro": datetime.now(timezone.utc).strftime("%Y-%m-%d")}
        ped = pedido_de(p)
        cat["platos"][pid]["contexto"] = {
            "anio": ped["anio"], "supuesto": False, "pais": ped["pais"], "pais_libre": False, "ciudad": None,
            "institucion": ped["institucion"], "abstracto": bool(ped["abstracto"]),
            "ambito": "interior" if info["sala"] else "exterior", "comun": not ped["institucion"],
            "fuente": "ficha", "falta": [k for k, v in (("epoca", ped["anio"]), ("lugar", ped["pais"]))
                                         if v is None and not ped["abstracto"]]}
        if base_pid:
            cat["platos"][pid]["variante_de"] = base_pid
        escribir_json(CAT / "catalogo.json", cat)
        escribir_md()
        textos = {k: v for k, v in cat["platos"][pid]["carteles"].items()}
        p.clear(); p.update({"de": pid, "perillas": {}, "creado_ahora": True})
        cambio = True
        print(f"plató nuevo {alias} → catálogo como {pid} ({len(info['marcas'])} marcas, carteles: {list(textos)})")
        shutil.rmtree(taller, ignore_errors=True)
    if cambio:
        # las marcas reales del plató pueden diferir de las pedidas: lo que no exista se recoloca por código al montar
        escribir_json(video / "ficha.json", f)


def parecido(texto: str, pedido: dict | None = None) -> str:
    """El plató del catálogo que más palabras comparte con una descripción (respaldo cuando uno nuevo no carga).

    Solo entre los que CALZAN en época, lugar e institución: antes que un decorado fuera de contexto, es mejor el más
    parecido de los que sí calzan; si no calza ninguno, devuelve None y el video se queda sin ese plató (lo avisa).
    """
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    if pedido:
        cat = {k: v for k, v in cat.items() if contexto.calza(pedido, v.get("contexto") or {})[0]}
        if not cat:
            return None
    pal = set(re.findall(r"[a-záéíóúñ]{4,}", texto.lower()))
    mejor, n = None, -1
    for pid, x in cat.items():
        k = len(pal & set(re.findall(r"[a-záéíóúñ]{4,}", (pid + " " + x.get("desc", "")).lower()))) + (0.5 if x.get("video_ok") else 0)
        if k > n:
            mejor, n = pid, k
    return mejor


# ------------------------------------------------------------------ montar (sin IA): escena, actos, platós y sonido
def limites(frases: list[str], palabras: list[dict]) -> list[tuple[int, int]]:
    import convertir
    return convertir.limites(frases, palabras)


def _indice(frase_rango: tuple[int, int], palabras: list[dict], palabra) -> int | None:
    a, b = frase_rango
    if not palabra:
        return None
    w = norm(palabra)
    for i in range(a, b):
        if norm(palabras[i]["texto"]) == w:
            return i
    for i in range(a, b):
        if w and w in norm(palabras[i]["texto"]):
            return i
    return None


def _js(o) -> str:
    return json.dumps(o, ensure_ascii=False, indent=1)


def montar(video: Path) -> None:
    f = leer_json(video / "ficha.json")
    esc = video / "escena"
    palabras = leer_json(video / "voz" / "palabras.json")
    if not f or not palabras:
        raise RuntimeError("faltan ficha.json o voz/palabras.json")
    frases = [l.strip() for l in leer(video / "guion.txt").splitlines() if l.strip()]
    rangos = limites(frases, palabras)
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    shutil.copyfile(AQUI / "perillas.js", esc / "perillas.js")
    (esc / "platos").mkdir(exist_ok=True)
    (esc / "piezas").mkdir(exist_ok=True)
    (esc / "actos").mkdir(exist_ok=True)
    for viejo in (esc / "platos").glob("ejemplo*.js"):
        viejo.unlink()
    registrados: dict[str, str] = {}      # nombre de pieza registrada → huella del archivo que la registra
    uso = []
    marcas_de = {}
    for alias, p in (f.get("platos") or {}).items():
        pid = p.get("de")
        x = cat.get(pid)
        if not x:
            raise RuntimeError(f"el plató {alias} ({pid}) no está en el catálogo")
        marcas_de[alias] = x.get("marcas", {})
        base_txt = leer(CAT / pid / "plato.js")
        for pz in sorted((CAT / pid / "piezas").glob("*.js")):
            ptxt = leer(pz)
            destino = esc / "piezas" / pz.name
            if destino.is_file() and leer(destino) != ptxt:
                nuevo_nombre = f"{pz.stem}__{x['huella']}.js"
                base_txt = base_txt.replace(f"/piezas/{pz.name}", f"/piezas/{nuevo_nombre}")
                destino = esc / "piezas" / nuevo_nombre
            for n in re.findall(r"registrar\(\s*['\"]([\w-]+)['\"]", ptxt):
                if n in registrados and registrados[n] != h8(ptxt):
                    # el mismo nombre de pieza con otro dibujo (de otro video): se renombra en esta copia
                    n2 = f"{n}__{x['huella']}"
                    ptxt = re.sub(r"(registrar\(\s*['\"])" + re.escape(n) + r"(['\"])", r"\g<1>" + n2 + r"\g<2>", ptxt)
                    base_txt = re.sub(r"(\[\s*['\"])" + re.escape(n) + r"(['\"])", r"\g<1>" + n2 + r"\g<2>", base_txt)
                    ptxt = re.sub(r"(hacer\(\s*['\"])" + re.escape(n) + r"(['\"])", r"\g<1>" + n2 + r"\g<2>", ptxt)
                else:
                    registrados[n] = h8(ptxt)
            destino.write_text(ptxt, encoding="utf-8")
        (esc / "platos" / f"{alias}__base.js").write_text(base_txt, encoding="utf-8")
        per = dict(p.get("perillas") or {})
        (esc / "platos" / f"{alias}.js").write_text(
            f"// Plató «{alias}»: {pid} del catálogo, tal cual, con sus perillas (motor con perillas).\n"
            f"import base from './{alias}__base.js';\nimport {{ perillas }} from '../perillas.js';\n\n"
            f"export default perillas(base, {_js(per)});\n", encoding="utf-8")
        uso.append({"plato": alias, "pieza": pid, "como": "nueva" if p.get("creado_ahora") else "reutilizada",
                    "motivo": "creado en este video" if p.get("creado_ahora") else "del catálogo, con perillas"})
        x.setdefault("usos", []).append(video.name)
        x["ultimas_perillas"] = per
    (video / "biblioteca-uso").mkdir(exist_ok=True)
    for u in uso:
        escribir_json(video / "biblioteca-uso" / f"{u['plato']}.json", u)
    cat_todo = leer_json(CAT / "catalogo.json", {"platos": {}})
    for pid, x in cat.items():
        if pid in cat_todo["platos"]:
            cat_todo["platos"][pid]["usos"] = sorted(set(x.get("usos", [])))
            if x.get("ultimas_perillas") is not None:    # con qué perillas salió: la próxima vez tiene que ir distinto
                cat_todo["platos"][pid]["ultimas_perillas"] = x["ultimas_perillas"]
    escribir_json(CAT / "catalogo.json", cat_todo)

    # reparto
    reparto = f.get("reparto") or {}
    (esc / "reparto.js").write_text("// El reparto (ficha del motor con perillas).\nexport default " + _js(reparto) + ";\n", encoding="utf-8")

    # planos: cada plano empieza en su frase (o en una palabra de ella) y acaba donde empieza el siguiente
    def t_de(n_frase: int, palabra=None, fin=False) -> str:
        a, b = rangos[n_frase - 1]
        i = _indice((a, b), palabras, palabra) if palabra else None
        if i is None:
            i = (b - 1) if fin else a
        return f"p{i}{'f' if fin else ''}"

    planos = []
    def inicio(pl):
        a, b = rangos[pl["frase"] - 1]
        i = _indice((a, b), palabras, pl.get("desde")) if pl.get("desde") else a
        return (a if i is None else i, pl["frase"])

    lista = sorted(f.get("planos") or [], key=inicio)
    vistos_ini = set()
    lista = [pl for pl in lista if not (inicio(pl)[0] in vistos_ini or vistos_ini.add(inicio(pl)[0]))]
    for k, pl in enumerate(lista):
        n = pl["frase"]
        a, b = rangos[n - 1]
        ini = t_de(n, pl.get("desde")) if pl.get("desde") else f"p{a}"
        if k == 0:
            ini = 0
        marcas = marcas_de.get(pl["plato"], {})
        nombres_marcas = list(marcas)
        actores = {}
        for j, (nombre, x) in enumerate((pl.get("actores") or {}).items()):
            en = x.get("en")
            if isinstance(en, str) and en not in marcas:
                en = nombres_marcas[j % len(nombres_marcas)] if nombres_marcas else [(-0.9 + 1.8 * j), 0, 0]
            if not en:
                en = nombres_marcas[j % len(nombres_marcas)] if nombres_marcas else [(-0.9 + 1.8 * j), 0, 0]
            a_ = {"en": en, "mira": x.get("mira") if x.get("mira") in ("der", "izq") else ("der" if j % 2 == 0 else "izq")}
            for c in ("pose", "expresion", "objeto"):
                if x.get(c):
                    a_[c] = x[c]
            if x.get("habla"):
                a_["habla"] = [t_de(n, pl.get("desde")) if pl.get("desde") else f"p{a}", f"p{b - 1}f"]
            acc = []
            for ac in pl.get("acciones") or []:
                if ac.get("actor") != nombre:
                    continue
                y = {"t": t_de(n, ac.get("en"))}
                for c in ("pose", "expresion", "objeto", "mira"):
                    if ac.get(c):
                        y[c] = ac[c]
                if ac.get("anda"):
                    dest = ac["anda"]
                    y["anda"] = marcas.get(dest) if isinstance(dest, str) else dest
                    if not y["anda"]:
                        y.pop("anda")
                    else:
                        y["dur"] = 1.0
                for c in ("salta", "cae", "tiembla", "levanta", "agacha", "bote", "gira"):
                    if ac.get(c):
                        y[c] = ac[c]
                if len(y) > 1:
                    acc.append(y)
            if acc:
                a_["acciones"] = acc
            actores[nombre] = a_
        if not actores:
            # nadie en el plano: la cámara mira el plató (marca o centro)
            pass
        camara = []
        for j, c in enumerate(pl.get("camara") or []):
            key = {}
            obj = c.get("a")
            if isinstance(obj, list):
                obj = [o for o in obj if o in actores] or None
            elif isinstance(obj, str) and obj not in actores and obj not in marcas:
                obj = next(iter(actores), None) or (nombres_marcas[0] if nombres_marcas else None)
            key["a"] = obj if obj else [0, 1, 0]
            key["plano"] = c.get("plano") or "medio"
            for cc in ("lado", "altura"):
                if isinstance(c.get(cc), (int, float)):
                    key[cc] = max(-45, min(45, c[cc]))
            for cc, lo, hi in (("focal", 18, 85), ("empuje", 0, 0.12), ("balanceo", -12, 12),
                               ("desenfoque", 0, 25), ("apunta", 0, 1)):
                if isinstance(c.get(cc), (int, float)) and not isinstance(c.get(cc), bool):
                    key[cc] = max(lo, min(hi, c[cc]))
            if c.get("sigue") is True:
                key["sigue"] = True
            if "focal" not in key:
                key["focal"] = [35, 40, 28, 50][(k + j) % 4]        # que no sea todo el video el mismo objetivo
            if j > 0:
                key["t"] = t_de(n, c.get("en")) if c.get("en") else f"p{(a + b) // 2}"
                key["mov"] = c["mov"] if c.get("mov") in MODOS_CAM else ["rafaga", "suave", "lineal"][k % 3]
            camara.append(key)
        if len(camara) == 1 and b - a > 3:        # 9-dic: antes solo se movía en frases muy largas; ahora casi siempre
            # ninguna imagen quieta más de 3 s: un movimiento a mitad de la frase, y que no sea siempre el mismo
            orden = PLANOS.index(camara[0]["plano"]) if camara[0]["plano"] in PLANOS else 2
            segunda = dict(camara[0])
            paso = -1 if k % 2 == 0 else 1                           # un paso más cerca, o uno más abierto
            segunda["plano"] = PLANOS[max(0, min(len(PLANOS) - 1, orden + paso))]
            segunda["lado"] = max(-35, min(35, -(camara[0].get("lado") or 12) + (6 if k % 3 == 0 else -6)))
            segunda["focal"] = [28, 35, 50, 65][k % 4]
            segunda["mov"] = ["rafaga", "suave", "rafaga", "lineal"][k % 4]
            segunda["t"] = f"p{a + (b - a) * 3 // 5}"
            camara.append(segunda)
        plano = {"plato": pl["plato"], "de": ini, "camara": camara, "actores": actores}
        luz = pl.get("luz")
        if isinstance(luz, str) and luz in LUCES:
            plano["luz"] = luz
        elif isinstance(luz, dict) and luz.get("base") in LUCES:
            d = {"base": luz["base"]}
            for cc in ("sol", "grado", "niebla", "ambiente", "cielo"):
                if isinstance(luz.get(cc), dict):
                    d[cc] = luz[cc]
            plano["luz"] = d
        if k > 0 and pl.get("transicion") in TRANSICIONES and pl["transicion"] != "corte":
            plano["transicion"] = pl["transicion"]
        efectos = []
        for ef in pl.get("efectos") or []:
            y = {"tipo": ef["tipo"], "t": t_de(n, ef.get("en"))}
            if ef.get("sobre") in actores:
                y["sobre"] = ef["sobre"]
            elif actores:
                y["sobre"] = next(iter(actores))
            else:
                y["en"] = nombres_marcas[0] if nombres_marcas else [0, 1, 0]
            efectos.append(y)
        if efectos:
            plano["efectos"] = efectos
        planos.append(plano)
    (esc / "actos" / "acto1.js").write_text("// Los planos (ficha del motor con perillas, armados por código).\nexport default " +
                                            _js(planos) + ";\n", encoding="utf-8")
    dur = round(palabras[-1]["fin"] + 0.35, 2)
    imports = "\n".join(f"import {a} from './platos/{a}.js';" for a in (f.get("platos") or {}))
    (esc / "historia.js").write_text(
        f"// {leer_json(video / 'guion.json', {}).get('historia', video.name)}. Motor con perillas (ficha.json).\n"
        "import { crearCorto } from './motor/src/motor.js';\nimport reparto from './reparto.js';\n"
                f"{imports}\nimport acto1 from './actos/acto1.js';\n\ncrearCorto({{\n  duracion: {dur},\n  calidad: 'alta',\n  palabras: './palabras.json',\n"
        f"  platos: {{ {', '.join(f.get('platos') or {})} }},\n  reparto,\n  planos: [...acto1],\n}});\n", encoding="utf-8")
    idx = esc / "index.html"
    idx.write_text(re.sub(r'data-duration="[^"]*"', f'data-duration="{dur}"', leer(idx)), encoding="utf-8")
    shutil.copyfile(video / "voz" / "palabras.json", esc / "palabras.json")
    sonido(video, f, rangos, palabras, dur)
    print(f"montado: {len(planos)} planos, {len(f.get('platos') or {})} platós, {dur} s")


EFECTO_SONIDO = {"monedas": "coins drop", "billetes": "paper money", "explosion": "explosion", "destello": "whoosh",
                 "exclamacion": "pop cartoon", "interrogacion": "boing cartoon", "estrellas": "cartoon hit", "sudor": "drip",
                 "humo": "smoke puff", "fuego": "fire whoosh", "polvo": "thud", "salpicadura": "splash", "notas": "chime",
                 "corazones": "magic chime", "enfado": "grunt cartoon", "bombilla": "ding", "zetas": "snore",
                 "chispas": "electric spark", "onda": "whoosh deep", "velocidad": "swoosh fast", "brillos": "sparkle",
                 "boletos": "paper"}


def sonido(video: Path, f: dict, rangos, palabras, dur: float) -> None:
    """La música y los efectos, por código, de la biblioteca de sonido (sonido.py): música del ánimo, un «whoosh» en cada
    transición y el sonido de cada efecto. Sin biblioteca (en local), sale solo la voz."""
    sys.path.insert(0, str(BASE / "herramientas"))
    plan = {"duracion": dur, "efectos": []}
    try:
        import sonido as S
        if not S.DB.is_file():
            raise FileNotFoundError(S.DB)
        m = S.buscar_musica(f.get("animo_musica") or "travieso", dur, 3)
        if m:
            S.bajar(m[0]["clave"], video)
            arch = next((video / "audio").glob("musica.*"))
            plan["musica"] = {"archivo": f"audio/{arch.name}", "desde": 0, "db": 0, "entrada": 0.2, "salida": 0.6}
        cache = {}

        def efecto(consulta: str) -> str | None:
            if consulta not in cache:
                r = S.buscar_efectos(consulta, 0.1, 1.6, 1)
                cache[consulta] = S.bajar(r[0]["clave"], video).name if r else None
            return cache[consulta]

        prev = None
        for pl in json.loads(re.sub(r"^.*?export default ", "", leer(video / "escena" / "actos" / "acto1.js"), flags=re.S).rstrip().rstrip(";")):
            if prev is not None and (pl["plato"] != prev or pl.get("transicion")):
                a = efecto("whoosh fast")
                if a and isinstance(pl["de"], str):
                    plan["efectos"].append({"archivo": f"audio/{a}", "palabra": int(re.sub(r"\D", "", pl["de"])), "antes": 0.08, "db": -3})
            prev = pl["plato"]
            for ef in pl.get("efectos") or []:
                q = EFECTO_SONIDO.get(ef["tipo"])
                a = efecto(q) if q else None
                if a and isinstance(ef.get("t"), str):
                    plan["efectos"].append({"archivo": f"audio/{a}", "palabra": int(re.sub(r"\D", "", ef["t"])), "db": -2})
    except Exception as e:  # noqa: BLE001
        print(f"sonido: solo voz ({e})")
    escribir_json(video / "sonido.json", plan)


# ------------------------------------------------------------------ informe
def informe(video: Path) -> dict:
    g = leer_json(video / "perillas-gasto.json", {"etapas": {}})
    ce = leer_json(video / "cierre-estado.json", {}) or {}
    if ce.get("coste_usd"):
        g["etapas"]["cierre"] = round(float(ce["coste_usd"]), 4)
    f = leer_json(video / "ficha.json", {}) or {}
    reus = sum(1 for p in (f.get("platos") or {}).values() if not p.get("creado_ahora"))
    nuevos = sum(1 for p in (f.get("platos") or {}).values() if p.get("creado_ahora"))
    r = {"motor_tipo": "perillas", "video": video.name, "total_usd": round(sum(g["etapas"].values()), 3), "por_etapa": g["etapas"],
         "platos_reutilizados": reus, "platos_nuevos": nuevos, "planos": len(f.get("planos") or []),
         "catalogo": len(leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]),
         "motor": g.get("motor") or os.environ.get("FABRICA_MOTOR") or "plan", "tokens": g.get("tokens", {}),
         "tokens_por_etapa": g.get("tokens_por_etapa", {})}
    escribir_json(video / "perillas.json", r)
    print(json.dumps(r, ensure_ascii=False))
    return r


# ------------------------------------------------------------------ pruebas sin red
def probar() -> None:
    L = listas_api()
    assert "senalar" in L["poses"] and "barril" in L["kit"] and len(L["kit"]) > 100, L["kit"][:5]
    assert extraer_json('hola ```json\n{"a": 1}\n``` fin') == {"a": 1}
    frases = ["Él vendió la torre.", "Nadie se lo creyó nunca."]
    f = {"platos": {"x": {"de": "no-existe"}}, "reparto": {"ana": {"sombrero": "tiara"}},
         "planos": [{"frase": 1, "plato": "x", "actores": {"ana": {"en": "nada", "pose": "bailar"}}}]}
    e = validar(f, frases, L)
    assert any("no está en el catálogo" in x for x in e) and any("tiara" in x for x in e) and any("frases sin plano" in x for x in e), e

    # 21-dic: las traducciones no traen decorados nuevos; sus copias se marcan y no se ofrecen
    assert traduccion_de("20261217-v2101-en-estafas-timos-y-trampas") and not traduccion_de("20261216-0557-c1-es-mx-estafas")
    c2 = {"platos": {"calle-a": {"nombre": "calle", "origen": "20261216-0557-c1-es-mx-x"},
                     "calle-b": {"nombre": "calle", "origen": "20261217-v2101-en-x"},
                     "bar-c": {"nombre": "bar", "origen": "20261217-v2101-en-x"}}}
    _td = traduccion_de
    globals()["traduccion_de"] = lambda v: "20261216-0557-c1-es-mx-x" if "-v2101-" in v else ""
    try:
        assert marcar_copias(c2) == 1 and c2["platos"]["calle-b"]["copia_de"] == "calle-a" and "copia_de" not in c2["platos"]["bar-c"]
    finally:
        globals()["traduccion_de"] = _td

    # capas duras: un plató del catálogo solo vale si calza en época, lugar e institución
    cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    if not any((v.get("contexto") or {}).get("anio") is not None for v in cat.values()):
        contexto.fichar()                     # la prueba se ficha sola: no depende del orden de los pasos del taller
        cat = leer_json(CAT / "catalogo.json", {"platos": {}})["platos"]
    fichados = {k: v for k, v in cat.items() if (v.get("contexto") or {}).get("anio") is not None
                and (v.get("contexto") or {}).get("institucion")}
    assert fichados, "el catálogo no tiene ningún plató con época e institución"
    pid, x = sorted(fichados.items())[0]
    c = x["contexto"]
    bien = {"contexto": {"epoca": c["anio"], "lugar": c["pais"], "institucion": c["institucion"]}, "de": pid}
    mal_epoca = {"contexto": {"epoca": c["anio"] - 60, "lugar": c["pais"], "institucion": c["institucion"]}, "de": pid}
    mal_inst = {"contexto": {"epoca": c["anio"], "lugar": c["pais"], "institucion": "hospital"}, "de": pid}
    uno = {"frase": 1, "plato": "a", "actores": {}}
    dos = {"frase": 2, "plato": "b", "actores": {}}
    assert not [z for z in validar({"platos": {"a": bien}, "planos": [uno, {**dos, "plato": "a"}]}, frases, L)
                if "no calza" in z]
    assert [z for z in validar({"platos": {"a": mal_epoca}, "planos": [uno, {**dos, "plato": "a"}]}, frases, L)
            if "otra época" in z]
    assert [z for z in validar({"platos": {"a": mal_inst}, "planos": [uno, {**dos, "plato": "a"}]}, frases, L)
            if "otra institución" in z]
    # dos sitios distintos con el mismo plató: no
    e2 = validar({"platos": {"a": bien, "b": dict(bien)}, "planos": [uno, dos]}, frases, L)
    assert any("usa el mismo plató" in z for z in e2), e2
    # y el código lo arregla solo si la IA insiste
    f3 = {"platos": {"a": mal_epoca}, "reparto": {}, "planos": [uno]}
    limpiar(f3, frases, L)
    assert f3["platos"]["a"].get("nuevo") or f3["platos"]["a"].get("variante"), f3["platos"]["a"]
    # ritmo: pocas tomas pero vivas, las tres obligatorias y rango de luz
    def plano_de(n, pl, luz=None):
        d = {"frase": n, "plato": "a", "actores": {}, "camara": [{"a": "x", "plano": pl}]}
        if luz:
            d["luz"] = luz
        return d
    base_pl = [plano_de(1, "medio"), plano_de(2, "medio")]
    e3 = validar({"platos": {"a": bien}, "planos": base_pl}, frases, L)
    assert any("falta un `detalle`" in z for z in e3), e3
    assert any("falta un `primer`" in z for z in e3) and any("falta un `general`" in z for z in e3), e3
    assert any("momento oscuro" not in z for z in e3)
    completo = [plano_de(1, "detalle", "noche"), plano_de(2, "primer", "dia"),
                plano_de(1, "gran_general"), plano_de(2, "medio")]
    e4 = [z for z in validar({"platos": {"a": bien}, "planos": completo}, frases, L) if z.startswith("ritmo:")]
    assert not [z for z in e4 if "falta" in z or "oscuro" in z], e4
    e5 = [z for z in validar({"platos": {"a": bien}, "planos": completo * 5}, frases, L) if "picar demasiado" in z]
    assert e5, "no avisa cuando pica demasiado"
    print("pruebas del motor con perillas: ok (capas duras y ritmo incluidos)")


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    orden = sys.argv[1]
    if orden == "cosechar":
        cosechar()
    elif orden == "catalogo":
        catalogo()
    elif orden == "guion":
        guion(Path(sys.argv[2]).resolve())
    elif orden == "ficha":
        ficha(Path(sys.argv[2]).resolve())
    elif orden == "construir":
        construir(Path(sys.argv[2]).resolve())
    elif orden == "montar":
        montar(Path(sys.argv[2]).resolve())
    elif orden == "informe":
        informe(Path(sys.argv[2]).resolve())
    elif orden == "probar":
        probar()
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
