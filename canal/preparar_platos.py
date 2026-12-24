"""La biblioteca primero, sin que el agente tenga que buscar (7-dic-2026; almacén nuevo 10-dic-2026).

Antes de construir decorados, este programa (sin IA) mira qué platós pide el video y le deja al agente, para cada uno,
qué hacer:
  - «terminar»: el video retomado ya trae ese plató escrito -> se termina sobre ese archivo, no se reescribe.
  - «usar»: en el ALMACÉN hay un decorado que calza en época, lugar e institución -> ya queda copiado con sus piezas en
    escena/, carga solo, y se usa TAL CUAL: el director arma sus planos con las marcas de ese decorado.
  - «variante» (11-dic): no hay uno que calce, pero sí uno del MISMO TIPO de sitio (mismo nombre e institución) y de la
    MISMA ÉPOCA (a menos de 25 años); de otro país solo si es un interior (carteles y colores lo arreglan; una calle
    lleva la ciudad encima) -> se copia tal cual como base y el agente solo gira sus perillas (carteles, colores, luz, quitar lo que no
    es de la época, añadir piezas del kit) con canal/perillas/perillas.js. No se reescribe: ahorra como «usar».
  - «nuevo»: no hay nada que calce -> se construye (y al publicar el video entra al almacén para los que vengan).

10-dic: por qué cambió. Antes buscaba en biblioteca/platos por el NOMBRE del sitio y decía «copia y adapta»: elegía
una calle de París para una calle de Ámsterdam, la IA la reescribía entera (costaba igual que una nueva) y además 103
de 106 decorados de esa biblioteca no tenían sus piezas guardadas, así que no cargaban. El almacén nuevo
(biblioteca/perillas, que trae el taller desde la rama motor-perillas) guarda cada decorado CON sus piezas y ficha su
época, lugar e institución (canal/perillas/contexto.py): un decorado solo se ofrece si las tres capas calzan.

Prioridad entre los que calzan: los ya revisados con fotos («probado»), los que salieron en un video aprobado, los más
usados. Nunca uno que vino de este mismo video. Deja V/biblioteca-preasignada.json y .md (el .md es el que lee el agente).

21-dic: «mirar antes de crear». Antes de escribir planos.md el agente pide el MENÚ del almacén para la época y el país
de su historia (`menu`): ve los decorados que ya existen y, cuando una escena puede pasar en uno de ellos sin forzar la
historia, lo elige en planos.md («### calle — … (Chicago, 1925) · almacén: calle-1a2b3c4d»). El reparto lo respeta.

    python canal/preparar_platos.py menu <carpeta del video>      # antes de planos.md: qué decorados ya existen
    python canal/preparar_platos.py <carpeta del video>
    python canal/preparar_platos.py probar
"""
import json
import re
import shutil
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CATALOGO = AQUI.parent / "biblioteca" / "CATALOGO.md"          # la biblioteca vieja (solo si no hay almacén)
INDICE = AQUI.parent / "biblioteca" / "indice.json"
ALMACEN = AQUI.parent / "biblioteca" / "perillas"              # el almacén nuevo: un decorado por carpeta, con piezas
PERILLAS_JS = AQUI / "perillas" / "perillas.js"                 # 11-dic: las perillas (las trae el taller con el almacén)
VARIANTE_ANIOS = 25                                            # una variante: a menos de 25 años (la época manda)
sys.path.insert(0, str(AQUI / "perillas"))
try:
    import contexto                                            # noqa: E402  (capas duras: época, lugar, institución)
except ImportError:                                            # el taller no trajo el almacén: se sigue como antes
    contexto = None

LINEA = re.compile(r"^- `(?P<archivo>biblioteca/platos/[^`]+)` · plato · (?P<sitio>[^·]+?) · (?P<estado>[^·]+?) · "
                   r"(?:usada (?P<usos>\d+) · )?(?P<etiquetas>[^·]*)")


# ------------------------------------------------------------------ lo que pide el video
def catalogo(texto):
    out = []
    for ln in texto.splitlines():
        m = LINEA.match(ln.strip())
        if m:
            out.append({"archivo": m["archivo"], "sitio": m["sitio"].strip().lower(), "estado": m["estado"].strip(),
                        "usos": int(m["usos"] or 0),
                        "etiquetas": [e.strip() for e in m["etiquetas"].split(",") if e.strip()]})
    return out


def platos_pedidos(v):
    """Los platós del video: los archivos que ya trae (retomado) + los que nombra planos.md en «Los platós»."""
    nombres = []
    d = v / "escena" / "platos"
    if d.is_dir():
        nombres += [p.stem for p in sorted(d.glob("*.js"))]
    pl = v / "planos.md"
    if pl.exists():
        t = pl.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"\d+\s+platós?\s*\(([^)]+)\)", t)            # «6 platós (salon, juzgado, …)» en ESTADO/planos
        if m:
            nombres += [x.strip().lower() for x in m.group(1).split(",")]
        nombres += [k for k in fichas_de_planos(t)]                  # y los «### nombre — …» de la sección de platós
    es = v / "ESTADO.md"
    if es.exists():
        m = re.search(r"\d+\s+platós?\s*\(([^)]+)\)", es.read_text(encoding="utf-8", errors="replace"))
        if m:
            nombres += [x.strip().lower() for x in m.group(1).split(",")]
    vistos = []
    for n in nombres:
        n = re.sub(r"[^a-z0-9_-]", "", n)
        if n and n not in vistos:
            vistos.append(n)
    return vistos


def fichas_de_planos(texto: str) -> dict:
    """{nombre: su ficha} de la sección «## Los platós» de planos.md («### salon — el salón … (París, 1890)» + viñetas)."""
    i = texto.find("## Los platós")
    if i < 0:
        return {}
    sec = texto[i:]
    j = sec.find("\n## ", 5)
    sec = sec[:j] if j > 0 else sec
    out = {}
    for b in re.split(r"\n(?=### )", sec):
        m = re.match(r"### `?([A-Za-z0-9_-]+)`?\s*[—–-]\s*(.*)", b.strip())
        if m:
            out[m.group(1).lower()] = m.group(2) + "\n" + b
    return out


