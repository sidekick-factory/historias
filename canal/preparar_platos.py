"""La biblioteca primero, sin que el agente tenga que buscar (7-dic-2026; almacén nuevo 10-dic-2026).

Antes de construir decorados, este programa (sin IA) mira qué platós pide el video y le deja al agente, para cada uno,
qué hacer:
  - «terminar»: el video retomado ya trae ese plató escrito -> se termina sobre ese archivo, no se reescribe.
  - «usar»: en el ALMACÉN hay un decorado que calza en época, lugar e institución -> ya queda copiado con sus piezas en
    escena/, carga solo, y se usa TAL CUAL: el director arma sus planos con las marcas de ese decorado.
  - «nuevo»: no hay nada que calce -> se construye (y al publicar el video entra al almacén para los que vengan).

10-dic: por qué cambió. Antes buscaba en biblioteca/platos por el NOMBRE del sitio y decía «copia y adapta»: elegía
una calle de París para una calle de Ámsterdam, la IA la reescribía entera (costaba igual que una nueva) y además 103
de 106 decorados de esa biblioteca no tenían sus piezas guardadas, así que no cargaban. El almacén nuevo
(biblioteca/perillas, que trae el taller desde la rama motor-perillas) guarda cada decorado CON sus piezas y ficha su
época, lugar e institución (canal/perillas/contexto.py): un decorado solo se ofrece si las tres capas calzan.

Prioridad entre los que calzan: los ya revisados con fotos («probado»), los que salieron en un video aprobado, los más
usados. Nunca uno que vino de este mismo video. Deja V/biblioteca-preasignada.json y .md (el .md es el que lee el agente).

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
    extra = ""
    for f in ("guion.txt", "encargo.json"):
        if (v / f).is_file():
            extra += " " + (v / f).read_text(encoding="utf-8", errors="replace")
    anio = anios.most_common(1)[0][0] if anios else contexto.anio_de(extra)
    pais = paises.most_common(1)[0][0] if paises else contexto.lugar_de(extra)[0]
    return anio, pais


def pedido(v, nombre: str, ficha: str, de_la_historia=(None, None)) -> dict:
    """Las capas duras que pide el video para un sitio: de su ficha en planos.md y, lo que no diga, de la historia."""
    titulo = ficha.splitlines()[0] if ficha else ""
    texto = f"{nombre} {ficha}"
    abstracto = contexto.abstracto_de(f"{nombre} {titulo}", nombre) or contexto.abstracto_de(texto, nombre)
    anio = contexto.anio_de(titulo) or contexto.anio_de(texto)
    pais = contexto.lugar_de(titulo)[0] or contexto.lugar_de(texto)[0]
    if not abstracto:
        anio = anio if anio is not None else de_la_historia[0]
        pais = pais or de_la_historia[1]
    t = contexto.norm(ficha)
    ambito = "interior" if re.search(r"\binterior|\bsala de\b|\bhabitacion|\bdespacho|\btaller", t) else (
        "exterior" if re.search(r"\bexterior|\bcalle|\bavenida|\bplaza|\bmuelle|\bpuerto|\bcampo\b", t) else None)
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
        capas = x.get("contexto") or contexto.extraer(pid, x)
        out[pid] = {**x, "capas": capas}
    return out


def _tipo(nombre: str) -> str:
    return re.split(r"[-_]", nombre.lower())[0]


def candidatos(nombre: str, ped: dict, alm: dict, nombre_video: str) -> list:
    """Los decorados del almacén que sirven para este sitio, de mejor a peor, con el motivo."""
    out = []
    for pid, x in alm.items():
        if str(x.get("origen") or "").startswith(nombre_video[:13]) and nombre_video[:13]:
            continue                                     # nunca un decorado que salió de este mismo video
        capas = x["capas"]
        # mismo TIPO de sitio: si es una institución, la misma institución; si es un sitio común o de explicación,
        # el mismo tipo (calle con calle, cocina con cocina). Una calle de época no sirve de cocina aunque calce el año.
        if ped.get("institucion"):
            if capas.get("institucion") != ped["institucion"]:
                continue
        elif _tipo(str(x.get("nombre") or pid)) != _tipo(nombre):
            continue
        sirve, motivo = contexto.calza(ped, capas)
        if sirve:
            out.append((pid, motivo, x))
    out.sort(key=lambda t: (not t[2].get("probado"), not t[2].get("video_ok"), -len(t[2].get("usos") or []), t[0]))
    return out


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
        if lineas >= 40:
            plan[p] = {"hacer": "terminar", "archivo": f"escena/platos/{p}.js", "lineas": lineas, "respaldo": []}
            continue
        if alm:
            ped = pedido(v, p, fichas.get(p, ""), historia)
            cand = candidatos(p, ped, alm, nombre_video)
            if cand:
                pid, motivo, x = cand[0]
                plan[p] = {"hacer": "usar", "pid": pid, "motivo": motivo, "marcas": sorted((x.get("marcas") or {})),
                           "carteles": x.get("carteles") or {}, "probado": bool(x.get("probado")),
                           "respaldo": [c[0] for c in cand[1:2]], "pedido": ped}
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
            avisos += copiar(v, p, x["pid"])
    (v / "biblioteca-preasignada.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    t = ["# Platós de este video: qué hacer con cada uno (lo decidió el programa, no se discute)", ""]
    for p, x in plan.items():
        if x["hacer"] == "terminar":
            t.append(f"- **{p}**: TERMINAR sobre `escena/platos/{p}.js` (ya trae {x['lineas']} líneas). No lo reescribas: "
                     f"solo completa lo que falte y corrige lo que la foto muestre mal.")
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


def probar():
    import tempfile
    global ALMACEN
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
        assert "USAR TAL CUAL" in txt and "No lo reescribas" in txt and "`puerta`" in txt
        assert (v2 / "escena" / "platos" / "calle.js").is_file()
        assert (v2 / "escena" / "piezas" / "calle-paris-a.js").is_file()     # con sus piezas: carga solo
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
    print(f"preparar_platos: {n} pruebas ok (almacén: época, lugar e institución; usa tal cual, con sus piezas)")


if __name__ == "__main__":
    if sys.argv[1:2] == ["probar"]:
        probar()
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
