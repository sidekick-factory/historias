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
    # 11-dic: sitios de las historias de tecnología y de estafas del Báltico, que quedaban fichados con el país equivocado
    # (Silicon Valley salía «china» porque el guion nombraba a China)
    "eeuu ": ["silicon valley", "mountain view", "palo alto", "cupertino", "menlo park", "sunnyvale",
              "redmond", "manhattan", "brooklyn", "pearl harbor", "hawai", "honolulu"],
    "letonia": ["letonia", "leton", "riga"], "lituania": ["lituania", "lituano", "vilnius", "vilna"],
    "estonia": ["estonia", "estonio", "tallin"], "bielorrusia": ["bielorrusia", "minsk"],
}
# palabras que también son palabras comunes en castellano (calidad, la paz, limas, quitó, brujas, romántica, zarpar…):
# como la búsqueda es por comienzo de palabra, darían lugares falsos. Fuera.
_AMBIGUAS = {"cali", "lagos", "la paz", "lima", "rosario", "bali", "zar", "berna", "quito", "florida", "san juan",
             "ginebra", "brujas", "roma", "canton", "escotland yard", "indio", "chile"}
for _pais, _palabras in _MUNDO.items():
    for _w in _palabras:
        if _w.strip() not in _AMBIGUAS:
            LUGARES.setdefault(_w.strip(), _pais.strip())
# 21-dic: lugares que solo cuentan como PALABRA ENTERA (con ella, «Roma» no se confunde con «romántica»). Las historias
# de la Roma antigua quedaban sin lugar y sus decorados no se reutilizaban nunca.
EXACTOS = {"roma": "italia", "romano": "italia", "romana": "italia", "romanos": "italia", "pompeya": "italia",
           "cartago": "tunez", "esparta": "grecia", "babilonia": "irak", "mesopotamia": "irak"}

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
    "oficina_empresa": ["oficina de", "seguridad de facebook", "sede de", "despacho de la empresa", "tecnologica"],
    "taller": ["taller mecanico", "chatarreria", "aserradero", "fabrica"],
    "teatro": ["opera", "teatro", "palco"],
}
# sitios comunes: no son institución, calzan entre sí si la época y el lugar calzan
COMUNES = ("calle", "cocina", "salon", "cuarto", "bano", "casa", "patio", "plaza", "parada", "costa", "colina",
           "campo", "granja", "finca", "rio", "nieve", "ciudad", "pueblo", "mente", "mapa", "arena", "dique",
           "espigon", "techo", "muro", "muralla", "cafeteria", "taberna", "bodega", "campamento", "gradas",
           "ring", "gimnasio", "tiro", "guarida", "torre", "cadena", "hoy", "corte", "filtro", "porteria")


# 21-dic: DECORADOS COMODÍN. Un interior corriente de hoy (cocina, cuarto, oficina sin marca, garaje…) se ve igual en
# cualquier país: lo que cambia son los carteles y los colores, y eso lo arreglan las perillas. Antes una cocina de 2014
# fichada en EE. UU. no servía para una historia de México de 2016, y se construía otra igual.
COMODIN_INTERIORES = ("cocina", "salon", "cuarto", "bano", "casa", "dormitorio", "habitacion", "piso", "departamento",
                      "apartamento", "garaje", "estacionamiento", "pasillo", "ascensor", "sotano", "escritorio",
                      "oficina", "gimnasio", "cafeteria", "comedor", "recepcion", "sala", "estudio")

CIUDADES = {"paris", "chicago", "nueva york", "bayonne", "boston", "berkeley", "washington", "texas", "california",
            "hannover", "hanover", "constantinopla", "tiro", "calcuta", "martinica", "hanoi", "moscu", "londres",
            "cardiff", "madrid", "tokio", "pekin"}


