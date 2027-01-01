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
# 1-ene-2027: instrucciones que se colaron como título («Under 60 chars?», «Under 60 characters each?») o créditos
META = re.compile(r"\b\d+\s*(chars?|characters?|caracteres|letras)\b|\b(under|less than|menos de|max|máx)\.?\s*\d+\b"
                  r"|\bCC[ -]?BY\b|\bcreative commons\b", re.I)


def limpiar(t: str) -> str:
    """Un título limpio: sin numeración repetida («1. 2. …»), sin flechas ni comillas sueltas al final (3-dic: salió «… corrupto" ->»)."""
    for _ in range(3):
        t2 = re.sub(r"^\s*(\d+[.)]|[-*•])\s*", "", t)
        if t2 == t:
            break
        t = t2
    t = re.sub(r"\s*(-+>|=+>|→|➔)\s*.*$", "", t)
    return t.strip().strip('"«»“”\'').strip()


def valido(t: str) -> bool:
    """8-dic: un título de verdad. Salió «a- -t-o-d-a- -u-n-a-» (letras sueltas separadas por guiones): no sirve.
    Pide al menos 3 palabras reales (2+ letras), y que la mayoría de las «palabras» no sean letras sueltas."""
    t = (t or "").strip()
    if not t or len(t) > 100 or CREDITO.match(t) or META.search(t):
        return False
    if re.search(r"(\b\w-\s*){3,}", t):                     # a- -t-o-d-a-  /  t-o-d-a
        return False
    pal = re.findall(r"[^\W\d_]+|\d+", t)
    reales = [p for p in pal if len(p) >= 2 or p.isdigit()]
    return len(reales) >= 3 and len(reales) >= 0.6 * len(pal)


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
        if valido(t):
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
    # 8-dic: si arriba había títulos rotos, se sacan (todo lo de antes de los créditos); los créditos quedan intactos
    lineas = desc.splitlines()
    corte = next((i for i, ln in enumerate(lineas) if CREDITO.match(ln) or ln.strip() == "---"), len(lineas))
    resto = "\n".join(lineas[corte:]) if any(CABECERA.match(ln) for ln in lineas[:corte]) else desc
    fd.write_text(bloque.strip() + "\n\n" + resto.lstrip("\n"), encoding="utf-8")
    print(f"títulos: el agente no los dejó; escritos por {quien}: {tit[0]}")
    return 0


def probar():
    assert not valido("a- -t-o-d-a- -u-n-a-") and not valido("t-o-d-a") and not valido("s wall.")
    assert not valido('Sound: "Coins Dropping" by f4ngy, CC BY 4.0')
    assert not valido("Under 60 chars?") and not valido("Under 60 characters each?") and not valido("Menos de 60 caracteres")
    assert not valido('"Wingspan" by Blue Dot Sessions, CC BY 3.0')
    for t in ("Atrapó a un espía de la KGB por 75 centavos", "He borrowed $180M on tanks of... water",
              "A cereal-box whistle beat America's phone network", "Vendió un billete de 20 por 204",
              "A Chip That Couldn't Divide Cost Intel $475 Million", "He Sold a Sheriff a Box That Prints $100 Bills",
              "Under the Bridge, 40 Chairs Vanished"):
        assert valido(t), t
    assert titulos_reales("Títulos:\n1. a- -t-o-d-a- -u-n-a-\n\nMusic: x") == []
    print("titulos: 7 pruebas ok")


if __name__ == "__main__":
    if sys.argv[1:2] == ["probar"]:
        probar()
        sys.exit(0)
    sys.exit(main())
