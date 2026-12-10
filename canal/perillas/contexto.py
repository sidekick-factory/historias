"""Las capas duras de un plató: época, lugar e institución (9-dic-2026).

Un decorado de la biblioteca SOLO se reutiliza si sus capas duras calzan con lo que pide la historia:

    época  ·  lugar  ·  institución        <- si una falla, no se reutiliza (se deriva una variante o se crea)
    luz, hora, clima, carteles, colores, suelo, gente, cámara  <- perillas: se ajustan, no hace falta crear nada

Así un despacho del FBI de los 80 no hace de oficina de la KGB, y a la vez una calle de París de 1925 sí sirve
para otra historia de París de 1925 con otra luz y otros carteles.

    python canal/perillas/contexto.py fichar     # rellena «contexto» en biblioteca/perillas/catalogo.json
    python canal/perillas/contexto.py revisar    # lista los platós a los que les falta una capa
    python canal/perillas/contexto.py probar
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CAT = AQUI.parent.parent / "biblioteca" / "perillas"
KITS = AQUI.parent.parent / "biblioteca" / "kits"
VIDEOS = AQUI.parent.parent / "videos"

HOY = 2026
TOLERANCIA = 15          # años de diferencia que se consideran la misma época
TOLERANCIA_HOY = 30      # «actual» abarca lo reciente

DECADAS = {"diez": 1910, "veinte": 1920, "treinta": 1930, "cuarenta": 1940, "cincuenta": 1950,
           "sesenta": 1960, "setenta": 1970, "ochenta": 1980, "noventa": 1990}
SIGLOS = {"xviii": 1750, "xix": 1850, "xx": 1950, "xxi": 2010}

# ciudad o palabra -> país (lo que de verdad aparece en la biblioteca; se amplía solo)
LUGARES = {
    "paris": "francia", "frances": "francia", "francia": "francia", "gendarme": "francia", "journaux": "francia",
    "chicago": "eeuu", "texas": "eeuu", "nueva york": "eeuu", "bayonne": "eeuu", "boston": "eeuu",
    "berkeley": "eeuu", "california": "eeuu", "washington": "eeuu", "eeuu": "eeuu", "ee. uu": "eeuu",
    "estados unidos": "eeuu", "sheriff": "eeuu", "fbi": "eeuu", "u.s. army": "eeuu", "dolar": "eeuu",
    "hannover": "alemania", "hanover": "alemania", "alemania": "alemania", "aleman": "alemania",
    "constantinopla": "turquia", "otomano": "turquia", "bizancio": "turquia", "turquia": "turquia",
    "tiro": "fenicia", "fenicio": "fenicia", "alejandro": "fenicia",
    "calcuta": "india", "india": "india", "martinica": "caribe", "caribe": "caribe", "tropico": "caribe",
    "hanoi": "vietnam", "vietnam": "vietnam", "indochina": "vietnam",
    "moscu": "urss", "kgb": "urss", "sovietico": "urss", "urss": "urss", "union sovietica": "urss",
    "londres": "reino unido", "cardiff": "reino unido", "gales": "reino unido", "inglaterra": "reino unido",
    "mexico": "mexico", "madrid": "espana", "espana": "espana", "japon": "japon", "tokio": "japon",
    "china": "china", "pekin": "china", "brasil": "brasil", "argentina": "argentina",
}

# 10-dic: el diccionario de arriba solo conocía los países de la biblioteca inicial, y una historia de Ámsterdam o de
# Buenos Aires quedaba «sin lugar»: su decorado no se podía reutilizar NUNCA. Esto cubre el mundo (país, capitales y
# ciudades grandes, y el gentilicio), escrito sin tildes porque se compara con norm().
_MUNDO = {
    "paises bajos": ["holanda", "holandes", "neerlandes", "amsterdam", "la haya", "rotterdam", "utrecht"],
    "belgica": ["belgica", "belga", "bruselas", "amberes", "brujas"],
    "suiza": ["suiza", "suizo", "zurich", "ginebra", "berna", "basilea"],
    "austria": ["austria", "austriaco", "viena", "salzburgo"],
    "italia": ["italia", "italiano", "roma", "milan", "venecia", "napoles", "florencia", "turin", "sicilia"],
    "portugal": ["portugal", "portugues", "lisboa", "oporto"],
    "irlanda": ["irlanda", "irlandes", "dublin"],
    "escocia": ["escocia", "escoces", "edimburgo", "glasgow"],
    "suecia": ["suecia", "sueco", "estocolmo"], "noruega": ["noruega", "noruego", "oslo"],
    "dinamarca": ["dinamarca", "danes", "copenhague"], "finlandia": ["finlandia", "finlandes", "helsinki"],
    "polonia": ["polonia", "polaco", "varsovia", "cracovia"], "hungria": ["hungria", "hungaro", "budapest"],
    "chequia": ["checoslovaquia", "chequia", "checo", "praga"], "rumania": ["rumania", "rumano", "bucarest"],
    "grecia": ["grecia", "griego", "atenas"], "rusia": ["rusia", "ruso", "san petersburgo", "zar "],
    "ucrania": ["ucrania", "ucraniano", "kiev"], "israel": ["israel", "israeli", "jerusalen", "tel aviv"],
    "egipto": ["egipto", "egipcio", "el cairo", "alejandria"], "marruecos": ["marruecos", "marroqui", "casablanca"],
    "sudafrica": ["sudafrica", "sudafricano", "johannesburgo", "ciudad del cabo"],
    "nigeria": ["nigeria", "nigeriano", "lagos"], "kenia": ["kenia", "keniano", "nairobi"],
    "iran": ["iran", "irani", "persia", "persa", "teheran"], "irak": ["irak", "iraqui", "bagdad"],
    "arabia": ["arabia saudi", "saudi", "riad", "la meca", "dubai", "emiratos"],
    "pakistan": ["pakistan", "pakistani", "karachi"], "corea": ["corea", "coreano", "seul", "pyongyang"],
    "tailandia": ["tailandia", "tailandes", "bangkok", "siam"], "filipinas": ["filipinas", "filipino", "manila"],
    "indonesia": ["indonesia", "indonesio", "yakarta", "bali"], "singapur": ["singapur"],
    "australia": ["australia", "australiano", "sidney", "sydney", "melbourne"],
    "nueva zelanda": ["nueva zelanda", "neozelandes"], "canada": ["canada", "canadiense", "toronto", "montreal",
                                                                "vancouver", "quebec"],
    "cuba": ["cuba", "cubano", "la habana"], "colombia": ["colombia", "colombiano", "bogota", "medellin", "cali"],
    "venezuela": ["venezuela", "venezolano", "caracas"], "peru": ["peru", "peruano", "lima", "cusco"],
    "chile": ["chile", "chileno", "santiago de chile", "valparaiso"],
    "argentina": ["buenos aires", "argentino", "rosario", "cordoba argentina"],
    "uruguay": ["uruguay", "uruguayo", "montevideo"], "paraguay": ["paraguay", "paraguayo", "asuncion"],
    "bolivia": ["bolivia", "boliviano", "la paz"], "ecuador": ["ecuador", "ecuatoriano", "quito", "guayaquil"],
    "panama": ["panama", "panameno"], "puerto rico": ["puerto rico", "puertorriqueno", "san juan"],
    "honduras": ["honduras", "hondureno", "tegucigalpa", "poyais"], "guatemala": ["guatemala", "guatemalteco"],
    "republica dominicana": ["dominicana", "santo domingo"], "haiti": ["haiti", "haitiano"],
    "mexico": ["mexicano", "guadalajara", "monterrey", "cancun"],
    "brasil": ["brasileno", "rio de janeiro", "sao paulo", "brasilia"],
    "espana": ["espanol", "barcelona", "sevilla", "valencia", "bilbao"],
    "alemania": ["berlin", "munich", "hamburgo", "frankfurt", "nazi", "reich"],
    "reino unido": ["britanico", "ingles", "manchester", "liverpool", "oxford", "cambridge", "escotland yard"],
    "eeuu": ["estadounidense", "norteamericano", "los angeles", "san francisco", "las vegas", "miami", "detroit",
             "filadelfia", "nueva jersey", "wall street", "hollywood", "florida", "nueva orleans", "seattle"],
    "francia": ["marsella", "lyon", "niza", "versalles"], "japon": ["japones", "osaka", "kioto", "hiroshima"],
    "china": ["chino", "shanghai", "hong kong", "canton"], "india": ["indio", "bombay", "mumbai", "delhi"],
    "turquia": ["estambul", "ankara", "turco"],
}
# palabras que también son palabras comunes en castellano (calidad, la paz, limas, quitó, brujas, romántica, zarpar…):
# como la búsqueda es por comienzo de palabra, darían lugares falsos. Fuera.
_AMBIGUAS = {"cali", "lagos", "la paz", "lima", "rosario", "bali", "zar", "berna", "quito", "florida", "san juan",
             "ginebra", "brujas", "roma", "canton", "escotland yard", "indio", "chile"}
for _pais, _palabras in _MUNDO.items():
    for _w in _palabras:
        if _w.strip() not in _AMBIGUAS:
            LUGARES.setdefault(_w.strip(), _pais)

# institución o función del sitio -> etiqueta (lo que NO se puede confundir)
INSTITUCIONES = {
    "fbi": ["fbi", "agente federal", "oficina federal"],
    "kgb": ["kgb", "sovietic", "stasi"],
    "policia": ["policia", "comisaria", "sheriff", "gendarmeria", "guardia civil"],
    "juzgado": ["juzgado", "tribunal", "audiencia", "palacio de justicia", "corte de justicia"],
    "carcel": ["carcel", "celda", "prision", "penal"],
    "banco": ["banco", "ventanilla de un banco", "caja fuerte", "teller"],
    "bolsa": ["bolsa", "parque de futuros", "futuros", "ticker"],
    "laboratorio": ["laboratorio", "sala de computadoras", "sala de ordenadores", "centro de calculo"],
    "escuela": ["escuela", "aula", "facultad", "campus", "universidad", "mba", "colegio"],
    "militar": ["militar", "army", "cuartel", "base militar", "ejercito"],
    "telefonica": ["centralita", "compania de telefonos", "trace room", "rastreo de la compania"],
    "hospital": ["hospital", "clinica", "quirofano", "enfermeria"],
    "iglesia": ["iglesia", "templo", "catedral", "mezquita", "sinagoga"],
    "hotel": ["hotel", "suite"],
    "oficina_empresa": ["oficina de", "seguridad de facebook", "sede de", "despacho de la empresa"],
    "taller": ["taller mecanico", "chatarreria", "aserradero", "fabrica"],
    "teatro": ["opera", "teatro", "palco"],
}
# sitios comunes: no son institución, calzan entre sí si la época y el lugar calzan
COMUNES = ("calle", "cocina", "salon", "cuarto", "bano", "casa", "patio", "plaza", "parada", "costa", "colina",
           "campo", "granja", "finca", "rio", "nieve", "ciudad", "pueblo", "mente", "mapa", "arena", "dique",
           "espigon", "techo", "muro", "muralla", "cafeteria", "taberna", "bodega", "campamento", "gradas",
           "ring", "gimnasio", "tiro", "guarida", "torre", "cadena", "hoy", "corte", "filtro", "porteria")


CIUDADES = {"paris", "chicago", "nueva york", "bayonne", "boston", "berkeley", "washington", "texas", "california",
            "hannover", "hanover", "constantinopla", "tiro", "calcuta", "martinica", "hanoi", "moscu", "londres",
            "cardiff", "madrid", "tokio", "pekin"}


def norm(s) -> str:
    s = unicodedata.normalize("NFD", str(s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def anio_de(texto: str):
    """El año que nombra un texto, o None. «años veinte» = 1920; «a. C.» en negativo; «de hoy» = actual."""
    t = norm(texto)
    m = re.search(r"\b(\d{3,4})\s*(?:a\.?\s*c\.?|antes de cristo)", t)
    if m:
        return -int(m.group(1))
    m = re.search(r"\b(1[0-9]{3}|20[0-4][0-9])\b", t)
    if m:
        return int(m.group(1))
    m = re.search(r"\b(?:de los |los |anos |años )(" + "|".join(DECADAS) + r")\b", t)
    if m:
        return DECADAS[m.group(1)]
    m = re.search(r"\b(?:de los |los |anos |años )(\d{2})\b", t)       # «de los 80», «años 20»
    if m and 10 <= int(m.group(1)) <= 99:
        return 1900 + int(m.group(1))
    m = re.search(r"\bsiglo\s+(xviii|xix|xx|xxi)\b", t)
    if m:
        return SIGLOS[m.group(1)]
    if re.search(r"\b(de hoy|actual|hoy en dia|moderno|moderna|contemporane)", t):
        return HOY
    return None


def lugar_de(texto: str):
    """(pais, ciudad) que nombra un texto. La ciudad solo si está en la lista."""
    t = norm(texto)
    pais = ciudad = None
    for nombre, p in LUGARES.items():
        if re.search(r"\b" + re.escape(nombre), t):
            pais = pais or p
            if nombre in CIUDADES:
                ciudad = ciudad or nombre
    return pais, ciudad


ABSTRACTOS = ("mente", "mapa", "corte", "filtro", "muro", "porteria", "ring", "plaza", "arena")
SENAL_ABSTRACTA = ("abstract", "vacio azul", "libro de texto", "mundo de juguete", "en miniatura", "metafora",
                   "como una pecera", "el escenario de la explicacion", "la subasta como", "de cuento",
                   "escenario abstracto", "plantilla")


def abstracto_de(texto: str, pid: str = "") -> bool:
    """Un plató de explicación o metáfora (la mente, un mapa vivo, un corte de libro de texto, un ring como subasta).

    No tiene época ni país: se reutiliza en cualquier historia, y por eso no se le exigen las capas duras.
    """
    t = norm(texto)
    if any(x in t for x in SENAL_ABSTRACTA):
        return True
    return norm(pid).split("-")[0].split("_")[0] in ABSTRACTOS and not re.search(r"\b(1[0-9]{3}|20[0-4][0-9])\b", t)


def institucion_de(texto: str, pid: str = ""):
    """La institución o función del sitio, o None si es un sitio común (calle, cocina, plaza…)."""
    t = norm(texto) + " " + norm(pid).replace("-", " ").replace("_", " ")
    for etiqueta, palabras in INSTITUCIONES.items():
        for p in palabras:
            if re.search(r"\b" + re.escape(p), t):
                return etiqueta
    return None


def extraer(pid: str, x: dict) -> dict:
    """Las capas duras de un plató del catálogo, leídas de su descripción y del guion del video que lo creó."""
    desc = str(x.get("desc") or "")
    nombre = str(x.get("nombre") or pid.split("-")[0])
    carteles = " ".join(str(v) for v in (x.get("carteles") or {}).values())
    texto = f"{nombre} {desc} {carteles}"
    abstracto = abstracto_de(texto, pid)
    anio = anio_de(texto)
    pais, ciudad = lugar_de(texto)
    inst = institucion_de(desc, pid)
    fuente = "catalogo"
    if not abstracto and (anio is None or pais is None):
        extra = guion_de(x.get("origen") or x.get("creado_en") or "")
        if extra:
            if anio is None:
                anio = anio_de(extra)
            if pais is None:
                pais, ciudad2 = lugar_de(extra)
                ciudad = ciudad or ciudad2
            if anio is not None or pais is not None:
                fuente = "guion"
    comun = inst is None and nombre.split("_")[0] in COMUNES
    supuesto = pais_libre = False
    if not abstracto and comun:
        if anio is None:                 # un sitio común sin ninguna pista de época es el de hoy (queda marcado)
            anio, supuesto = HOY, True
        if pais is None:                 # una cocina sin pista de país sirve en cualquier país (los carteles se giran)
            pais_libre = True
    falta = [] if abstracto else [k for k, v in (("epoca", anio), ("lugar", pais if not pais_libre else "libre"))
                                  if v is None]
    return {"anio": anio, "supuesto": supuesto, "pais": pais, "pais_libre": pais_libre, "ciudad": ciudad,
            "institucion": inst, "abstracto": abstracto,
            "ambito": "interior" if x.get("interior") else "exterior", "comun": comun,
            "fuente": fuente, "falta": falta}


def guion_de(origen: str) -> str:
    """El guion y los planos del video que creó el plató (para la época y el lugar que la descripción no dice)."""
    if not origen or origen == "cosecha":
        return ""
    t = ""
    for d in (KITS / origen, VIDEOS / origen):
        for n in ("guion.txt", "planos.md", "guion.json"):
            f = d / n
            if f.is_file():
                try:
                    t += f.read_text(encoding="utf-8", errors="replace")[:4000] + "\n"
                except OSError:
                    pass
    return t


def misma_epoca(a, b) -> bool:
    if a is None or b is None:
        return False
    if a >= HOY - TOLERANCIA_HOY and b >= HOY - TOLERANCIA_HOY:
        return True
    return abs(a - b) <= TOLERANCIA


def calza(pedido: dict, pieza: dict):
    """¿Sirve este plató de la biblioteca para lo que pide la historia? (sirve, motivo).

    pedido y pieza: {"anio": int|None, "pais": str|None, "institucion": str|None, "ambito": "interior"|"exterior"}
    Regla: las tres capas duras tienen que calzar. Si la pieza no está fichada, no se reutiliza.
    """
    if pieza.get("abstracto") or pedido.get("abstracto"):
        if pieza.get("abstracto") and pedido.get("abstracto"):
            return True, "plató de explicación (sin época ni país): se reutiliza siempre"
        return False, "uno es un plató de explicación y el otro un sitio real"
    if pieza.get("anio") is None or (pieza.get("pais") is None and not pieza.get("pais_libre")):
        return False, "el plató no está fichado (le falta época o lugar): no se reutiliza hasta ficharlo"
    if pedido.get("anio") is None or pedido.get("pais") is None:
        return False, "la historia no declaró época y lugar de este sitio"
    if pieza.get("supuesto") and pedido["anio"] < HOY - TOLERANCIA_HOY:
        return False, "el plató no dice de qué época es (se supone de hoy) y la historia es de otra época"
    if not misma_epoca(pedido["anio"], pieza["anio"]):
        return False, f"otra época (pide {pedido['anio']}, el plató es de {pieza['anio']})"
    if not pieza.get("pais_libre") and norm(pedido["pais"]) != norm(pieza["pais"]):
        return False, f"otro lugar (pide {pedido['pais']}, el plató es de {pieza['pais']})"
    pi, qi = pedido.get("institucion"), pieza.get("institucion")
    if (pi or None) != (qi or None):
        return False, f"otra institución (pide {pi or 'sitio común'}, el plató es {qi or 'un sitio común'})"
    if pedido.get("ambito") and pieza.get("ambito") and pedido["ambito"] != pieza["ambito"]:
        return False, f"uno es {pedido['ambito']} y el otro {pieza['ambito']}"
    return True, "calza en época, lugar e institución"


def cercano(pedido: dict, pieza: dict) -> bool:
    """¿Sirve como punto de partida para una VARIANTE? (más barato que crear de cero).

    Vale si es la misma institución o el mismo tipo de sitio y solo cambia la época o el país.
    """
    if pieza.get("anio") is None and pieza.get("pais") is None:
        return False
    if pedido.get("ambito") and pieza.get("ambito") and pedido["ambito"] != pieza["ambito"]:
        return False
    mismo_tipo = (pedido.get("institucion") or None) == (pieza.get("institucion") or None)
    return bool(mismo_tipo)


# ------------------------------------------------------------------ fichar el catálogo
def fichar(escribir: bool = True) -> dict:
    p = CAT / "catalogo.json"
    cat = json.loads(p.read_text(encoding="utf-8"))
    n = {"fichados": 0, "sin_epoca": 0, "sin_lugar": 0, "con_institucion": 0}
    for pid, x in cat.get("platos", {}).items():
        c = extraer(pid, x)
        x["contexto"] = c
        n["fichados"] += 1
        n["sin_epoca"] += c["anio"] is None
        n["sin_lugar"] += c["pais"] is None
        n["con_institucion"] += bool(c["institucion"])
    if escribir:
        p.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"fichados {n['fichados']} platós · sin época {n['sin_epoca']} · sin lugar {n['sin_lugar']} · "
          f"con institución {n['con_institucion']}")
    return n


def revisar() -> None:
    cat = json.loads((CAT / "catalogo.json").read_text(encoding="utf-8")).get("platos", {})
    faltan = []
    for pid, x in cat.items():
        c = x.get("contexto") or extraer(pid, x)
        if c.get("falta"):
            faltan.append(f"- {pid}: falta {', '.join(c['falta'])} · «{(x.get('desc') or '')[:70]}»")
    print(f"{len(faltan)} platós sin fichar del todo (no se reutilizan hasta tener época y lugar):")
    print("\n".join(faltan[:60]) or "  ninguno")


def probar() -> None:
    assert anio_de("despacho del FBI de los ochenta") == 1980
    assert anio_de("Palacio de Justicia de París, 1890") == 1890
    assert anio_de("Tiro (332 a. C.)") == -332
    assert anio_de("una cocina de hoy") == HOY
    assert anio_de("un pasillo cualquiera") is None
    assert lugar_de("una calle de París en 1925")[0] == "francia"
    assert lugar_de("apartamento del espía en Hannover")[0] == "alemania"
    assert institucion_de("despacho del FBI de los 80", "fbi-07bb11b6") == "fbi"
    assert institucion_de("la oficina del sheriff (Texas)", "oficina-a7dc87a2") == "policia"
    assert institucion_de("una cocina de hoy", "cocina-18cca54c") is None
    fbi = {"anio": 1985, "pais": "eeuu", "institucion": "fbi", "ambito": "interior"}
    kgb = {"anio": 1985, "pais": "urss", "institucion": "kgb", "ambito": "interior"}
    poli = {"anio": 1985, "pais": "eeuu", "institucion": "policia", "ambito": "interior"}
    assert calza(fbi, fbi)[0]
    assert not calza(kgb, fbi)[0] and "otro lugar" in calza(kgb, fbi)[1]
    assert not calza(poli, fbi)[0] and "institución" in calza(poli, fbi)[1]
    assert not calza({**fbi, "anio": 1925}, fbi)[0]
    assert not calza(fbi, {**fbi, "anio": None})[0]
    assert calza({**fbi, "anio": 1990}, fbi)[0]            # 5 años: misma época
    assert anio_de("Despacho del FBI de los 80") == 1980
    assert anio_de("parque de futuros de los sesenta") == 1960
    assert abstracto_de("MENTE: el vacio azul de la cabeza de Ruben", "mente-2340f38c") is True
    assert abstracto_de("una calle de Paris en 1925", "calle-2459bf50") is False
    ab = {"abstracto": True, "anio": None, "pais": None, "institucion": None, "ambito": "exterior"}
    assert calza(ab, ab)[0]
    assert not calza(fbi, ab)[0]
    cocina = {"anio": HOY, "supuesto": True, "pais": None, "pais_libre": True, "institucion": None,
              "ambito": "interior"}
    assert calza({"anio": HOY, "pais": "mexico", "institucion": None, "ambito": "interior"}, cocina)[0]
    assert not calza({"anio": 1890, "pais": "francia", "institucion": None, "ambito": "interior"}, cocina)[0]
    assert cercano(kgb, {**fbi, "institucion": "kgb"}) is True
    assert cercano(fbi, {**fbi, "ambito": "exterior"}) is False
    print("contexto: 26 pruebas ok")


def main() -> None:
    orden = sys.argv[1] if sys.argv[1:] else ""
    if orden == "fichar":
        fichar()
    elif orden == "revisar":
        revisar()
    elif orden == "probar":
        probar()
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
