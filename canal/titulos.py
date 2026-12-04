"""Respaldo de títulos y descripción: si el agente no dejó los títulos en renders/descripcion.txt, se escriben aquí.

    python canal/titulos.py base/videos/<nombre>

Primero Gemini (gratis) a partir del guion; si no está o falla, un título sacado de la primera frase del guion.
Nunca falla ni frena nada: si no puede, sale con 0 y el vídeo sigue su camino (los títulos se corrigen en YouTube).
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

# líneas de créditos de sonido o música: nunca son un título
CREDITO = re.compile(r"^\s*[-*•]?\s*(music|música|musica|sound|sonido|efecto|efectos|sfx|créditos?|credits?)\b", re.I)
CABECERA = re.compile(r"^\s*(t[ií]tulos?|titles?|descrip\w*|description)\b", re.I)


def limpiar(t: str) -> str:
    """Un título limpio: sin numeración repetida («1. 2. …»), sin flechas ni comillas sueltas al final (3-dic: salió «… corrupto" ->»)."""
    for _ in range(3):
        t2 = re.sub(r"^\s*(\d+[.)]|[-*•])\s*", "", t)
        if t2 == t:
            break
        t = t2
    t = re.sub(r"\s*(-+>|=+>|→|➔)\s*.*$", "", t)
    return t.strip().strip('"«»“”\'').strip()


def titulos_reales(desc: str) -> list[str]:
    """Los títulos que el agente escribió arriba, antes de los créditos. Si no hay, lista vacía."""
    out = []
    for linea in desc.splitlines():
        if CREDITO.match(linea) or linea.strip() == "---":
            break  # de aquí para abajo son los créditos
        if CABECERA.match(linea) and not re.match(r"^\s*(t[ií]tulos?|titles?)\s*:\s*\S", linea, re.I):
            continue
        t = re.sub(r"^\s*(t[ií]tulos?|titles?)\s*:\s*", "", linea, flags=re.I)
        t = limpiar(t)
        if t and len(t) <= 100:
            out.append(t)
        if len(out) == 3:
            break
    return out


def desde_guion(guion: str) -> tuple[list[str], str]:
    """Sin Gemini: el título sale de la primera frase del guion, cortado en una palabra entera."""
    frases = [l.strip() for l in guion.splitlines() if l.strip()]
    if not frases:
        return [], ""
    t = frases[0].rstrip(".!?…")
    if len(t) > 60:
        t = t[:60].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    return [t], " ".join(frases[:2])


def con_gemini(guion: str, idioma_nombre: str) -> tuple[list[str], str]:
    import gemini_guion as g
    if not g.CLAVE:
        return [], ""
    pedido = (f"Escribe, en {idioma_nombre}, para un short de YouTube con este guion:\n\n{guion}\n\n"
              "Devuelve EXACTAMENTE tres títulos y una descripción, así y sin nada más:\n"
              "1. <título de menos de 60 caracteres, con gancho pero sin cebo falso>\n"
              "2. <otro título>\n3. <otro título>\n\n"
              "<descripción de dos líneas, sin hashtags>")
    for modelo in g.elegir_modelo()[:3]:
        r = g.pedir(f"/models/{modelo}:generateContent", {
            "contents": [{"role": "user", "parts": [{"text": pedido}]}],
            "generationConfig": {"temperature": 0.7, "maxOutputTokens": 600}}, intentos=1)
        if not r:
            continue
        try:
            texto = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"])
        except (KeyError, IndexError):
            continue
        tit = titulos_reales(texto)
        resto = texto.split("\n\n", 1)[1].strip() if "\n\n" in texto else ""
        if tit:
            return tit, resto
    return [], ""


def main():
    v = Path(sys.argv[1])
    fd = v / "renders" / "descripcion.txt"
    desc = fd.read_text(encoding="utf-8") if fd.exists() else ""
    if titulos_reales(desc):
        print("títulos: el agente ya los dejó")
        return 0
    guion = (v / "guion.txt").read_text(encoding="utf-8").strip() if (v / "guion.txt").exists() else ""
    if not guion:
        print("títulos: no hay guion, no se puede escribir un título")
        return 0
    try:
        enc = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        enc = {}
    nombre = enc.get("idioma_nombre") or ("español" if enc.get("idioma", "").startswith("es") else "English")
    es = str(enc.get("idioma", "")).startswith("es")
    try:
        tit, cuerpo = con_gemini(guion, nombre)
    except Exception as e:  # nunca frenar la publicación
        print("títulos: Gemini falló:", str(e)[:160])
        tit, cuerpo = [], ""
    quien = "Gemini"
    if not tit:
        tit, cuerpo = desde_guion(guion)
        quien = "primera frase del guion"
    if not tit:
        return 0
    bloque = ("Títulos:\n" if es else "Titles:\n") + "\n".join(f"{i}. {t}" for i, t in enumerate(tit, 1)) + "\n\n" + cuerpo
    fd.parent.mkdir(parents=True, exist_ok=True)
    fd.write_text(bloque.strip() + "\n\n" + desc.lstrip("\n"), encoding="utf-8")
    print(f"títulos: el agente no los dejó; escritos por {quien}: {tit[0]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