def epoca_del_video(v, fichas: dict):
    """La época y el país de la HISTORIA: lo que más repiten los títulos de sus platós («(París, 1890)») y, si no, el
    guion. Un juzgado cuya ficha no dice el año es del año de la historia, no de «ninguno»."""
    from collections import Counter
    anios, paises = Counter(), Counter()
    for f in fichas.values():
        titulo = f.splitlines()[0] if f else ""
        a, (p, _c) = contexto.anio_de(titulo), contexto.lugar_de(titulo)
        if a is not None:
            anios[a] += 1
        if p:
            paises[p] += 1
    # 21-dic: solo el guion, y con prudencia. El encargo trae el nombre del video («20261219-1345-…» se leía como el año
    # 1345), la fecha de hoy (una historia fenicia quedaba «de 2026») y el idioma («inglés» se leía como Reino Unido).
    extra = (v / "guion.txt").read_text(encoding="utf-8", errors="replace") if (v / "guion.txt").is_file() else ""
    anio = anios.most_common(1)[0][0] if anios else contexto.anio_dominante(extra)
    pais = paises.most_common(1)[0][0] if paises else contexto.lugar_dominante(extra)[0]
    return anio, pais


def pedido(v, nombre: str, ficha: str, de_la_historia=(None, None)) -> dict:
    """Las capas duras que pide el video para un sitio: de su ficha en planos.md y, lo que no diga, de la historia."""
    titulo = ficha.splitlines()[0] if ficha else ""
    texto = f"{nombre} {ficha}"
    abstracto = contexto.abstracto_de(f"{nombre} {titulo}", nombre) or contexto.abstracto_de(texto, nombre)
    # 24-dic: «### mente — la balanza de la confianza (escenario imaginario, Nueva York, 1849)» no contaba como plató de
    # explicación por llevar un año, y cada estafa construía su «mente» de cero (~1,2 USD) habiendo tres en el almacén
    if not abstracto and _tipo(nombre) in getattr(contexto, "ABSTRACTOS", ()) \
            and re.search(r"imaginari|abstract|metafor|explicaci|simbolic", contexto.norm(titulo)):
        abstracto = True
    anio = contexto.anio_de(titulo) or contexto.anio_de(texto)
    pais = contexto.lugar_de(titulo)[0] or contexto.lugar_de(texto)[0]
    if not abstracto:
        anio = anio if anio is not None else de_la_historia[0]
        pais = pais or de_la_historia[1]
    t = contexto.norm(ficha)
    ambito = "interior" if re.search(r"\binterior|\bsala de\b|\bhabitacion|\bdespacho|\btaller", t) else (
        "exterior" if re.search(r"\bexterior|\bcalle|\bavenida|\bplaza|\bmuelle|\bpuerto|\bcampo\b|\bfachada|"
                                r"\bcampus|\bjardin|\bparque|\bplaya|\bcarretera|\bpatio\b", t) else None)
    # la institución sale del NOMBRE y del TÍTULO del sitio, no de las viñetas: «un banco del patio» es un asiento,
    # no un banco de dinero
    return {"anio": anio, "pais": pais, "institucion": contexto.institucion_de(titulo, nombre),
            "ambito": ambito, "abstracto": abstracto}


# ------------------------------------------------------------------ el almacén
def almacen() -> dict:
    """{pid: entrada del catálogo con sus capas} — solo los decorados que tienen su plato.js guardado."""
    try:
        cat = json.loads((ALMACEN / "catalogo.json").read_text(encoding="utf-8")).get("platos") or {}
    except (OSError, ValueError):
        return {}
    out = {}
    for pid, x in cat.items():
        if not (ALMACEN / pid / "plato.js").is_file():
            continue
        if x.get("copia_de"):                    # 21-dic: copia de una traducción; se ofrece su original
            continue
        capas = x.get("contexto") or contexto.extraer(pid, x)
        out[pid] = {**x, "capas": capas}
    return out


# 24-dic: el mismo tipo de sitio con otro nombre. Antes «habitacion» no encontraba ningún «cuarto» del almacén, ni
# «despacho» una «oficina», aunque fueran lo mismo.
SINONIMOS = {"habitacion": "cuarto", "dormitorio": "cuarto", "despacho": "oficina", "avenida": "calle",
             "callejon": "calle", "sala": "salon", "taberna": "bar", "cantina": "bar"}
# 24-dic: «institución» que es solo una oficina corriente. Una oficina sin institución en la historia («la oficina enorme
# de pantallas») no encontraba ninguna de las 10 oficinas del almacén porque estaban fichadas como «oficina_empresa».
GENERICAS = {"oficina_empresa"}


def _tipo(nombre: str) -> str:
    t = re.split(r"[-_]", nombre.lower())[0]
    return SINONIMOS.get(t, t)


def _inst(x):
    """La institución que cuenta al comparar: una oficina de empresa cuenta como sitio común."""
    return None if (x or None) in GENERICAS else (x or None)


def _capas_cmp(ped: dict, capas: dict) -> dict:
    """Las capas del decorado con la institución genérica igualada a la del pedido (si los dos son sitio común)."""
    if _inst(ped.get("institucion")) is None and _inst(capas.get("institucion")) is None \
            and (ped.get("institucion") or None) != (capas.get("institucion") or None):
        return {**capas, "institucion": ped.get("institucion")}
    return capas


def candidatos(nombre: str, ped: dict, alm: dict, nombre_video: str) -> list:
    """Los decorados del almacén que sirven para este sitio, de mejor a peor, con el motivo."""
    out = []
    for pid, x in alm.items():
        if str(x.get("origen") or "").startswith(nombre_video[:13]) and nombre_video[:13]:
            continue                                     # nunca un decorado que salió de este mismo video
        capas = _capas_cmp(ped, x["capas"])
        # mismo TIPO de sitio: si es una institución, la misma institución; si es un sitio común o de explicación,
        # el mismo tipo (calle con calle, cocina con cocina). Una calle de época no sirve de cocina aunque calce el año.
        if _inst(ped.get("institucion")):
            if capas.get("institucion") != ped["institucion"]:
                continue
            # 21-dic: misma institución pero otro tipo de sitio (un «campus» contra una «oficina»): solo si los dos dicen
            # que son del mismo ámbito. Antes la fachada de un campus recibía el interior de una oficina.
            if _tipo(str(x.get("nombre") or pid)) != _tipo(nombre) and (
                    not ped.get("ambito") or ped.get("ambito") != capas.get("ambito")):
                continue
        elif _tipo(str(x.get("nombre") or pid)) != _tipo(nombre):
            continue
        sirve, motivo = contexto.calza(ped, capas)
        if sirve:
            out.append((pid, motivo, x))
    out.sort(key=lambda t: (not t[2].get("probado"), not t[2].get("video_ok"), -len(t[2].get("usos") or []), t[0]))
    return out


