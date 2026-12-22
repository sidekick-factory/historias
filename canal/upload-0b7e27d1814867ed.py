"""Voz de Gemini (22-dic-2026): más natural y con tono que la voz gratis de Edge, y casi gratis (nivel gratis de Google;
pagando, unos 0,27 USD por 10 minutos de voz). Gemini no da el tiempo de cada palabra, así que se pide frase por frase:
el principio y el fin de cada frase salen exactos del audio, y dentro de la frase las palabras se reparten por sus letras.
Las palabras se cortan igual que en palabras.json de la fábrica (\\w+), así una historia ya hecha puede cambiar de voz sin
tocar su escena (las acciones van por número de palabra).

    python canal/voz_gemini.py lote <pedido.json> <carpeta>   pide todas las voces de un pedido (ver abajo) y las guarda
    python canal/voz_gemini.py probar                         prueba interna sin red

pedido.json: {"piezas": [{"nombre": "presentador-puck", "voz": "Puck", "estilo": "...", "texto": "..."}, ...]}
Deja en <carpeta>: <nombre>.wav (44,1 kHz mono) y <nombre>.json (las palabras con su tiempo, como palabras.json).
Necesita GEMINI_API_KEY en el entorno (en GitHub es un secreto: nadie la ve).
"""
from __future__ import annotations

import array
import base64
import io
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

MODELO = os.environ.get("VOZ_GEMINI_MODELO", "gemini-3.8-flash-tts")
URL = "https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent"
SR = 24000
PAUSA = 0.22           # entre frases (el armado puede recortarla después)
PALABRA = re.compile(r"\w+(?:['’]\w+)*")


def frases(texto: str) -> list[str]:
    """Corta en frases sin perder nada (pura)."""
    texto = " ".join(texto.split())
    partes = re.findall(r'.+?(?:[.!?…]+["»”]?(?=\s|$)|$)', texto)
    return [p.strip() for p in partes if p.strip()]