def norm(s) -> str:
    s = unicodedata.normalize("NFD", str(s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def anio_de(texto: str):
    """El año que nombra un texto, o None. «años veinte» = 1920; «a. C.» en negativo; «de hoy» = actual."""
    t = norm(texto)
    m = re.search(r"\b(\d{1,4})\s*(?:a\.\s*c\b\.?|ac\b|antes de cristo)", t)
    if m:
        return -int(m.group(1))
    # 21-dic: «Roma, 354 d. C.» quedaba sin época (solo se leían años de 4 cifras) y el decorado no se reutilizaba nunca
    m = re.search(r"\b(\d{1,4})\s*(?:d\.\s*c\b\.?|dc\b|despues de cristo)", t)
    if m:
        return int(m.group(1))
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


def lugar_de(texto: str, por_posicion: bool = False):
    """(pais, ciudad) que nombra un texto. La ciudad solo si está en la lista."""
    t = norm(texto)
    # 11-dic: con por_posicion manda el lugar que aparece PRIMERO en el texto (para la ficha de un decorado: su descripción
    # va antes que sus carteles; «un banco de Riga» con un cartel en chino quedaba fichado en China). Sin él, como siempre.
    pais = ciudad = None
    mejor = cmejor = None
    for nombre, p in list(LUGARES.items()) + list(EXACTOS.items()):
        m = re.search(r"\b" + re.escape(nombre) + (r"\b" if nombre in EXACTOS else ""), t)
        if m:
            if not por_posicion:
                pais = pais or p
                if nombre in CIUDADES:
                    ciudad = ciudad or nombre
                continue
            if mejor is None or m.start() < mejor:
                mejor, pais = m.start(), p
            if nombre in CIUDADES and (cmejor is None or m.start() < cmejor):
                cmejor, ciudad = m.start(), nombre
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
    # 11-dic: manda la que aparece PRIMERO en el texto (y, en el mismo sitio, la frase más larga: «campus tecnológico»
    # antes que «campus»), no la primera de la lista. Mismo error que el país: «una oficina con una foto del banco»
    # quedaba como banco.
    # Las frases genéricas («oficina de», «tecnológica») solo deciden si no hay ninguna institución concreta: «la oficina
    # del sheriff» es policía, no una oficina de empresa. Un campus tecnológico es una empresa, no una universidad.
    if re.search(r"\bcampus (tecnologico|de la empresa)", t):
        return "oficina_empresa"
    for genericas in (False, True):
        mejor = None
        for etiqueta, palabras in INSTITUCIONES.items():
            if (etiqueta == "oficina_empresa") != genericas:
                continue
            for p in palabras:
                m = re.search(r"\b" + re.escape(p), t)
                if m and (mejor is None or (m.start(), -len(p)) < (mejor[0], -mejor[1])):
                    mejor = (m.start(), len(p), etiqueta)
        if mejor:
            return mejor[2]
    return None


def _planos_de(origen: str) -> str:
    """planos.md del video que creó el plató (en el kit cosechado o en la carpeta del video)."""
    if not origen or origen == "cosecha":
        return ""
    for d in (KITS / origen, VIDEOS / origen):
        f = d / "planos.md"
        if f.is_file():
            try:
                return f.read_text(encoding="utf-8", errors="replace")
            except OSError:
                pass
    return ""


def ficha_en_planos(planos: str, nombre: str) -> str:
    """La ficha de ESTE plató en planos.md («### calle — la avenida de París (1890)» y sus viñetas), o ''."""
    i = planos.find("## Los platós")
    if i < 0:
        return ""
    sec = planos[i:]
    k = sec.find("\n## ", 5)
    sec = sec[:k] if k > 0 else sec
    for b in re.split(r"\n(?=### )", sec):
        m = re.match(r"### `?([A-Za-z0-9_-]+)`?\s*[—–-]\s*(.*)", b.strip())
        if m and m.group(1).lower() == nombre.lower():
            return b.strip()
    return ""


def titulos_en_planos(planos: str) -> list:
    """Los títulos de todos los platós de planos.md (la línea «### …»)."""
    i = planos.find("## Los platós")
    return re.findall(r"^### .*$", planos[i:], flags=re.M) if i >= 0 else []


def lugar_dominante(texto: str, minimo: int = 2):
    """(pais, ciudad) solo si UN país domina el texto: nombrado al menos `minimo` veces y el doble que el segundo.
    11-dic: el guion de una estafa de Silicon Valley nombra China una vez y quedaba fichado en China. Ante la duda, nada:
    un decorado sin país no se reutiliza por error, y uno mal fichado no se reutiliza NUNCA donde corresponde."""
    from collections import Counter
    t = norm(texto)
    cuenta, ciudades = Counter(), {}
    for nombre, pa in list(LUGARES.items()) + list(EXACTOS.items()):
        n = len(re.findall(r"\b" + re.escape(nombre) + (r"\b" if nombre in EXACTOS else ""), t))
        if n:
            cuenta[pa] += n
            if nombre in CIUDADES:
                ciudades.setdefault(pa, nombre)
    if not cuenta:
        return None, None
    top = cuenta.most_common(2)
    p1, n1 = top[0]
    n2 = top[1][1] if len(top) > 1 else 0
    if n2 and (n1 < minimo or n1 < 1.3 * n2):    # si nombra un solo país, vale; si nombra varios, uno tiene que dominar
        return None, None
    return p1, ciudades.get(p1)


def anio_dominante(texto: str, minimo: int = 2):
    """El año (por décadas) que domina un texto largo, con la misma prudencia que lugar_dominante."""
    from collections import Counter
    t = norm(texto)
    ac = anio_de(t)
    if ac is not None and ac < 0:                  # antes de Cristo: no hay confusión posible con medidas o planos
        return ac
    # años creíbles (1500 a hoy): «1080» de una resolución o «1042» de un número de plano no son años
    anios = [int(a) for a in re.findall(r"\b(1[5-9][0-9]{2}|20[0-4][0-9])\b", t) if int(a) <= HOY]
    if not anios:
        m = re.search(r"\b(?:de los |los |anos |años )(" + "|".join(DECADAS) + r")\b", t)
        return DECADAS[m.group(1)] if m else None
    dec = Counter(a // 10 for a in anios).most_common(2)
    d1, n1 = dec[0]
    n2 = dec[1][1] if len(dec) > 1 else 0
    if n2 and (n1 < minimo or n1 < 2 * n2):        # una sola década nombrada vale; si hay varias, una tiene que dominar
        return None
    return min(a for a in anios if a // 10 == d1)


def extraer(pid: str, x: dict) -> dict:
    """Las capas duras de un plató del catálogo. 11-dic: de lo más seguro a lo menos, y sin adivinar:
      1. su nombre y su descripción (manda el lugar que aparece primero);
      2. su ficha en planos.md del video que lo creó («### calle — la avenida de París (1890)»);
      3. lo que dicen los títulos de TODOS los platós de ese video (el lugar y el año de la historia), si uno domina;
      4. sus carteles (un cartel puede estar en otro idioma: por eso van casi al final);
      5. el guion, solo si un país o una época dominan claramente.
    Lo que no se sabe queda sin poner («falta»), nunca adivinado."""
    desc = str(x.get("desc") or "")
    nombre = str(x.get("nombre") or pid.split("-")[0])
    carteles = " ".join(str(v) for v in (x.get("carteles") or {}).values())
    propio = f"{nombre} {desc}"
    abstracto = abstracto_de(f"{propio} {carteles}", pid)
    anio = anio_de(propio)
    pais, ciudad = lugar_de(propio, por_posicion=True)
    inst = institucion_de(desc, pid)
    fuente = "catalogo"
    if not abstracto and (anio is None or pais is None):
        origen = x.get("origen") or x.get("creado_en") or ""
        planos = _planos_de(origen)
        pasos = []
        ficha = ficha_en_planos(planos, nombre) if planos else ""
        if ficha:
            tit = ficha.splitlines()[0]
            pasos.append(("ficha", lambda: anio_de(tit) if anio_de(tit) is not None else anio_dominante(ficha, 1),
                          lambda: lugar_de(tit, por_posicion=True) if lugar_de(tit)[0] else lugar_de(ficha, por_posicion=True)))
        tits = "\n".join(titulos_en_planos(planos)) if planos else ""
        if tits:
            pasos.append(("historia", lambda: anio_dominante(tits, 1), lambda: lugar_dominante(tits, 1)))
        if carteles:
            pasos.append(("carteles", lambda: anio_de(carteles), lambda: lugar_de(carteles, por_posicion=True)))
        guion = guion_de(origen)
        if guion:
            pasos.append(("guion", lambda: anio_dominante(guion), lambda: lugar_dominante(guion)))
        for etiqueta, f_anio, f_lugar in pasos:
            usado = False
            if anio is None:
                a = f_anio()
                if a is not None:
                    anio, usado = a, True
            if pais is None:
                pa, ci = f_lugar()
                if pa:
                    pais, ciudad, usado = pa, ciudad or ci, True
            if usado:
                fuente = etiqueta if fuente == "catalogo" else fuente
            if anio is not None and pais is not None:
                break
    comun = inst is None and nombre.split("_")[0] in COMUNES
    supuesto = pais_libre = comodin = False
    if not abstracto and comun:
        if anio is None:                 # un sitio común sin ninguna pista de época es el de hoy (queda marcado)
            anio, supuesto = HOY, True
        if pais is None:                 # una cocina sin pista de país sirve en cualquier país (los carteles se giran)
            pais_libre = True
    # comodín: interior corriente de hoy, sin institución, con la época SABIDA (no supuesta). El país queda anotado,
    # pero no limita: sirve en cualquier país de la misma época.
    if (not abstracto and inst is None and x.get("interior") and anio is not None and not supuesto
            and anio >= HOY - TOLERANCIA_HOY and nombre.split("_")[0] in COMODIN_INTERIORES):
        pais_libre = comodin = True
    falta = [] if abstracto else [k for k, v in (("epoca", anio), ("lugar", pais if not pais_libre else "libre"))
                                  if v is None]
    return {"anio": anio, "supuesto": supuesto, "pais": pais, "pais_libre": pais_libre, "ciudad": ciudad,
            "institucion": inst, "abstracto": abstracto, "comodin": comodin,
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
    # 11-dic: lugares que faltaban y el lugar de la descripción manda sobre el de los carteles
    assert lugar_de("Oficina de una tecnológica (Mountain View, 2014)")[0] == "eeuu"
    assert lugar_de("Campus de Silicon Valley, 2014")[0] == "eeuu"
    assert lugar_de("Piso del estafador (Vilnius, 2013)")[0] == "lituania"
    assert lugar_de("Sala de un banco de Riga (2014) · 中国银行 china", por_posicion=True)[0] == "letonia"
    x = extraer("banco-x", {"nombre": "banco", "desc": "Sala de un banco de Riga (2014)", "interior": True,
                            "carteles": {"letrero": "BANK OF CHINA"}})
    assert x["pais"] == "letonia" and x["anio"] == 2014, x
    assert lugar_de("Paris y Londres")[0] == "francia"          # sin por_posicion, como siempre (el guion no cambia)
    # 11-dic: nunca adivinar. Un país solo si se nombra uno, o si uno domina; un año solo si es creíble
    assert lugar_dominante("una estafa en California; el dinero acabó en China") == (None, None)
    assert lugar_dominante("Berkeley, California: el FBI, la NASA y un espía de la KGB en California")[0] == "eeuu"
    assert anio_dominante("pantalla de 1080 px, plano 1042") is None
    assert anio_dominante("en 1986 el astrónomo…") == 1986
    assert anio_dominante("la ciudad de Tiro en el 332 a. C.") == -332
    assert anio_dominante("en 1890 en París; en 1902 la estafa cayó; en 1985 se recordó") is None
    planos = "## Los platós\n\n### calle — la avenida de París (1890)\n- Exterior.\n\n### salon — el salón (París, 1890)\n"
    assert ficha_en_planos(planos, "calle").startswith("### calle") and ficha_en_planos(planos, "cocina") == ""
    assert institucion_de("la oficina del sheriff (Texas)") == "policia"
    assert institucion_de("Campus tecnológico de Silicon Valley, 2014", "campus-x") == "oficina_empresa"
    assert institucion_de("una oficina de abogados junto al juzgado") == "juzgado"   # lo concreto gana a «oficina de»
    # 21-dic: años de antes y después de Cristo, Roma como palabra entera y los decorados comodín
    assert anio_de("Foro Romano, Roma, 354 d. C.") == 354 and anio_de("en el 44 a. C.") == -44
    assert lugar_de("Foro Romano, Roma, 354 d. C.", por_posicion=True)[0] == "italia"
    assert lugar_de("una canción romántica")[0] is None
    x = extraer("circo-x", {"nombre": "circo", "desc": "Circo Máximo, Roma, 354 d. C.: pista de carreras", "interior": False})
    assert x["anio"] == 354 and x["pais"] == "italia" and not x["falta"], x
    co = extraer("cocina-x", {"nombre": "cocina", "desc": "cocina de un piso de Chicago (2014)", "interior": True})
    assert co["comodin"] and co["pais_libre"] and co["pais"] == "eeuu", co
    assert calza({"anio": 2016, "pais": "mexico", "institucion": None, "ambito": "interior"}, co)[0]
    assert not calza({"anio": 1950, "pais": "mexico", "institucion": None, "ambito": "interior"}, co)[0]
    vieja = extraer("cocina-y", {"nombre": "cocina", "desc": "cocina de una granja de Texas (1930)", "interior": True})
    assert not vieja["comodin"] and vieja["pais"] == "eeuu" and not vieja["pais_libre"], vieja
    calle = extraer("calle-z", {"nombre": "calle", "desc": "una calle de Chicago (2014)", "interior": False})
    assert not calle["comodin"] and not calle["pais_libre"], calle         # una calle lleva la ciudad encima: no es comodín
    fbi2 = extraer("oficina-f", {"nombre": "oficina", "desc": "despacho del FBI (2010)", "interior": True})
    assert not fbi2["comodin"], fbi2                                        # una institución nunca es comodín
    print("contexto: 52 pruebas ok")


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
