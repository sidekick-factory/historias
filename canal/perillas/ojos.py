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
import shutil

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
CAT = RAIZ / "biblioteca" / "perillas"
MOTOR = RAIZ / "base" / "motor"

TECHO_NUEVO = 4        # un plató de cero: se paga una vez y queda para siempre
TECHO_VARIANTE = 2     # una variante parte de algo que ya funcionaba: solo hay que retocarla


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