def _pedir(texto: str, voz: str, estilo: str) -> bytes:
    """Una frase a Gemini: devuelve PCM de 16 bits a 24 kHz mono."""
    clave = os.environ.get("GEMINI_API_KEY")
    if not clave:
        sys.exit("falta GEMINI_API_KEY")
    parte = {"text": texto}
    if estilo:
        parte["speech_metadata"] = {"style": estilo}
    cuerpos = [
        {"contents": [{"role": "user", "parts": [parte]}],
         "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"voice": voz}}}},
        # forma anterior de la API, por si la nueva no la acepta
        {"contents": [{"parts": [{"text": (f"{estilo}: " if estilo else "") + texto}]}],
         "generationConfig": {"responseModalities": ["AUDIO"],
                              "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voz}}}}},
    ]
    ultimo = ""
    for cuerpo in cuerpos:
        for intento in range(8):
            req = urllib.request.Request(URL.format(m=MODELO), data=json.dumps(cuerpo).encode(),
                                         headers={"x-goog-api-key": clave, "Content-Type": "application/json"})
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    datos = json.loads(r.read())
                b64 = datos["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]
                crudo = base64.b64decode(b64)
                if crudo[:4] == b"RIFF":
                    with wave.open(io.BytesIO(crudo)) as w:
                        if w.getframerate() != SR or w.getnchannels() != 1:
                            sys.exit(f"Gemini devolvió {w.getframerate()} Hz y {w.getnchannels()} canales")
                        return w.readframes(w.getnframes())
                return crudo
            except urllib.error.HTTPError as e:
                ultimo = f"{e.code}: {e.read()[:400].decode('utf-8', 'replace')}"
                if e.code == 429 or e.code >= 500:
                    espera = 20 * (intento + 1)
                    m = re.search(r'"retryDelay":\s*"(\d+)', ultimo)
                    if m:
                        espera = int(m.group(1)) + 2
                    print(f"  Gemini {e.code}, espero {espera} s", flush=True)
                    time.sleep(min(espera, 90))
                    continue
                break           # 400: se prueba la otra forma del pedido
            except (KeyError, IndexError, ValueError, urllib.error.URLError) as e:
                ultimo = f"respuesta rara: {e}"
                time.sleep(5)
    sys.exit(f"Gemini no dio la voz: {ultimo}")


def _voz_util(pcm: bytes) -> tuple[int, int]:
    """Dónde empieza y acaba la voz en un trozo (muestras), sin el silencio de los bordes."""
    m = array.array("h", pcm)
    if not m:
        return 0, 0
    paso = SR // 100
    niveles = [max(abs(x) for x in m[k:k + paso]) for k in range(0, len(m), paso)]
    umbral = max(niveles) * 0.03
    voz = [i for i, n in enumerate(niveles) if n >= umbral] or [0, len(niveles) - 1]
    return max(0, voz[0] * paso - paso), min(len(m), (voz[-1] + 2) * paso)


def repartir(frase: str, ini: float, fin: float, desde: int) -> list[dict]:
    """Las palabras de una frase dentro de su tramo, por letras (pura)."""
    pal = PALABRA.findall(frase)
    if not pal:
        return []
    pesos = [len(p) + 1.2 for p in pal]
    total, t, fuera = sum(pesos), ini, []
    for k, (p, w) in enumerate(zip(pal, pesos)):
        dur = (fin - ini) * w / total
        fuera.append({"i": desde + k, "texto": p, "ini": round(t, 3), "fin": round(t + dur * 0.92, 3)})
        t += dur
    return fuera


def locuta(texto: str, voz: str, estilo: str = "") -> tuple[bytes, list[dict]]:
    """PCM 24 kHz de todo el texto y sus palabras con tiempo."""
    total = array.array("h")
    palabras: list[dict] = []
    for f in frases(texto):
        pcm = _pedir(f, voz, estilo)
        a, b = _voz_util(pcm)
        trozo = array.array("h", pcm)[a:b]
        ini = len(total) / SR
        total.extend(trozo)
        palabras += repartir(f, ini, len(total) / SR, len(palabras))
        total.extend(array.array("h", [0]) * int(PAUSA * SR))
    return total.tobytes(), palabras


def guardar(pcm: bytes, palabras: list[dict], base: Path) -> None:
    crudo = base.with_suffix(".24k.wav")
    with wave.open(str(crudo), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(crudo), "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le",
                    str(base.with_suffix(".wav"))], check=True)
    crudo.unlink()
    base.with_suffix(".json").write_text(json.dumps(palabras, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def lote(pedido: Path, carpeta: Path) -> None:
    carpeta.mkdir(parents=True, exist_ok=True)
    piezas = json.loads(pedido.read_text(encoding="utf-8"))["piezas"]
    for p in piezas:
        pcm, pal = locuta(p["texto"], p["voz"], p.get("estilo", ""))
        guardar(pcm, pal, carpeta / p["nombre"])
        print(f"{p['nombre']}: {len(pal)} palabras, {len(pcm) / 2 / SR:.1f} s", flush=True)


def probar() -> None:
    assert frases('Hola. "¿Tienes confianza en mí?" ¡Ja! Fin') == ["Hola.", '"¿Tienes confianza en mí?"', "¡Ja!", "Fin"]
    r = repartir("¡Ja! ¡Claro que sí!", 1.0, 2.0, 5)
    assert [x["texto"] for x in r] == ["Ja", "Claro", "que", "sí"] and r[0]["i"] == 5 and r[0]["ini"] == 1.0 and r[-1]["fin"] < 2.0
    print("voz_gemini: ok")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "probar":
        probar()
    elif len(sys.argv) == 4 and sys.argv[1] == "lote":
        lote(Path(sys.argv[2]), Path(sys.argv[3]))
    else:
        sys.exit(__doc__)
