"""Pone la regla «El cierre manda» al alcance del agente (la corrida la llama antes de producir) y relaja los topes
de palabras y segundos que decían lo contrario. Idempotente; si una frase ya no existe solo avisa. Nunca frena la corrida.

    python3 canal/aplicar_cierre.py [carpeta base, por defecto base/]
"""
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BASE = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / "base"

CAMBIOS = {
    ".claude/skills/short-animado/SKILL.md": [
        # 1-ene-2027: al elegir entre las cinco candidatas, también se puntúa con lo que ya funcionó (regla al final)
        ("descartadas, en una línea cada una, también se apuntan.",
         "descartadas, en una línea cada una, también se apuntan. Puntúa además con «Elegir la historia con lo que ya "
         "funcionó» (al final de este archivo)."),
        ("tiene menos de 190 o más de 220 palabras (en español de Latinoamérica, de 185 a 212)",
         "tiene menos de 190 o más de 232 palabras (en español de Latinoamérica, de 185 a 225)"),
        ("**El vídeo nunca llega a 60 s**", "**El vídeo pasa de 60 s solo si el cierre lo necesita (tope blando de 65 s)**"),
        ("es 59,5)", "es 65: tope blando, el cierre manda)"),
    ],
    "CLAUDE.md": [
        ("**Ningún vídeo llega a 60 s** (tope de 59,5 s en su `encargo.json`)",
         "**Tope blando de 65 s** (`duracion_max` en su `encargo.json`; manda el cierre, ver al final)"),
    ],
    "formato/BIBLIA.md": [
        ("con más de 220 la voz se pasa de 59,5 s", "con más de 232 la voz se pasa de 65 s"),
        ("De 200 a 215 palabras (195 a 210 en Latinoamérica); el vídeo dura de 55 a 59,5 s",
         "De 190 a 232 palabras (185 a 225 en Latinoamérica); el vídeo dura de 55 a 65 s (manda el cierre)"),
        ("**El tope es de 59,5 s y lo hace", "**El tope es de 65 s (blando: manda el cierre) y lo hace"),
    ],
}


def main():
    regla = (RAIZ / "canal" / "cierre-regla.md").read_text(encoding="utf-8")
    # 1-ene-2027: elegir la historia con lo que ya funcionó, y la lista semanal de los Shorts más vistos (canal/virales.py)
    elegir = ""
    if (RAIZ / "canal" / "elegir-regla.md").is_file():
        elegir = (RAIZ / "canal" / "elegir-regla.md").read_text(encoding="utf-8")
        if (RAIZ / "canal" / "virales.md").is_file():
            elegir += "\n" + (RAIZ / "canal" / "virales.md").read_text(encoding="utf-8")
    for rel, lista in CAMBIOS.items():
        p = BASE / rel
        if not p.is_file():
            print("no está", p)
            continue
        t = p.read_text(encoding="utf-8")
        for viejo, nuevo in lista:
            if viejo in t:
                t = t.replace(viejo, nuevo)
                print("ok   ", rel, "·", viejo[:50])
            elif nuevo not in t:
                print("AVISO", rel, "no encontré:", viejo[:60])
        if rel in ("CLAUDE.md", ".claude/skills/short-animado/SKILL.md") and "## El cierre manda" not in t:
            t += regla
        if rel in ("CLAUDE.md", ".claude/skills/short-animado/SKILL.md") and "## Elegir la historia con lo que ya" not in t:
            t += elegir
        p.write_text(t, encoding="utf-8")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # noqa: BLE001
        print("aplicar_cierre falló sin frenar la corrida:", type(e).__name__, e)
    sys.exit(0)