def variantes(nombre: str, ped: dict, alm: dict, nombre_video: str) -> list:
    """11-dic: decorados del almacén que NO calzan del todo pero sirven de base para una VARIANTE con perillas: el mismo
    tipo de sitio (misma institución; o, si no es institución, el mismo tipo: oficina con oficina, calle con calle), el
    mismo ámbito (interior/exterior) y la misma época (a menos de VARIANTE_ANIOS años: coches, ropa, aparatos y edificios
    cambian con los años y eso no lo arreglan las perillas; el país sí, con carteles y colores). Nunca un plató de
    explicación ni uno sin fichar. De otro país, solo interiores. De mejor a peor: mismo país, más cerca en años (por
    décadas), probado, salido en un video aprobado, más usado."""
    if ped.get("abstracto") or ped.get("anio") is None or not ped.get("pais"):
        return []
    out = []
    for pid, x in alm.items():
        if str(x.get("origen") or "").startswith(nombre_video[:13]) and nombre_video[:13]:
            continue
        capas = _capas_cmp(ped, x["capas"])
        if capas.get("abstracto") or capas.get("anio") is None or not (capas.get("pais") or capas.get("pais_libre")):
            continue
        # el mismo tipo de sitio por NOMBRE (despacho con despacho, calle con calle) y además la misma institución:
        # un despacho de banco no sale del vestíbulo de un banco, ni una comisaría de una oficina
        if _tipo(str(x.get("nombre") or pid)) != _tipo(nombre):
            continue
        if (ped.get("institucion") or None) != (capas.get("institucion") or None):
            continue
        if not contexto.cercano(ped, capas):
            continue
        mismo_pais = bool(capas.get("pais_libre")) or contexto.norm(capas.get("pais") or "") == contexto.norm(ped["pais"])
        dif = abs(int(capas["anio"]) - int(ped["anio"]))
        if dif > VARIANTE_ANIOS:
            continue
        # de otro país, solo interiores: una calle o una plaza llevan la ciudad encima (edificios, monumentos), y eso no
        # se arregla con carteles; una oficina o un juzgado de la misma época, sí
        # 24-dic: una oficina o un cuarto sin «interior» escrito en su ficha también es interior
        amb = ped.get("ambito") or ("interior" if _tipo(nombre) in getattr(contexto, "COMODIN_INTERIORES", ()) else None)
        if not mismo_pais and not (amb == "interior" and capas.get("ambito") in ("interior", None)
                                   and (capas.get("ambito") == "interior" or x.get("interior"))):
            continue
        motivo = (f"mismo tipo de sitio; {'mismo país' if mismo_pais else 'otro país'}, "
                  f"{'misma época' if dif <= contexto.TOLERANCIA else f'{dif} años de diferencia'}")
        out.append((pid, motivo, x, (not mismo_pais, dif // 10, not x.get("probado"), not x.get("video_ok"),
                                     -len(x.get("usos") or []), pid)))
    out.sort(key=lambda t: t[3])
    return [(pid, motivo, x) for pid, motivo, x, _k in out]


_IMPORT_REL = re.compile(r"""((?:^|\n)\s*import\s+(?:[\w{}\s,*]+\s+from\s+)?['"])\.\./""")


def conflictos_piezas(v, pid: str) -> list:
    """Piezas del decorado que ya existen DISTINTAS en el video (otro plató las trajo con el mismo nombre)."""
    origen = ALMACEN / pid / "piezas"
    out = []
    for pz in sorted(origen.glob("*.js")) if origen.is_dir() else []:
        d = v / "escena" / "piezas" / pz.name
        if d.is_file() and d.read_bytes() != pz.read_bytes():
            out.append(pz.name)
    return out


def copiar_variante(v, nombre: str, pid: str) -> None:
    """La base tal cual en escena/platos/base/<nombre>.js (con sus import un nivel más arriba), sus piezas, las perillas
    en escena/perillas.js y el plató del video, que es la base con sus perillas (vacías hasta que el agente las gire)."""
    esc = v / "escena"
    (esc / "platos" / "base").mkdir(parents=True, exist_ok=True)
    (esc / "piezas").mkdir(parents=True, exist_ok=True)
    base = (ALMACEN / pid / "plato.js").read_text(encoding="utf-8")
    base = _IMPORT_REL.sub(lambda m: m.group(1) + "../../", base)
    (esc / "platos" / "base" / f"{nombre}.js").write_text(base, encoding="utf-8")
    for pz in sorted((ALMACEN / pid / "piezas").glob("*.js")) if (ALMACEN / pid / "piezas").is_dir() else []:
        d = esc / "piezas" / pz.name
        if not d.is_file():
            shutil.copyfile(pz, d)
    shutil.copyfile(PERILLAS_JS, esc / "perillas.js")
    if (esc / "platos" / f"{nombre}.js").exists():
        return                                   # nunca se pisa un plató que ya está en el video
    (esc / "platos" / f"{nombre}.js").write_text(
        f"// Plató «{nombre}»: VARIANTE del decorado «{pid}» del almacén. La base (platos/base/{nombre}.js) NO se toca:\n"
        f"// solo se giran sus perillas aquí abajo (ver canal/biblioteca-regla.md y la cabecera de ../perillas.js).\n"
        f"import base from './base/{nombre}.js';\nimport {{ perillas }} from '../perillas.js';\n\n"
        f"export default perillas(base, {{\n}});\n", encoding="utf-8")


def copiar(v, nombre: str, pid: str) -> list:
    """Copia el decorado y sus piezas a la escena del video. No pisa una pieza distinta que ya tenga el mismo nombre."""
    origen = ALMACEN / pid
    (v / "escena" / "platos").mkdir(parents=True, exist_ok=True)
    (v / "escena" / "piezas").mkdir(parents=True, exist_ok=True)
    shutil.copyfile(origen / "plato.js", v / "escena" / "platos" / f"{nombre}.js")
    avisos = []
    for pz in sorted((origen / "piezas").glob("*.js")) if (origen / "piezas").is_dir() else []:
        d = v / "escena" / "piezas" / pz.name
        if d.is_file() and d.read_bytes() != pz.read_bytes():
            avisos.append(f"la pieza {pz.name} ya existía distinta en el video: se dejó la del video")
            continue
        shutil.copyfile(pz, d)
    return avisos


# ------------------------------------------------------------------ el reparto
def origenes():
    """{archivo: [videos de donde salió]} desde biblioteca/indice.json (para no ofrecerle a un video su propio borrador)."""
    try:
        d = json.loads(INDICE.read_text(encoding="utf-8")).get("piezas", {})
        return {x.get("archivo"): x.get("origen") or [] for x in d.values()}
    except (OSError, ValueError):
        return {}


ELEGIDO = re.compile(r"almac[eé]n:\s*`?([a-z0-9_]+-[0-9a-f]{8})`?", re.I)


def elegido(ficha: str) -> str:
    """21-dic: el decorado del almacén que el director eligió desde el menú («almacén: calle-1a2b3c4d»), o ''."""
    m = ELEGIDO.search(ficha or "")
    return m.group(1).lower() if m else ""


