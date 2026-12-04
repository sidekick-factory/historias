"""Puertas 1 y 2 (historia y guion) con Gemini, gratis, antes de que entre Claude.

    python canal/gemini_guion.py base/videos/<nombre>

Lee el encargo, la biblia del formato y las puertas 1-2 de la skill; pide a Gemini (con búsqueda de Google) la investigación
y el guion; comprueba lo que se puede comprobar con código (palabras, fuentes, formato) y, si pasa, deja en la carpeta del
vídeo investigacion.md, guion.txt, guion.md y ESTADO.md. Claude encuentra ESTADO.md, solo verifica el guion y sigue en la
puerta 3. Si Gemini no está, falla o no pasa en 3 intentos, no deja nada y sale con 0: Claude hace las puertas 1-2 como
siempre (un solo camino que sube de escalón; nunca se queda parado).
"""
import json
import os
import re
import sys
import time
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://generativelanguage.googleapis.com/v1beta"
CLAVE = os.environ.get("GEMINI_API_KEY", "").strip()  # al pegarla puede venir con un salto de línea


def pedir(ruta, cuerpo=None, intentos=2):
    for i in range(intentos):
        try:
            req = urllib.request.Request(API + ruta, data=json.dumps(cuerpo).encode() if cuerpo else None,
                                         headers={"x-goog-api-key": CLAVE, "Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=240) as r:
                return json.loads(r.read().decode())
        except Exception as e:  # 429/503: el gratis a veces se satura un momento
            print(f"  gemini: {str(e)[:160]}", flush=True)
            time.sleep(20 * (i + 1))
    return None


def elegir_modelo():
    """El flash más nuevo que haya (sin lite/imagen/voz). Así no se rompe cuando Google cambia de versión."""
    forzado = os.environ.get("GEMINI_MODELO")
    if forzado:
        return [forzado]
    lista = pedir("/models?pageSize=200") or {}
    nombres = [m["name"].split("/", 1)[1] for m in lista.get("models", [])
               if "generateContent" in m.get("supportedGenerationMethods", [])]
    buenos = [n for n in nombres if "flash" in n and not re.search(r"lite|image|tts|audio|live|exp|preview|thinking", n)]
    if not buenos:
        buenos = [n for n in nombres if "flash" in n and not re.search(r"image|tts|audio|live", n)]
    ver = lambda n: [int(x) for x in re.findall(r"\d+", n)[:2]] or [0]
    # del más nuevo al más viejo: si uno no tiene cupo gratis (429), se prueba el siguiente
    orden = sorted(buenos, key=ver, reverse=True)
    return orden + [m for m in ("gemini-2.5-flash", "gemini-2.0-flash") if m not in orden]


def seccion(texto, desde, hasta=None):
    i = texto.find(desde)
    if i < 0:
        return ""
    j = texto.find(hasta, i + len(desde)) if hasta else -1
    return texto[i:j if j > 0 else None]


def main():
    v = Path(sys.argv[1])
    if not CLAVE:
        print("sin GEMINI_API_KEY: las puertas 1-2 las hace Claude"); return 0
    if (v / "ESTADO.md").exists() or (v / "guion.txt").exists():
        print("ya hay trabajo en el vídeo: no se toca"); return 0
    e = json.loads((v / "encargo.json").read_text(encoding="utf-8"))
    base = RAIZ / "base"
    biblia = (base / "formato" / "BIBLIA.md").read_text(encoding="utf-8")
    skill = (base / ".claude" / "skills" / "short-animado" / "SKILL.md").read_text(encoding="utf-8")
    extra = ""
    for f in ("canal/CANAL.md", "canal/aprendizajes.md", "canal/cierre-regla.md"):
        p = RAIZ / f
        if p.exists():
            extra += f"\n\n--- {f} ---\n" + p.read_text(encoding="utf-8")
    es = e["idioma"].startswith("es")
    # 4-dic: el cierre manda (canal/cierre-regla.md): un poco más de margen para que el final se entienda
    lo, hi = (185, 225) if e["idioma"] == "es-MX" else (190, 232)
    if e.get("duracion_max"):
        hi = min(hi, int((e["duracion_max"] - 2) * 3.7))
    pedido = f"""Eres el guionista de una fábrica de shorts animados. Haz SOLO las puertas 1 y 2 de este procedimiento.

ENCARGO: short de unos {e['duracion_objetivo']} s en {e['idioma_nombre']} ({e['idioma']}), nicho «{e['nicho'] or 'libre'}».
{('Idea dada: «' + e['idea'] + '».') if e.get('idea') else 'No hay idea: elige tú la mejor historia del nicho (piensa al menos cinco y quédate con la mejor).'}

REGLAS DEL PROCEDIMIENTO (puertas 1 y 2):
{seccion(skill, '## Puerta 1', '## Puerta 3')}

LA BIBLIA DEL FORMATO (sección del guion):
{seccion(biblia, '## 3. El guion', '## 4')}
{extra}

Usa la búsqueda de Google para comprobar el hecho central, el mecanismo y cada cifra en DOS fuentes independientes.
No hay verificador aparte: sé tú el verificador y descarta lo que no se sostenga.
El guion: entre {lo} y {hi} palabras exactas, escrito de primeras en {e['idioma_nombre']}, cifras en letra, una frase por línea.

Antes del guion decide el MENSAJE DEL CIERRE (una sola frase, lo que el espectador debe llevarse) y haz que las últimas
tres frases lo entreguen (regla «El cierre manda» de CIERRE-REGLA arriba). Numera las frases en guion.md (F1, F2…).

Responde EXACTAMENTE con estos cuatro bloques y nada más:
===INVESTIGACION===
(contenido de investigacion.md: la historia en cinco líneas; los cuatro requisitos uno por uno; lo comprobado con sus enlaces https; lo que es leyenda; y las descartadas en una línea cada una)
===GUION_TXT===
(solo lo que dice la voz, una frase por línea)
===MENSAJE_CIERRE===
(una sola frase: lo que el espectador se lleva al terminar)
===GUION_MD===
(los tres ganchos y por qué ganó uno; el guion con su tramo al lado de cada frase; la cuenta de palabras)
"""
    modelos = elegir_modelo()
    modelo = modelos.pop(0)
    print("gemini:", modelo, flush=True)
    nota = ""
    for intento in range(1, 7):
        r = pedir(f"/models/{modelo}:generateContent", {
            "contents": [{"role": "user", "parts": [{"text": pedido + nota}]}],
            "tools": [{"google_search": {}}],
            "generationConfig": {"temperature": 0.8, "maxOutputTokens": 8192}})
        if not r:
            if not modelos:
                break
            modelo = modelos.pop(0)
            print("  pruebo con", modelo, flush=True)
            continue
        try:
            texto = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"])
        except (KeyError, IndexError):
            print("  respuesta sin texto:", str(r)[:300]); continue
        b = dict(re.findall(r"===(INVESTIGACION|GUION_TXT|MENSAJE_CIERRE|GUION_MD)===\s*(.*?)(?=\n===[A-Z_]+===|\Z)", texto, re.S))
        inv, gtxt, gmd = (b.get(k, "").strip() for k in ("INVESTIGACION", "GUION_TXT", "GUION_MD"))
        mensaje = " ".join(b.get("MENSAJE_CIERRE", "").split())
        gtxt = "\n".join(l.strip() for l in gtxt.splitlines() if l.strip() and not l.strip().startswith(("#", "(", "[")))
        palabras = len(gtxt.split())
        fuentes = len(set(re.findall(r"https?://[^\s)\]>]+", inv)))
        fallos = []
        if not (lo <= palabras <= hi):
            fallos.append(f"el guion tiene {palabras} palabras y debe tener entre {lo} y {hi}")
        if fuentes < 2:
            fallos.append("la investigación necesita al menos dos enlaces https de fuentes independientes")
        if len(mensaje) < 15:
            fallos.append("falta el bloque MENSAJE_CIERRE (una frase con lo que el espectador se lleva)")
        if not gmd or gtxt.count("\n") < 6:
            fallos.append("faltan bloques o el guion no va una frase por línea")
        print(f"  intento {intento}: {palabras} palabras, {fuentes} fuentes, {'OK' if not fallos else '; '.join(fallos)}", flush=True)
        if not fallos:
            (v / "investigacion.md").write_text(inv + "\n", encoding="utf-8")
            (v / "guion.txt").write_text(gtxt + "\n", encoding="utf-8")
            (v / "guion.md").write_text(gmd + "\n", encoding="utf-8")
            (v / "mensaje-cierre.txt").write_text(mensaje + "\n", encoding="utf-8")
            (v / "gemini.json").write_text(json.dumps({"modelo": modelo, "intentos": intento, "palabras": palabras,
                                                        "fuentes": fuentes}, ensure_ascii=False) + "\n", encoding="utf-8")
            (v / "ESTADO.md").write_text(
                "# Estado\n\n"
                f"- Puertas 1 y 2 hechas por Gemini ({modelo}), gratis: `investigacion.md`, `guion.txt` ({palabras} palabras) y `guion.md`.\n"
                "- Lo que te toca de la puerta 2: SOLO el paso 6 (el `verificador` sobre este guion) y aplicar sus correcciones. "
                "Si dice «no se sostiene» o el guion no cumple la biblia, rehaz tú la puerta 2 (y la 1 si hace falta).\n"
                "- Después ejecuta la revisión del cierre (regla «El cierre manda»): `python3 ../canal/revisar_cierre.py videos/" + v.name + "`.\n"
                "- Si está bien, NO rehagas ni releas la investigación: sigue en la puerta 3 (la voz).\n", encoding="utf-8")
            print("listo: puertas 1-2 por Gemini"); return 0
        nota = "\n\nTU RESPUESTA ANTERIOR NO PASÓ: " + "; ".join(fallos) + ". Corrígelo y responde otra vez con los cuatro bloques."
    print("Gemini no pasó: las puertas 1-2 las hace Claude"); return 0


if __name__ == "__main__":
    sys.exit(main())
