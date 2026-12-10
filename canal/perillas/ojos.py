"""Los ojos del constructor de platós (10-dic-2026).

El motor de la primera fábrica fotografiaba el decorado, lo miraba y lo corregía antes de darlo por bueno. El motor de
perillas solo comprobaba que el archivo CARGARA: por eso entraron al catálogo cosas como un barco con forma de caja (un
barco cuadrado carga perfecto). Aquí vuelve esa revisión: banco de fotos, hoja de contactos, veredicto.

Dos reglas que pidió el dueño y que están puestas a propósito:
  - el techo de vueltas NO es un número fijo: depende del caso (un plató nuevo nace de cero y merece más que una
    variante que solo se retoca), y además es un techo, no un objetivo: si la primera foto ya está bien, se para;
  - lo aprendido no se pierde: REGLAS.md es la memoria de los fallos que ya se cometieron una vez.
"""
from pathlib import Path
import json
import shutil

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
CAT = RAIZ / "biblioteca" / "perillas"
MOTOR = RAIZ / "base" / "motor"

TECHO_NUEVO = 4        # un plató de cero: se paga una vez y queda para siempre
TECHO_VARIANTE = 2     # una variante parte de algo que ya funcionaba: solo hay que retocarla
TOPE_MEJORAS = 3       # un plató se mejora 3 veces como mucho: retocado sin fin deja de ser el sitio que decía ser


def _seccion(txt: str, desde: str, hasta: str) -> str:
    i = txt.find(desde)
    if i < 0:
        return ""
    j = txt.find(hasta, i + len(desde))
    return txt[i:j if j > 0 else len(txt)] + "\n"


def reglas() -> str:
    f = CAT / "REGLAS.md"
    return f.read_text(encoding="utf-8").strip() if f.is_file() else "(todavía no hay reglas escritas)"


def mas_manual() -> str:
    """Los capítulos que el constructor NO estaba recibiendo. El más importante es «Trampas»: la memoria del motor."""
    api = MOTOR / "API.md"
    t = api.read_text(encoding="utf-8") if api.is_file() else ""
    return (_seccion(t, "### El banco de pruebas de un plató", "## 4.")
            + _seccion(t, "## 9. Multitudes", "## 10.")
            + _seccion(t, "## 11. Imagen", "## 12.")
            + _seccion(t, "## 13. Trampas", "## 14."))


def preparar(taller: Path) -> None:
    """El taller necesita el banco de fotos y las tipografías; sin esto, `node banco.mjs` no puede sacar la foto."""
    try:
        if not (taller / "motor" / "fuentes").is_dir():
            shutil.copytree(MOTOR / "fuentes", taller / "motor" / "fuentes")
        for f in ("banco.mjs", "version-hyperframes.txt"):
            if not (taller / f).is_file():
                shutil.copyfile(MOTOR / "plantilla" / f, taller / f)
    except OSError as e:
        print(f"ojos: no pude preparar el banco ({e}); el plató se hará sin mirar")


def mirar(taller: Path, alias: str, sitio: str, variante: bool) -> str:
    """Prepara el taller y devuelve el trozo de orden que le pone ojos al constructor."""
    preparar(taller)
    techo = TECHO_VARIANTE if variante else TECHO_NUEVO
    return f"""
Y AHORA MÍRALO, que es lo que decide de verdad si sirve:
  node banco.mjs platos/{alias}.js --sin-gpu
Deja tres fotos y una hoja de contactos en fotos-banco/{alias}/contact-sheet.jpg. ÁBRELA con Read y júzgala como
espectador, no como programador:
  - ¿se reconoce a la primera que esto es {sitio}?
  - ¿cada cosa tiene la forma y el tamaño que le toca? (un barco tiene que parecer un barco, no una caja; el agua
    tiene que parecer agua, no un plano azul con islas sueltas)
  - ¿hay huecos vacíos, cosas flotando, cosas atravesadas o fuera de escala junto a los figurantes?
  - ¿se entiende en un móvil vertical, de un vistazo?
Si ya está bien, PARA aunque sea la primera vuelta: no lo toques más. Si no, arregla lo que viste y vuelve a mirar.
Techo: {techo} vueltas de fotos. Es un techo, no un objetivo.
Termina SIEMPRE con una línea sola: VEREDICTO: bueno — o VEREDICTO: flojo — y qué quedó mal si quedó algo.

REGLAS APRENDIDAS (fallos que ya se cometieron una vez; no los repitas):
{reglas()}

MÁS MANUAL DEL MOTOR (el banco de pruebas, las multitudes, la imagen y las trampas):
{mas_manual()}"""


# --- La biblioteca se arregla sola, al usarse -------------------------------------------------------------------
# Idea del dueño: no repasar los 114 decorados de golpe, sino que cada video repase el que va a reutilizar. Lo que
# más se usa es lo que más se mejora, que es donde más rinde. Con dos frenos: 3 mejoras por plató y después se
# congela, y la versión vieja no se borra nunca (si la mejora sale peor, ahí está la de antes).