def del_menu(ped: dict, capas: dict) -> bool:
    """Lo mismo que pide el menú: misma época y (mismo país, cualquier país o plató de explicación)."""
    if capas.get("abstracto"):
        return True
    if capas.get("anio") is None or ped.get("anio") is None or not contexto.misma_epoca(ped["anio"], capas["anio"]):
        return False
    return bool(capas.get("pais_libre")) or contexto.norm(capas.get("pais") or "") == contexto.norm(ped.get("pais") or "?")


def asignar(v, piezas, nombre_video, orig=None, alm=None):
    orig = orig or {}
    alm = alm if alm is not None else (almacen() if contexto else {})
    pl = v / "planos.md"
    fichas = fichas_de_planos(pl.read_text(encoding="utf-8", errors="replace")) if pl.exists() else {}
    historia = epoca_del_video(v, fichas) if (alm and contexto) else (None, None)
    plan = {}
    for p in platos_pedidos(v):
        actual = v / "escena" / "platos" / f"{p}.js"
        lineas = len(actual.read_text(encoding="utf-8", errors="replace").splitlines()) if actual.exists() else 0
        # 11-dic: una variante ya montada (retomada) es corta, pero NO se vuelve a copiar encima: se termina sobre ella
        es_variante = actual.exists() and "perillas(base" in actual.read_text(encoding="utf-8", errors="replace")
        if lineas >= 40 or es_variante:
            plan[p] = {"hacer": "terminar", "archivo": f"escena/platos/{p}.js", "lineas": lineas, "respaldo": []}
            continue
        if alm:
            ped = pedido(v, p, fichas.get(p, ""), historia)
            pick = elegido(fichas.get(p, ""))
            x = alm.get(pick) if pick else None
            if x and not (str(x.get("origen") or "").startswith(nombre_video[:13]) and nombre_video[:13]) \
                    and del_menu(ped, x["capas"]):
                plan[p] = {"hacer": "usar", "pid": pick, "motivo": "lo eligió el director desde el menú del almacén",
                           "marcas": sorted((x.get("marcas") or {})), "carteles": x.get("carteles") or {},
                           "probado": bool(x.get("probado")), "respaldo": [], "pedido": ped}
                continue
            cand = candidatos(p, ped, alm, nombre_video)
            if cand:
                pid, motivo, x = cand[0]
                plan[p] = {"hacer": "usar", "pid": pid, "motivo": motivo, "marcas": sorted((x.get("marcas") or {})),
                           "carteles": x.get("carteles") or {}, "probado": bool(x.get("probado")),
                           "respaldo": [c[0] for c in cand[1:2]], "pedido": ped}
                continue
            if PERILLAS_JS.is_file():
                var = variantes(p, ped, alm, nombre_video)
                if var:
                    pid, motivo, x = var[0]
                    plan[p] = {"hacer": "variante", "pid": pid, "motivo": motivo, "marcas": sorted((x.get("marcas") or {})),
                               "carteles": x.get("carteles") or {}, "probado": bool(x.get("probado")),
                               "desc": x.get("desc") or "", "capas": {k: x["capas"].get(k) for k in ("anio", "pais", "institucion")},
                               "respaldo": [c[0] for c in var[1:2]], "pedido": ped}
                    continue
            plan[p] = {"hacer": "nuevo", "pedido": ped}
            continue
        # sin almacén (el taller no lo trajo): lo de siempre con la biblioteca vieja
        cand = [x for x in piezas if x["sitio"] == p and nombre_video not in orig.get(x["archivo"], [])]
        cand.sort(key=lambda x: (-x["usos"], x["archivo"]))
        if cand:
            plan[p] = {"hacer": "biblioteca", "pieza": cand[0]["archivo"], "usos": cand[0]["usos"],
                       "respaldo": [c["archivo"] for c in cand[1:2]], "borrador": lineas}
        elif lineas:
            plan[p] = {"hacer": "terminar", "archivo": f"escena/platos/{p}.js", "lineas": lineas, "respaldo": []}
        else:
            plan[p] = {"hacer": "nuevo"}
    return plan


