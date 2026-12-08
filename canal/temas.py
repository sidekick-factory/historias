"""Registro de historias hechas, para no repetir (7-dic-2026).

Cada historia guarda una «huella» corta (5-8 claves: persona, lugar, año, objeto, truco) en canal/temas.json.
Comparar es código puro, sin IA y sin leer guiones viejos: una historia nueva es «repetida» si contiene 2 o más
claves de una huella. Aunque haya mil historias, el archivo pesa pocos KB.

    python canal/temas.py lista                       # una línea por historia (para la regla del agente)
    python canal/temas.py revisar <carpeta> <idioma>  # ¿la historia de esta carpeta ya existe? (sale 3 si es repetida)
    python canal/temas.py registrar <carpeta> <idioma> <nombre>   # la anota (o suma el idioma) en temas.json
    python canal/temas.py traducida <texto> <idioma>  # ¿ya existe en ese idioma? (sale 3 si ya existe)
    python canal/temas.py probar
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
TEMAS = AQUI / "temas.json"
MINIMO = 2   # claves que tienen que coincidir para decir «es la misma historia»

VACIAS = set("""el la los las un una unos unas de del al y o que en por para con sin su sus se lo le les es fue era
ser como mas pero si no ya muy the a an of and or to in on for with his her their was is it that this by from at
he she they him them ella el hasta cuando donde porque entonces estado investigacion historia puerta
asunto caso""".split())


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9$ ]+", " ", s).replace("  ", " ")


def leer():
    try:
        return json.loads(TEMAS.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"historias": []}


def guardar(d):
    TEMAS.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def coincide(texto, historia):
    t = " " + norm(texto) + " "
    # 8-dic: solo palabras enteras (antes «principe» coincidía dentro de «principal» y Humbert pasó por «correos tontos»)
    return sum(1 for c in historia.get("claves", []) if (" " + norm(c).strip() + " ") in t)


def buscar(texto, temas=None):
    """La historia ya hecha que más se parece (si llega al mínimo de claves), o None."""
    mejor, n = None, 0
    for h in (temas or leer()).get("historias", []):
        k = coincide(texto, h)
        if k >= MINIMO and k > n:
            mejor, n = h, k
    return mejor


def texto_de(carpeta):
    """Lo que identifica la historia de un video: título de ESTADO/investigación + guion. Solo archivos del video."""
    v = Path(carpeta)
    partes = []
    for f in ("ESTADO.md", "investigacion.md", "guion.txt", "mensaje-cierre.txt"):
        p = v / f
        if p.exists():
            partes.append(p.read_text(encoding="utf-8", errors="replace")[:3000])
    return "\n".join(partes)


def claves_auto(texto):
    """Huella automática: nombres propios y años del título y las primeras líneas (sin IA)."""
    cab = "\n".join(ln for ln in texto.splitlines() if ln.startswith("#"))[:600]   # solo los títulos
    nombres = re.findall(r"\b([A-ZÁÉÍÓÚÑ][^\W\d_]{3,})", cab)
    anios = re.findall(r"\b(1[0-9]{3}|20[0-2][0-9])\b", cab)
    out = []
    for x in nombres + anios:
        x = norm(x).strip()
        if x and x not in VACIAS and x not in out:
            out.append(x)
    return out[:8]


def lista():
    d = leer()
    if not d["historias"]:
        return ""
    lineas = ["", "## Historias YA HECHAS (no elegir ninguna de estas, ni otra versión de la misma)", ""]
    for h in d["historias"]:
        lineas.append(f"- {h.get('titulo') or h['id']} ({', '.join(h.get('claves', [])[:5])})")
    return "\n".join(lineas) + "\n"


def registrar(carpeta, idioma, nombre):
    d = leer()
    texto = texto_de(carpeta)
    h = buscar(texto, d)
    ia = (idioma or "")[:2].lower()
    if h:
        if ia and ia not in h.setdefault("idiomas", []):
            h["idiomas"].append(ia)
        if nombre and nombre not in h.setdefault("videos", []):
            h["videos"].append(nombre)
    else:
        titulo = ""
        for ln in texto.splitlines():
            if ln.startswith("# "):
                titulo = ln[2:].split("·")[-1].strip()
                break
        claves = claves_auto(texto)
        if len(claves) < MINIMO:
            print("no pude sacar una huella clara: no se anota (no frena nada)")
            return
        d["historias"].append({"id": re.sub(r"[^a-z0-9]+", "-", norm(titulo or nombre))[:40].strip("-") or nombre,
                               "titulo": titulo, "claves": claves, "idiomas": [ia] if ia else [], "videos": [nombre]})
    guardar(d)
    print("anotada en temas.json")


def probar():
    d = {"historias": [{"id": "eiffel", "claves": ["eiffel", "lustig", "chatarra", "scrap"], "idiomas": ["es"]},
                       {"id": "humbert", "claves": ["humbert", "caja fuerte", "cien millones", "crawford"], "idiomas": ["es"]}]}
    assert buscar("Victor Lustig vendió la Torre Eiffel como chatarra", d)["id"] == "eiffel"
    assert buscar("Lustig y la caja mágica del sheriff", d) is None, "una sola clave no alcanza"
    assert buscar("Thérèse Humbert y su caja fuerte de cien millones", d)["id"] == "humbert"
    assert buscar("He sold the Eiffel Tower for scrap", d)["id"] == "eiffel"
    assert buscar("Una historia nueva sobre el hielo del Caribe", d) is None
    assert buscar("el principal banquero de Paris, lo dijo en un correo", {"historias": [{"id": "c", "claves": ["principe", "prince", "correo", "email"]}]}) is None
    assert "humbert" in claves_auto("# ESTADO · la caja fuerte (asunto Humbert)\nThérèse Humbert, París 1881-1902")
    print("temas: 7 pruebas ok")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["lista"]:
        print(lista())
    elif a[:1] == ["revisar"] and len(a) >= 3:
        h = buscar(texto_de(a[1]))
        if h and a[2][:2].lower() in h.get("idiomas", []):
            print(f"REPETIDA: ya existe «{h.get('titulo') or h['id']}» en {a[2]}")
            sys.exit(3)
        print("historia nueva" if not h else f"misma historia que «{h['id']}», pero en otro idioma")
    elif a[:1] == ["registrar"] and len(a) >= 4:
        registrar(a[1], a[2], a[3])
    elif a[:1] == ["traducida"] and len(a) >= 3:
        h = buscar(a[1])
        if h and a[2][:2].lower() in h.get("idiomas", []):
            print(f"ya existe en {a[2]}: «{h.get('titulo') or h['id']}»")
            sys.exit(3)
        print("no existe en ese idioma")
    elif a[:1] == ["probar"]:
        probar()
    else:
        print(__doc__)
