"""Registro ÚNICO de historias, para no repetir (7-dic-2026; 8-dic: se anota al PRODUCIR, no solo al publicar).

Cada historia guarda una «huella» (claves en español e inglés: personas, lugares, años, objetos, frases propias de la
historia) y la lista de sus videos. Comparar es código puro, sin IA: un texto es de una historia ya hecha si contiene 2 o
más de sus claves. Los títulos cambian de un video a otro; por eso se compara el guion entero, no el título.

«otro_angulo»: videos que repiten una historia en un idioma que ya tenía. No se borran nunca: se publican al final de la fila.

    python canal/temas.py lista                         # una línea por historia (para la regla del agente)
    python canal/temas.py revisar <carpeta> <idioma>    # ¿la historia de esta carpeta ya existe en ese idioma? (sale 3)
    python canal/temas.py revisar-texto <texto> [idioma]  # lo mismo con un texto suelto (idea, guion): sale 3 si existe
    python canal/temas.py revisar-video <origen> <idioma>  # ¿la historia del video <origen> ya existe en <idioma>? (sale 3)
    python canal/temas.py registrar <carpeta> <idioma> <nombre> [origen]   # la anota (o suma el idioma / el video)
    python canal/temas.py otro-angulo <nombre>          # ¿este video es un «otro ángulo»? (sale 3 si sí)
    python canal/temas.py probar [carpeta-con-guiones]  # pruebas; con carpeta, contra todos los videos reales
"""
import json
import os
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
asunto caso titulo titulos""".split())


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9$ ]+", " ", s)).strip()


def idioma2(idioma):
    return (idioma or "")[:2].lower()


def idioma_de_nombre(nombre):
    return "en" if "-en-" in (nombre or "") else "es"


def leer():
    try:
        return json.loads(TEMAS.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"historias": []}


def guardar(d):
    TEMAS.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def coincide(texto, historia):
    t = " " + norm(texto) + " "
    # solo palabras enteras (antes «principe» coincidía dentro de «principal»)
    return sum(1 for c in set(norm(x) for x in historia.get("claves", [])) if c and (" " + c + " ") in t)


def buscar(texto, temas=None):
    """La historia ya hecha que más se parece (si llega al mínimo de claves), o None."""
    mejor, n = None, 0
    for h in (temas or leer()).get("historias", []):
        k = coincide(texto, h)
        if k >= MINIMO and k > n:
            mejor, n = h, k
    return mejor


def historia_de_video(nombre, temas=None):
    for h in (temas or leer()).get("historias", []):
        if nombre in h.get("videos", []):
            return h
    return None


def es_otro_angulo(nombre, temas=None):
    return any(nombre in h.get("otro_angulo", []) for h in (temas or leer()).get("historias", []))


def texto_de(carpeta):
    """Lo que identifica la historia de un video: huella del agente, título, investigación y guion. Solo archivos del video."""
    v = Path(carpeta)
    partes = []
    hu = v / "huella.json"
    if hu.exists():
        try:
            j = json.loads(hu.read_text(encoding="utf-8"))
            partes.append(" ".join([j.get("titulo", "")] + list(j.get("claves", []))))
        except ValueError:
            pass
    for f in ("ESTADO.md", "investigacion.md", "guion.txt", "mensaje-cierre.txt", "titulos.txt"):
        p = v / f
        if p.exists():
            partes.append(p.read_text(encoding="utf-8", errors="replace")[:4000])
    return "\n".join(partes)


def claves_de(carpeta, texto):
    """Huella de una historia nueva: la que escribió el agente (huella.json, en los dos idiomas) o, si falta, nombres
    propios y años de los títulos (sin IA)."""
    hu = Path(carpeta) / "huella.json"
    if hu.exists():
        try:
            c = [norm(x) for x in json.loads(hu.read_text(encoding="utf-8")).get("claves", []) if norm(x)]
            if len(c) >= MINIMO:
                return list(dict.fromkeys(c))[:16]
        except ValueError:
            pass
    return claves_auto(texto)


def claves_auto(texto):
    cab = "\n".join(ln for ln in texto.splitlines() if ln.startswith("#"))[:600]
    nombres = re.findall(r"\b([A-ZÁÉÍÓÚÑ][^\W\d_]{3,})", cab + "\n" + texto[:1500])
    anios = re.findall(r"\b(1[0-9]{3}|20[0-2][0-9])\b", cab + "\n" + texto[:1500])
    out = []
    for x in nombres + anios:
        x = norm(x)
        if x and x not in VACIAS and x not in out:
            out.append(x)
    return out[:10]


def lista():
    d = leer()
    if not d["historias"]:
        return ""
    lineas = ["", "## Historias YA HECHAS (no elegir ninguna de estas, ni otra versión, ángulo o título de la misma)", ""]
    for h in d["historias"]:
        lineas.append(f"- {h.get('titulo') or h['id']} (claves: {', '.join(h.get('claves', [])[:6])})")
    lineas += ["", "Antes de escribir el guion: escribe `V/huella.json` con {\"titulo\": ..., \"claves\": [8-12 claves en español E",
               "inglés: personas, lugares, año, objeto y frases propias de ESTA historia]} y ejecuta",
               "`python3 ../canal/temas.py revisar V <idioma>`. Si sale «REPETIDA», elige otra historia: no gastes más en esa.", ""]
    return "\n".join(lineas) + "\n"


def registrar(carpeta, idioma, nombre, origen=""):
    """Anota el video en su historia. Con <origen> (traducción), va a la historia del original. Si la historia ya tenía
    ese idioma, el video queda como «otro ángulo» (no se borra: se publica al final)."""
    d = leer()
    ia = idioma2(idioma) or idioma_de_nombre(nombre)
    texto = texto_de(carpeta) if carpeta else ""
    h = historia_de_video(nombre, d) or (historia_de_video(origen, d) if origen else None) or (buscar(texto, d) if texto else None)
    if h:
        if nombre not in h.setdefault("videos", []):
            # 11-dic: un rehacer pedido a mano (REHACER=1) NO es «otro ángulo»: va arriba en Studio como cualquier video nuevo
            if ia in h.setdefault("idiomas", []) and not os.environ.get("REHACER"):
                h.setdefault("otro_angulo", []).append(nombre)
                print(f"OJO: «{h.get('titulo') or h['id']}» ya existía en {ia}: queda como otro ángulo (al final de la fila)")
            h["videos"].append(nombre)
        if ia not in h["idiomas"]:
            h["idiomas"].append(ia)
    else:
        titulo = ""
        hu = Path(carpeta or ".") / "huella.json"
        if hu.exists():
            try:
                titulo = json.loads(hu.read_text(encoding="utf-8")).get("titulo", "")
            except ValueError:
                pass
        for ln in texto.splitlines():
            if not titulo and ln.startswith("# "):
                titulo = ln[2:].split("·")[-1].strip()
        claves = claves_de(carpeta or ".", texto)
        if len(claves) < MINIMO:
            print("no pude sacar una huella clara: se anota solo el video (no frena nada)")
            claves = []
        d["historias"].append({"id": re.sub(r"[^a-z0-9]+", "-", norm(titulo or nombre))[:40].strip("-") or nombre,
                               "titulo": titulo, "claves": claves, "idiomas": [ia], "videos": [nombre], "otro_angulo": []})
    guardar(d)
    print("anotada en temas.json")


def ya_existe(h, idioma):
    return bool(h) and idioma2(idioma) in h.get("idiomas", [])


def probar_reales(carpeta, d):
    """Contra los videos reales (los .txt de la galería): cada video tiene que caer en SU historia, y en ninguna otra."""
    fallos = 0
    for f in sorted(Path(carpeta).glob("*.txt")):
        nombre = f.stem
        esperada = historia_de_video(nombre, d)
        if esperada is None:
            continue
        txt = f.read_text(encoding="utf-8", errors="replace")
        txt = txt.split("\n---", 1)[-1]            # solo el guion (sin créditos de sonido)
        h = buscar(txt, d)
        otras = [x["id"] for x in d["historias"] if x is not esperada and coincide(txt, x) >= MINIMO]
        if not h or h["id"] != esperada["id"] or otras:
            fallos += 1
            print(f"FALLA {nombre}: esperaba {esperada['id']}, dio {h and h['id']}, también {otras}")
    assert fallos == 0, f"{fallos} videos reales mal reconocidos"
    print("temas: todos los videos reales caen en su historia, sin falsos repetidos")


def probar(carpeta=None):
    d = {"historias": [{"id": "eiffel", "claves": ["eiffel", "lustig", "chatarrero", "scrap dealer"], "idiomas": ["es"], "videos": ["a-es-x"]},
                       {"id": "humbert", "claves": ["humbert", "caja fuerte", "cien millones", "crawford"], "idiomas": ["es"], "videos": ["b-es-x"]}]}
    assert buscar("Victor Lustig vendió la Torre Eiffel a un chatarrero", d)["id"] == "eiffel"
    assert buscar("Lustig y la caja mágica del sheriff", d) is None, "una sola clave no alcanza"
    assert buscar("Thérèse Humbert y su caja fuerte de cien millones", d)["id"] == "humbert"
    assert buscar("He sold the Eiffel Tower to a scrap dealer", d)["id"] == "eiffel"
    assert buscar("Una historia nueva sobre el hielo del Caribe", d) is None
    assert coincide("seventy-five cents", {"claves": ["seventy five cents"]}) == 1, "guiones = espacios"
    assert historia_de_video("b-es-x", d)["id"] == "humbert" and ya_existe(d["historias"][1], "es-MX") and not ya_existe(d["historias"][1], "en")
    assert "humbert" in claves_auto("# ESTADO · la caja fuerte (asunto Humbert)\nThérèse Humbert, París 1881-1902")
    n = 8
    real = leer()
    for h in real["historias"]:
        assert len(set(h.get("videos", []))) == len(h.get("videos", [])), h["id"]
        for v in h.get("otro_angulo", []):
            assert v in h["videos"], f"otro ángulo sin video: {v}"
    ids = [v for h in real["historias"] for v in h.get("videos", [])]
    assert len(ids) == len(set(ids)), "un video está en dos historias"
    n += 1
    # ideas tal como las proponen la IA o Studio (sin guion todavía)
    for t, e in (("Tino De Angelis salad oil scandal 1963", "aceite-ensalada-de-angelis"),
                 ("El escándalo del aceite de ensalada de Tino De Angelis en Nueva Jersey", "aceite-ensalada-de-angelis"),
                 ("Clifford Stoll and the KGB hacker", "kgb-75-centavos"),
                 ("Captain Crunch whistle John Draper 2600 Hz phone phreak", "silbato-cereal-captain-crunch"),
                 ("Mehmed II hauled ships overland at Constantinople 1453", "barcos-colina-constantinopla"),
                 ("Charles Ponzi and international reply coupons", None), ("Frank Abagnale posed as a Pan Am pilot", None),
                 ("Operation Mincemeat: a dead man fooled Hitler", None), ("La Gran Guerra del Emú en Australia, 1932", None)):
        h = buscar(t, real)
        assert (h and h["id"]) == e or (e is None and h is None), f"idea mal reconocida: {t} -> {h and h['id']}"
    n += 1
    if carpeta:
        probar_reales(carpeta, real)
        n += 1
    print(f"temas: {n} pruebas ok")


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[:1] == ["lista"]:
        print(lista())
    elif a[:1] == ["revisar"] and len(a) >= 3:
        h = buscar(texto_de(a[1]))
        if ya_existe(h, a[2]):
            print(f"REPETIDA: ya existe «{h.get('titulo') or h['id']}» en {a[2]}")
            sys.exit(3)
        print("historia nueva" if not h else f"misma historia que «{h['id']}», pero en otro idioma")
    elif a[:1] == ["revisar-texto"] and len(a) >= 2:
        h = buscar(a[1])
        if h and (len(a) < 3 or ya_existe(h, a[2])):
            print(f"REPETIDA: «{h.get('titulo') or h['id']}»")
            sys.exit(3)
        print("historia nueva")
    elif a[:1] == ["revisar-video"] and len(a) >= 3:
        h = historia_de_video(a[1])
        if ya_existe(h, a[2]):
            print(f"«{h.get('titulo') or h['id']}» ya existe en {a[2]}: no se traduce")
            sys.exit(3)
        print("no existe en ese idioma" if h else "video sin historia anotada: se deja seguir")
    elif a[:1] == ["registrar"] and len(a) >= 4:
        registrar(a[1], a[2], a[3], a[4] if len(a) > 4 else "")
    elif a[:1] == ["otro-angulo"] and len(a) >= 2:
        if es_otro_angulo(a[1]):
            print("otro ángulo: va al final de la fila")
            sys.exit(3)
        print("no")
    elif a[:1] == ["probar"]:
        probar(a[1] if len(a) > 1 else None)
    else:
        print(__doc__)