def escribir(v, plan):
    avisos = []
    for p, x in plan.items():
        if x["hacer"] == "usar":
            # 24-dic: el decorado se usa con perillas (la base intacta, solo se cambian los objetos). Antes se copiaba
            # «tal cual, sin adaptar», y si traía cosas de otra historia (la pantalla del estafador, fajos de billetes) el
            # director lo descartaba entero y construía otro: 0 de 5 reusados con 425 decorados en el almacén.
            if PERILLAS_JS.is_file() and not conflictos_piezas(v, x["pid"]) \
                    and not (v / "escena" / "platos" / f"{p}.js").exists():
                copiar_variante(v, p, x["pid"])
                x["perillas"] = True
            else:
                avisos += copiar(v, p, x["pid"])
    for p, x in plan.items():
        if x["hacer"] != "variante":
            continue
        choque = conflictos_piezas(v, x["pid"])
        if choque or not PERILLAS_JS.is_file():
            # 11-dic: una variante necesita SUS piezas; si otro plató ya trajo una distinta con el mismo nombre, se hace nuevo
            avisos.append(f"{p}: la variante de {x['pid']} no se usó ({'piezas con el mismo nombre: ' + ', '.join(choque) if choque else 'faltan las perillas'}); se hace NUEVO")
            plan[p] = {"hacer": "nuevo", "pedido": x.get("pedido")}
            continue
        copiar_variante(v, p, x["pid"])
    (v / "biblioteca-preasignada.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    t = ["# Platós de este video: qué hacer con cada uno (lo decidió el programa, no se discute)", ""]
    for p, x in plan.items():
        if x["hacer"] == "terminar":
            t.append(f"- **{p}**: TERMINAR sobre `escena/platos/{p}.js` (ya trae {x['lineas']} líneas). No lo reescribas: "
                     f"solo completa lo que falte y corrige lo que la foto muestre mal.")
        elif x["hacer"] == "usar" and x.get("perillas"):
            carteles = ", ".join(f"`{k}` «{v}»" for k, v in x["carteles"].items())
            t.append(
                f"- **{p}**: USAR el decorado `{x['pid']}` del almacén ({x['motivo']}"
                + ("; ya revisado con fotos" if x["probado"] else "") + "). "
                f"Ya está copiado: la base en `escena/platos/base/{p}.js` (**no la toques**: paredes, suelo, medidas y "
                f"marcas quedan como están, así nada se mueve ni tiembla) y tu plató en `escena/platos/{p}.js`, que es "
                f"`perillas(base, {{ }})`. **No lo descartes por traer objetos de otra historia**: lo que no va (una "
                f"pantalla, dinero, papeles, un cartel) se QUITA con `quitar`, un texto se cambia con `carteles`, un color "
                f"con `colores`, y lo que falte se pone con `extras` en sus marcas (lista completa en la cabecera de "
                f"`escena/perillas.js`). Tus planos se arman con SUS marcas: "
                f"{', '.join(f'`{m}`' for m in x['marcas']) or '(las del archivo)'}."
                + (f" Sus carteles: {carteles}." if carteles else "")
                + f" Pon en su `banco.camaras` las cámaras de TUS planos, fotografíalo (`node banco.mjs platos/{p}.js`) y "
                f"MIRA cada foto: si se ve el borde del decorado, corrige SOLO tu cámara; si sobra o falta un objeto, "
                f"perillas. Solo si el SITIO mismo no es el de tu historia (otro tipo de lugar, paredes o ventanas que no "
                f"se arreglan con perillas) se hace NUEVO: borra solo tu `escena/platos/{p}.js`, escríbelo entero y "
                f"explica en el informe qué tenía el sitio que no servía (traer objetos de otra historia NO es motivo)."
                + (f" Respaldo: `{x['respaldo'][0]}` del almacén." if x["respaldo"] else ""))
        elif x["hacer"] == "usar":
            carteles = ", ".join(f"`{k}` «{v}»" for k, v in x["carteles"].items())
            t.append(
                f"- **{p}**: USAR TAL CUAL el decorado `{x['pid']}` del almacén ({x['motivo']}"
                + ("; ya revisado con fotos" if x["probado"] else "") + "). "
                f"Ya está copiado en `escena/platos/{p}.js` con sus piezas, y carga. **No lo reescribas ni lo adaptes**: "
                f"es lo que ahorra. Tus planos se arman con SUS marcas: {', '.join(f'`{m}`' for m in x['marcas']) or '(las del archivo)'}."
                + (f" Sus carteles ({carteles}): si dicen algo que no va con esta historia, cambia SOLO ese texto." if carteles else "")
                + f" Antes de montar, pon en su `banco.camaras` las cámaras de TUS planos y fotografíalo "
                f"(`node banco.mjs platos/{p}.js`): si una foto deja ver el borde del decorado, algo flotando o un sitio que "
                f"no se reconoce, corrige SOLO tu cámara; si aun así no sirve, constrúyelo NUEVO y explícalo en el informe."
                + (f" Respaldo si no sirve: `{x['respaldo'][0]}` del almacén." if x["respaldo"] else ""))
        elif x["hacer"] == "variante":
            cap = x.get("capas") or {}
            ped = x.get("pedido") or {}
            carteles = ", ".join(f"`{k}` «{v}»" for k, v in x["carteles"].items())
            t.append(
                f"- **{p}**: VARIANTE del decorado `{x['pid']}` del almacén ({x['motivo']}; el decorado es "
                f"{cap.get('pais') or '?'} {cap.get('anio') or '?'}, tu sitio es {ped.get('pais') or '?'} {ped.get('anio') or '?'}). "
                f"Ya está copiado: la base en `escena/platos/base/{p}.js` (**no la toques**) y tu plató en `escena/platos/{p}.js`, "
                f"que es `perillas(base, {{ }})`. **Solo** rellena ese objeto de perillas (lista completa en la cabecera de "
                f"`escena/perillas.js`): `carteles` (textos en el idioma y la época de tu sitio), `colores`, `pared`/`suelo`/"
                f"`techo`/`zocalo`, `luz`, `sol`, `grado`, `quitar` (TODO lo que no exista en tu época o tu país: pantallas, "
                f"coches, letreros de otro idioma…) y `extras` (piezas del kit en sus marcas). Tus planos se arman con SUS marcas: "
                f"{', '.join(f'`{m}`' for m in x['marcas']) or '(las del archivo)'}."
                + (f" Sus carteles: {carteles}." if carteles else "")
                + f" Pon en su `banco.camaras` (dentro de las perillas no: en tu plano) las cámaras de TUS planos, fotografíalo "
                f"(`node banco.mjs platos/{p}.js`) y MIRA cada foto: si algo no es de la época o el sitio no se reconoce como el "
                f"de tu historia, quítalo o cámbialo con perillas. Si aun así no sirve, constrúyelo NUEVO (borra solo tu "
                f"`escena/platos/{p}.js` y escríbelo entero) y explica por qué en el informe."
                + (f" Respaldo: `{x['respaldo'][0]}`." if x.get("respaldo") else ""))
        elif x["hacer"] == "biblioteca":
            t.append(f"- **{p}**: COPIAR `../{x['pieza']}` (usada en {x['usos']} videos) a `escena/platos/{p}.js` y adaptar "
                     f"marcas, cámaras y luz a la ficha." + (f" Si no encaja, respaldo: `../{x['respaldo'][0]}`." if x["respaldo"] else ""))
        else:
            t.append(f"- **{p}**: NUEVO (no hay en el almacén ninguno que calce en época, lugar e institución). "
                     f"Al publicar el video entra al almacén.")
    if avisos:
        t += ["", "Avisos:"] + [f"- {a}" for a in avisos]
    (v / "biblioteca-preasignada.md").write_text("\n".join(t) + "\n", encoding="utf-8")
    return "\n".join(t)


def menu(v, alm=None, maximo=30, anio=None, pais=None) -> str:
    """21-dic: «mirar antes de crear». Los decorados del almacén que sirven para la época y el país de ESTA historia
    (los que diga el director; si no los dice, del guion), para que los tenga delante ANTES de escribir planos.md. Deja
    V/biblioteca-menu.md y devuelve el texto. Sin almacén o sin época/país claros, lo dice y no propone nada."""
    alm = alm if alm is not None else (almacen() if contexto else {})
    # solo el guion: el encargo trae fechas de hoy («2026-12-…») y el idioma («inglés»), que no son la historia
    texto = (v / "guion.txt").read_text(encoding="utf-8", errors="replace") if (v / "guion.txt").is_file() else ""
    if anio is None and contexto:
        anio = contexto.anio_dominante(texto, 1)
    if pais and contexto:
        pais = contexto.lugar_de(pais)[0] or contexto.norm(pais).strip()
    elif contexto:
        pais = contexto.lugar_dominante(texto, 1)[0]
    ped = {"anio": anio, "pais": pais}
    filas = []
    for pid, x in alm.items():
        if str(x.get("origen") or "").startswith(v.name[:13]) and v.name[:13]:
            continue
        c = x["capas"]
        if c.get("abstracto") or (anio is not None and pais and del_menu(ped, c)):
            filas.append((not c.get("abstracto"), not x.get("video_ok"), -len(x.get("usos") or []), pid, x))
    filas.sort(key=lambda t: t[:4])
    vistos, unicas = set(), []                  # el mismo decorado guardado dos veces se ofrece una sola
    for f in filas:
        clave = (f[4].get("nombre"), " ".join(str(f[4].get("desc") or "").split())[:80])
        if clave not in vistos:
            vistos.add(clave)
            unicas.append(f)
    filas = unicas
    sitios = [f for f in filas if f[0]][:maximo]
    explic = [f for f in filas if not f[0]][:8]
    t = ["# Menú del almacén para esta historia (léelo ANTES de escribir planos.md)", ""]
    if anio is None or not pais:
        t += ["No se pudo saber con seguridad la época o el país de la historia. Vuelve a pedir el menú diciéndolos: "
              f"`python3 ../canal/preparar_platos.py menu videos/{v.name} <año> <país o ciudad>` (por ejemplo "
              "`… 1925 chicago` o `… -44 roma`)."]
    else:
        t += [f"Historia de **{pais}, hacia {anio}**. Estos decorados ya existen, cargan solos y salen casi gratis. "
              "Si una escena de tu historia puede pasar en uno de ellos **sin forzar la historia**, elígelo: ponle a tu "
              "plató el mismo tipo de sitio y escribe al final de su título `· almacén: <id>`, por ejemplo "
              "`### oficina — la oficina del banco (Chicago, 1925) · almacén: oficina-1a2b3c4d`. Mira su foto antes "
              "de elegirlo. La historia y la calidad mandan: si ninguno encaja, crea el tuyo como siempre.", ""]
        if not sitios:
            t.append("(No hay todavía decorados de esta época y este país.)")
        for _a, _b, _c, pid, x in sitios:
            c = x["capas"]
            foto = f" · foto `../biblioteca/perillas/{pid}/{x['foto']}`" if x.get("foto") else ""
            libre = " · comodín (cualquier país)" if c.get("comodin") or (c.get("pais_libre") and c.get("pais")) else ""
            t.append(f"- `{pid}` · {x.get('nombre')} · {'interior' if x.get('interior') else 'exterior'} · "
                     f"{c.get('anio')} · {' '.join(str(x.get('desc') or '').split())[:110]}{libre}"
                     f" · marcas: {', '.join(list(x.get('marcas') or {})[:6]) or '—'}{foto}" + (" · ✔" if x.get("video_ok") else ""))
    if explic:
        t += ["", "Platós de explicación (sin época ni país; sirven en cualquier historia):"]
        for *_k, pid, x in explic:
            t.append(f"- `{pid}` · {x.get('nombre')} · {' '.join(str(x.get('desc') or '').split())[:100]}")
    out = "\n".join(t) + "\n"
    try:
        (v / "biblioteca-menu.md").write_text(out, encoding="utf-8")
    except OSError:
        pass
    return out


def probar():
    import tempfile
    global ALMACEN, PERILLAS_JS
    cat = catalogo("""- `biblioteca/platos/plato-calle-7459.js` · plato · calle · en prueba · usada 2 · arbol, calle · foto
- `biblioteca/platos/plato-calle-bec6.js` · plato · calle · en prueba · adoquin, calle · foto
- `biblioteca/platos/plato-patio-9243.js` · plato · patio · en prueba · usada 2 · arbol · foto
- `biblioteca/escenas/escena-x.js` · escena · x · en prueba · nada""")
    assert len(cat) == 3 and cat[0]["usos"] == 2
    n = 1
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        # sin almacén: el comportamiento de siempre
        v = d / "20261202-2347-c1-es"
        (v / "escena" / "platos").mkdir(parents=True)
        (v / "escena" / "platos" / "salon.js").write_text("x\n" * 50)
        (v / "ESTADO.md").write_text("- [x] Puerta 4 · planos.md: 22 planos, 3 platós (salon, calle, juzgado), 5 actos.")
        plan = asignar(v, cat, v.name, alm={})
        assert plan["salon"]["hacer"] == "terminar" and plan["calle"]["hacer"] == "biblioteca"
        assert plan["juzgado"]["hacer"] == "nuevo"
        n += 3
        if contexto is None:
            print(f"preparar_platos: {n} pruebas ok (sin almacén: no está contexto.py)")
            return
        # con almacén: un almacén de prueba con tres decorados
        ALMACEN = d / "almacen"
        for pid, desc, extra in [
            ("calle-paris", "la avenida señorial de París (1890)", {}),
            ("juzgado-ny", "sala del tribunal de Nueva York, 1920", {"probado": True}),
            ("mente-1", "la mente del estafador, escenario abstracto", {}),
        ]:
            (ALMACEN / pid / "piezas").mkdir(parents=True)
            (ALMACEN / pid / "plato.js").write_text(f"import '../piezas/{pid}-a.js';\nexport default {{}};\n")
            (ALMACEN / pid / "piezas" / f"{pid}-a.js").write_text("// pieza\n")
        cat_alm = {"platos": {
            "calle-paris": {"nombre": "calle", "desc": "la avenida señorial de París (1890)", "interior": False,
                            "marcas": {"puerta": [0, 0, 0], "ella": [1, 0, 0]}, "carteles": {"kiosco@1": "JOURNAUX"},
                            "origen": "otro-video", "video_ok": True, "usos": ["a"]},
            "juzgado-ny": {"nombre": "juzgado", "desc": "sala del tribunal de Nueva York, 1920", "interior": True,
                           "marcas": {"juez": [0, 0, 0]}, "carteles": {}, "origen": "otro", "probado": True},
            "mente-1": {"nombre": "mente", "desc": "la mente del estafador, escenario abstracto", "interior": True,
                        "marcas": {"centro": [0, 0, 0]}, "carteles": {}, "origen": "otro"},
        }}
        (ALMACEN / "catalogo.json").write_text(json.dumps(cat_alm, ensure_ascii=False))
        alm = almacen()
        assert set(alm) == {"calle-paris", "juzgado-ny", "mente-1"}
        # un video de París 1890: la calle y la mente sirven; el juzgado de Nueva York 1920 NO (otra época y país)
        v2 = d / "20261210-ab12-es"
        v2.mkdir()
        (v2 / "planos.md").write_text("""# Plan
Duración 58 s. 20 planos, 3 platós (calle, juzgado, mente).

## Los platós

### calle — la avenida de la mansión (París, 1890)
- Exterior: avenida con farolas.

### juzgado — la sala de audiencias
- Interior, sala de 12 x 11 m.

### mente — la mente de Ella
- escenario abstracto, vacío azul.

## El reparto
""")
        (v2 / "guion.txt").write_text("En París, en 1890, Thérèse Humbert engañó a medio país.")
        plan = asignar(v2, [], v2.name, alm=alm)
        assert plan["calle"]["hacer"] == "usar" and plan["calle"]["pid"] == "calle-paris", plan["calle"]
        assert plan["juzgado"]["hacer"] == "nuevo", plan["juzgado"]        # el de Nueva York 1920 no calza
        assert plan["mente"]["hacer"] == "usar" and plan["mente"]["pid"] == "mente-1"
        n += 3
        txt = escribir(v2, plan)
        assert ("USAR TAL CUAL" in txt or "No lo descartes por traer objetos" in txt) and "`puerta`" in txt
        assert (v2 / "escena" / "platos" / "calle.js").is_file()
        assert (v2 / "escena" / "piezas" / "calle-paris-a.js").is_file()     # con sus piezas: carga solo
        n += 3
        # 24-dic: con perillas, el decorado usado queda como base intacta + perillas (se cambian solo los objetos)
        if PERILLAS_JS.is_file():
            assert (v2 / "escena" / "platos" / "base" / "calle.js").is_file()
            assert "perillas(base" in (v2 / "escena" / "platos" / "calle.js").read_text(encoding="utf-8")
            n += 1
        # 24-dic: sinónimos de sitio y oficina de empresa = sitio común
        assert pedido(v2, "mente", "### mente — la balanza (escenario imaginario, Nueva York, 1849)")["abstracto"]
        assert not pedido(v2, "calle", "### calle — una calle de Nueva York (1849)")["abstracto"]
        assert _tipo("habitacion") == "cuarto" and _tipo("despacho-x") == "oficina" and _tipo("calle") == "calle"
        assert _capas_cmp({"institucion": None}, {"institucion": "oficina_empresa"})["institucion"] is None
        assert _capas_cmp({"institucion": None}, {"institucion": "policia"})["institucion"] == "policia"
        n += 3
        # un video de Ámsterdam 1945 (Van Meegeren): la calle de París NO sirve, aunque sea una calle
        v3 = d / "20261210-cd34-es"
        v3.mkdir()
        (v3 / "planos.md").write_text("""## Los platós

### calle — un canal de Ámsterdam (1945)
- Exterior con casas estrechas.

### juzgado — el tribunal de Ámsterdam (1947)
- Interior.
""")
        plan = asignar(v3, [], v3.name, alm=alm)
        assert plan["calle"]["hacer"] == "nuevo", plan["calle"]
        assert plan["calle"]["pedido"]["pais"] == "paises bajos" and plan["calle"]["pedido"]["anio"] == 1945
        assert plan["juzgado"]["hacer"] == "nuevo"
        n += 3
        # un juzgado de Nueva York 1922 SÍ usa el de 1920 (misma época, país e institución), y está probado
        v4 = d / "20261210-ef56-es"
        v4.mkdir()
        (v4 / "planos.md").write_text("## Los platós\n\n### tribunal — la sala del tribunal de Nueva York (1922)\n- Interior.\n")
        plan = asignar(v4, [], v4.name, alm=alm)
        assert plan["tribunal"]["hacer"] == "usar" and plan["tribunal"]["pid"] == "juzgado-ny", plan["tribunal"]
        assert plan["tribunal"]["probado"] is True
        n += 2
        # nunca se ofrece un decorado que salió del mismo video
        alm2 = {k: {**x, "origen": v4.name} for k, x in alm.items()}
        assert asignar(v4, [], v4.name, alm=alm2)["tribunal"]["hacer"] == "nuevo"
        n += 1
        # 11-dic: VARIANTE. Un tribunal de Londres 1925 no calza con el de Nueva York 1920 (otro país), pero es el mismo tipo
        # de sitio y la misma época: se usa de base y solo se giran sus perillas
        pass  # (PERILLAS_JS es global: ver el comienzo de probar)
        guardado = PERILLAS_JS
        PERILLAS_JS = d / "perillas.js"
        PERILLAS_JS.write_text("export function perillas(b, p) { return b; }\n")
        (ALMACEN / "juzgado-ny" / "plato.js").write_text(
            "import '../piezas/juzgado-ny-a.js';\nimport  x from \"../piezas/juzgado-ny-a.js\";\nexport default {};\n")
        v5 = d / "20261211-gh78-es"
        v5.mkdir()
        (v5 / "planos.md").write_text("## Los platós\n\n### juzgado — la sala del tribunal de Londres (1925)\n- Interior.\n\n"
                                      "### calle — un canal de Ámsterdam (1945)\n- Exterior.\n")
        plan = asignar(v5, [], v5.name, alm=alm)
        assert plan["juzgado"]["hacer"] == "variante" and plan["juzgado"]["pid"] == "juzgado-ny", plan["juzgado"]
        assert "otro país" in plan["juzgado"]["motivo"]
        assert plan["calle"]["hacer"] == "nuevo", plan["calle"]           # la calle de París 1890: 55 años, no es variante
        # una calle de Bruselas 1895: misma época que la de París 1890, pero es un exterior de otro país -> NUEVO
        v7 = d / "20261211-kl12-es"
        v7.mkdir()
        (v7 / "planos.md").write_text("## Los platós\n\n### calle — una calle de Bruselas (1895)\n- Exterior.\n")
        assert asignar(v7, [], v7.name, alm=alm)["calle"]["hacer"] == "nuevo"
        n += 1
        txt = escribir(v5, plan)
        base = (v5 / "escena" / "platos" / "base" / "juzgado.js").read_text()
        assert "'../../piezas/juzgado-ny-a.js'" in base and '"../../piezas/juzgado-ny-a.js"' in base, base
        assert (v5 / "escena" / "piezas" / "juzgado-ny-a.js").is_file() and (v5 / "escena" / "perillas.js").is_file()
        pl = (v5 / "escena" / "platos" / "juzgado.js").read_text()
        assert "import base from './base/juzgado.js'" in pl and "perillas(base" in pl
        assert "VARIANTE" in txt and "no la toques" in txt
        assert "juzgado" not in platos_pedidos(v5) or (v5 / "escena" / "platos" / "juzgado.js").is_file()
        assert "base" not in platos_pedidos(v5)                          # la base no cuenta como un plató más
        n += 6
        # si otro plató ya trajo una pieza distinta con el mismo nombre, la variante no se arriesga: NUEVO
        v6 = d / "20261211-ij90-es"
        (v6 / "escena" / "piezas").mkdir(parents=True)
        (v6 / "escena" / "piezas" / "juzgado-ny-a.js").write_text("// otra pieza con el mismo nombre\n")
        (v6 / "planos.md").write_text("## Los platós\n\n### juzgado — la sala del tribunal de Londres (1925)\n- Interior.\n")
        plan = asignar(v6, [], v6.name, alm=alm)
        assert plan["juzgado"]["hacer"] == "variante"
        txt = escribir(v6, plan)
        assert plan["juzgado"]["hacer"] == "nuevo" and "no se usó" in txt, txt
        assert not (v6 / "escena" / "platos" / "juzgado.js").exists()
        # sin perillas en el taller: nunca hay variante
        # retomado: la variante ya montada (con las perillas que giró el agente) no se vuelve a copiar encima
        mio = (v5 / "escena" / "platos" / "juzgado.js")
        mio.write_text(mio.read_text().replace("perillas(base, {", "perillas(base, { luz: 'noche',"))
        plan = asignar(v5, [], v5.name, alm=alm)
        assert plan["juzgado"]["hacer"] == "terminar", plan["juzgado"]
        escribir(v5, plan)
        assert "luz: 'noche'" in mio.read_text()
        n += 2
        PERILLAS_JS = d / "no-existe.js"
        assert asignar(v5, [], v5.name, alm=alm)["juzgado"]["hacer"] != "variante"
        PERILLAS_JS = guardado
        n += 4
        # 21-dic: la época de la historia no sale del encargo (nombre del video y fecha de hoy)
        v10 = d / "20261219-1345-c1-en"
        v10.mkdir()
        (v10 / "encargo.json").write_text('{"nombre": "20261219-1345-c1-en", "idioma": "inglés", "dia": "2026-12-19"}')
        (v10 / "planos.md").write_text("## Los platós\n\n### taberna — la taberna del puerto\n- Interior.\n")
        assert epoca_del_video(v10, fichas_de_planos((v10 / "planos.md").read_text())) == (None, None)
        n += 1
        # 21-dic: «mirar antes de crear». El menú de una historia de París 1890 ofrece la calle de París y la mente, no
        # el juzgado de Nueva York 1920
        v8 = d / "20261221-mn34-es"
        v8.mkdir()
        (v8 / "guion.txt").write_text("En 1890, en París, un estafador vendió la torre. París no lo podía creer.\n")
        m = menu(v8, alm)
        assert "`calle-paris`" in m and "`mente-1`" in m and "`juzgado-ny`" not in m, m
        assert (v8 / "biblioteca-menu.md").is_file() and "francia, hacia 1890" in m
        # el director dice la época y el lugar (el guion puede no decirlos): «1888 paris»
        (v8 / "guion.txt").write_text("Un estafador vendió la torre.\n")
        assert "Vuelve a pedir el menú" in menu(v8, alm)
        m2 = menu(v8, alm, anio=1888, pais="paris")
        assert "`calle-paris`" in m2 and "francia, hacia 1888" in m2, m2
        n += 2
        # el director lo eligió en planos.md: se usa ese, aunque el plató se llame de otra forma
        (v8 / "planos.md").write_text("## Los platós\n\n### avenida — la avenida de la torre (París, 1892) · almacén: "
                                      "calle-paris\n- Exterior.\n")
        assert elegido("### avenida — x · almacén: `calle-paris`") == ""          # un id de verdad lleva su huella
        assert elegido("### avenida — x · almacén: calle-1a2b3c4d") == "calle-1a2b3c4d"
        alm_h = {("calle-1a2b3c4d" if k == "calle-paris" else k): x for k, x in alm.items()}
        (v8 / "planos.md").write_text("## Los platós\n\n### avenida — la avenida de la torre (París, 1892) · almacén: "
                                      "calle-1a2b3c4d\n- Exterior.\n")
        pl8 = asignar(v8, [], v8.name, alm=alm_h)
        assert pl8["avenida"]["hacer"] == "usar" and pl8["avenida"]["pid"] == "calle-1a2b3c4d", pl8
        # pero no si es de otra época (el menú no lo habría ofrecido)
        (v8 / "planos.md").write_text("## Los platós\n\n### avenida — la avenida (París, 1960) · almacén: "
                                      "calle-1a2b3c4d\n- Exterior.\n")
        assert asignar(v8, [], v8.name, alm=alm_h)["avenida"]["hacer"] == "nuevo"
        n += 4
        # una copia de traducción no se ofrece; un campus (exterior) no recibe una oficina (interior) de la misma empresa
        cat_alm["platos"]["juzgado-ny-copia"] = {**cat_alm["platos"]["juzgado-ny"], "copia_de": "juzgado-ny"}
        (ALMACEN / "juzgado-ny-copia").mkdir()
        (ALMACEN / "juzgado-ny-copia" / "plato.js").write_text("export default {};\n")
        cat_alm["platos"]["oficina-sv"] = {"nombre": "oficina", "desc": "oficina de una tecnológica (Mountain View, 2014)",
                                           "interior": True, "marcas": {}, "carteles": {}, "origen": "otro"}
        (ALMACEN / "oficina-sv").mkdir()
        (ALMACEN / "oficina-sv" / "plato.js").write_text("export default {};\n")
        (ALMACEN / "catalogo.json").write_text(json.dumps(cat_alm, ensure_ascii=False))
        alm3 = almacen()
        assert "juzgado-ny-copia" not in alm3 and "oficina-sv" in alm3
        v9 = d / "20261221-op56-es"
        v9.mkdir()
        (v9 / "planos.md").write_text("## Los platós\n\n### campus — la fachada del campus tecnológico (Palo Alto, 2015)\n"
                                      "- Exterior.\n")
        assert asignar(v9, [], v9.name, alm=alm3)["campus"]["hacer"] == "nuevo"
        n += 2
    print(f"preparar_platos: {n} pruebas ok (almacén: época, lugar e institución; usa tal cual o variante con perillas)")


if __name__ == "__main__":
    if sys.argv[1:2] == ["probar"]:
        probar()
    elif sys.argv[1:2] == ["menu"] and len(sys.argv) > 2:
        v = Path(sys.argv[2])
        if not v.is_dir() or contexto is None:
            print("sin carpeta de video o sin almacén: no hay menú; crea los platós como siempre")
            sys.exit(0)
        a = sys.argv[3] if len(sys.argv) > 3 else ""
        print(menu(v, anio=int(a) if re.fullmatch(r"-?\d{1,4}", a) else None,
                   pais=" ".join(sys.argv[4:]) or None))
    elif len(sys.argv) > 1:
        v = Path(sys.argv[1])
        if not v.is_dir():
            print("sin carpeta de video todavía: nada que preparar")
            sys.exit(0)
        piezas = catalogo(CATALOGO.read_text(encoding="utf-8")) if CATALOGO.exists() else []
        plan = asignar(v, piezas, v.name, origenes())
        if not plan:
            print("el video todavía no tiene planos: el agente sigue la regla de la biblioteca de siempre")
            sys.exit(0)
        print(escribir(v, plan))
    else:
        print(__doc__)