def _cat() -> dict:
    try:
        return json.loads((CAT / "catalogo.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"platos": {}}


def _guardar_cat(c: dict) -> None:
    (CAT / "catalogo.json").write_text(json.dumps(c, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def _orden_repaso(alias: str, entrada: dict) -> str:
    desc = (entrada.get("desc") or "").strip()[:220] or alias
    return f"""Este decorado YA ESTÁ en la biblioteca y este video lo va a reutilizar tal cual. Antes de usarlo, míralo:
si está bien se queda como está (que es lo normal), y si está flojo lo arreglas y la biblioteca queda mejor para todos
los videos que vengan.

QUÉ DICE SER ESTE SITIO: {desc}

1) Fotografíalo:  node banco.mjs platos/{alias}.js --sin-gpu
2) Abre con Read la hoja fotos-banco/{alias}/contact-sheet.jpg y júzgala como espectador, no como programador:
   - ¿se reconoce a la primera que es ese sitio?
   - ¿cada cosa tiene la forma y el tamaño que le toca, al lado de los figurantes?
   - ¿hay huecos vacíos, cosas flotando o atravesadas?
3) Si está bien: NO TOQUES NADA. Escribe el veredicto y termina. Es el caso normal y es el que queremos.
4) Si está flojo: arregla SOLO lo que viste mal, sin rehacerlo. Y respeta esto, que es innegociable:
   - NO cambies los nombres de las marcas ni los id de los carteles: otros videos ya dependen de ellos.
   - NO cambies de qué sitio es, ni su época, ni su país. Esto es un retoque, no un decorado nuevo.
   - Máximo {TECHO_VARIANTE} vueltas de fotos. Si a la segunda no lo dejas mejor que como estaba, déjalo como estaba.
Termina SIEMPRE con una línea sola: VEREDICTO: bueno — o VEREDICTO: flojo — y qué tocaste.

REGLAS APRENDIDAS (fallos que ya se cometieron una vez; no los repitas):
{reglas()}

MÁS MANUAL DEL MOTOR:
{mas_manual()}"""


def repasar(p: dict, alias: str, llamar, video, escena_de_prueba) -> bool:
    """El plató que este video reutiliza: se mira y, si hace falta, se mejora. Devuelve True si se repasó."""
    pid = p.get("de")
    if not pid:
        return False
    entrada = (_cat().get("platos") or {}).get(pid)
    if not entrada:
        return False
    if entrada.get("probado"):
        return False                                  # ya se miró una vez y estaba bien: no se vuelve a pagar
    if int(entrada.get("mejoras") or 0) >= TOPE_MEJORAS:
        return False                                  # congelado: retocarlo más lo convertiría en otra cosa
    origen = CAT / pid
    if not (origen / "plato.js").is_file():
        return False
    try:
        taller = escena_de_prueba()
        (taller / "platos").mkdir(parents=True, exist_ok=True)
        (taller / "piezas").mkdir(parents=True, exist_ok=True)
        shutil.copyfile(origen / "plato.js", taller / "platos" / f"{alias}.js")
        for pz in sorted((origen / "piezas").glob("*.js")):
            shutil.copyfile(pz, taller / "piezas" / pz.name)
        antes = (taller / "platos" / f"{alias}.js").read_text(encoding="utf-8")
        preparar(taller)
        texto = llamar(video, "plato_repaso", _orden_repaso(alias, entrada),
                       herramientas=["Read", "Write", "Edit", "Bash(node:*)"], cwd=taller, timeout=1800)
        ahora = (taller / "platos" / f"{alias}.js").read_text(encoding="utf-8")
    except Exception as e:                            # noqa: BLE001  (un repaso que falla no puede frenar el video)
        print(f"ojos: no pude repasar «{pid}» ({e}); se usa como estaba")
        return False
    cat = _cat()
    e2 = cat.setdefault("platos", {}).setdefault(pid, entrada)
    if ahora == antes:
        if "VEREDICTO: bueno" in (texto or ""):
            e2["probado"] = True
            print(f"ojos: «{pid}» ya estaba bien; queda probado y no se vuelve a revisar")
        else:
            print(f"ojos: «{pid}» quedó flojo pero no se pudo mejorar; se usa como estaba")
    else:
        n = int(e2.get("mejoras") or 0) + 1
        shutil.copyfile(origen / "plato.js", origen / f"plato-v{n}.js")   # la vieja NO se borra nunca
        (origen / "plato.js").write_text(ahora, encoding="utf-8")
        for pz in sorted((taller / "piezas").glob("*.js")):
            destino = origen / "piezas" / pz.name
            destino.parent.mkdir(parents=True, exist_ok=True)
            if not destino.is_file() or destino.read_text(encoding="utf-8") != pz.read_text(encoding="utf-8"):
                shutil.copyfile(pz, destino)
        e2["mejoras"] = n
        if n >= TOPE_MEJORAS:
            e2["congelado"] = True
        print(f"ojos: «{pid}» mejorado al reutilizarlo (mejora {n} de {TOPE_MEJORAS}; la anterior queda en plato-v{n}.js)")
    _guardar_cat(cat)
    return True


def veredicto(alias: str, texto: str) -> str:
    """Saca al registro lo que el constructor opinó de su propio decorado. Antes ese veredicto se quedaba dentro de su
    conversación y desde fuera no había forma de saber si lo había mirado: solo se deducía por el costo."""
    linea = ""
    for l in reversed((texto or "").splitlines()):
        if "VEREDICTO" in l.upper():
            linea = l.strip()[:200]
            break
    print(f"ojos: {alias} → {linea or 'sin veredicto escrito (¿lo miró?)'}")
    return linea
