"""Voz libre y gratis (22-dic-2026): Chatterbox (Resemble AI, licencia MIT) corre en la fábrica de GitHub, sin pagar nada.
Copia el timbre de una grabación corta (10-30 s): puede ser una voz gratis de Edge (con su tono cambiado) o la voz de
Stephano. Habla con más intención que Edge y se le puede subir la "exageración" (más actuado) para el presentador.
Se pide frase por frase, como voz_gemini.py: principio y fin de cada frase exactos, y dentro de la frase las palabras se
reparten por sus letras (mismo corte que palabras.json, así una historia ya hecha cambia de voz sin tocar su escena).

    python canal/voz_libre.py lote <pedido.json> <carpeta>
    python canal/voz_libre.py probar                         prueba interna sin modelo

pedido.json: {"piezas": [{"nombre": "...", "ref": "edge:es-MX-JorgeNeural:+0Hz" | "archivo:ruta.wav",
                          "exagerar": 0.5, "texto": "..."}, ...]}
Deja en <carpeta>: <nombre>.wav (24 kHz mono), <nombre>.json (palabras con tiempo) y ref-<voz>.mp3 (la muestra copiada).
"""
from __future__ import annotations

import array
import json
import subprocess
import sys
import wave
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voz_gemini import PALABRA, PAUSA, frases, repartir, _voz_util  # noqa: E402  (partes puras compartidas)

SR = 24000
FRASE_REF = ("Hola, ¿qué tal? Hoy les traigo una historia increíble, de esas que parecen mentira pero pasaron de verdad. "
             "Presten atención, porque el final no se lo esperan.")
_MODELO = None


def _modelo():
    global _MODELO
    if _MODELO is None:
        import torch
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        torch.set_num_threads(max(1, torch.get_num_threads()))
        _MODELO = ChatterboxMultilingualTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
        if _MODELO.sr != SR:
            sys.exit(f"Chatterbox da {_MODELO.sr} Hz")
    return _MODELO


def referencia(ref: str, carpeta: Path) -> Path:
    """Devuelve la grabación a copiar; si es de Edge, la genera (gratis)."""
    tipo, _, resto = ref.partition(":")
    if tipo == "archivo":
        return Path(resto)
    if tipo != "edge":
        sys.exit(f"ref rara: {ref}")
    voz, _, tono = resto.partition(":")
    tono = tono or "+0Hz"
    nombre = f"ref-{voz.replace('Neural', '')}{'' if tono == '+0Hz' else tono.replace('+', 'mas').replace('-', 'menos')}"
    mp3 = carpeta / f"{nombre}.mp3"   # librosa lee mp3 sin ffmpeg
    if not mp3.exists():
        subprocess.run(["edge-tts", "--voice", voz, f"--pitch={tono}", "--text", FRASE_REF, "--write-media", str(mp3)],
                       check=True)
    return mp3


def _decir(frase: str, ref: Path, exagerar: float, semilla: int) -> bytes:
    import torch
    torch.manual_seed(semilla)
    m = _modelo()
    w = m.generate(frase, language_id="es", audio_prompt_path=str(ref), exaggeration=exagerar,
                   cfg_weight=0.35 if exagerar > 0.6 else 0.5)
    x = (w.squeeze().clamp(-1, 1) * 32767).short().cpu().numpy()
    return x.tobytes()


def agrupar(partes: list[str], minimo: int = 4) -> list[str]:
    """Une las frases muy cortas a su vecina: Chatterbox inventa o alarga cuando le dan dos o tres palabras sueltas (pura)."""
    fuera: list[str] = []
    for f in partes:
        if fuera and (len(PALABRA.findall(f)) < minimo or len(PALABRA.findall(fuera[-1])) < minimo):
            fuera[-1] = f"{fuera[-1]} {f}"
        else:
            fuera.append(f)
    return fuera


def _ritmo(pcm: bytes, frase: str) -> tuple[float, int, int]:
    a, b = _voz_util(pcm)
    letras = sum(len(w) for w in PALABRA.findall(frase))
    return letras / max(0.05, (b - a) / SR), a, b


def locuta(texto: str, ref: Path, exagerar: float) -> tuple[bytes, list[dict]]:
    """Frase por frase; si una sale con ritmo raro (inventó, se trabó o la cortó), la pide otra vez con otra semilla."""
    total = array.array("h")
    palabras: list[dict] = []
    for k, f in enumerate(agrupar(frases(texto))):
        mejor = None
        for intento in range(4):
            pcm = _decir(f, ref, exagerar, 1000 + k + 97 * intento)
            ritmo, a, b = _ritmo(pcm, f)
            if mejor is None or abs(ritmo - 11.5) < abs(mejor[0] - 11.5):
                mejor = (ritmo, pcm, a, b)
            if 7.0 <= ritmo <= 16.5:
                break
            print(f"  ritmo raro ({ritmo:.1f} letras/s), otra vez: {f[:50]}", flush=True)
        _, pcm, a, b = mejor
        ini = len(total) / SR
        total.extend(array.array("h", pcm)[a:b])
        palabras += repartir(f, ini, len(total) / SR, len(palabras))
        total.extend(array.array("h", [0]) * int(PAUSA * SR))
    return total.tobytes(), palabras


def guardar(pcm: bytes, palabras: list[dict], base: Path) -> None:
    with wave.open(str(base.with_suffix(".wav")), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)
    base.with_suffix(".json").write_text(json.dumps(palabras, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def edge(texto: str, voz: str, base: Path, velocidad: str = "+0%") -> int:
    """La voz gratis de los Shorts (Edge, la misma de voz.py): deja <nombre>.mp3 y <nombre>.json con el tiempo real de cada
    palabra (Edge lo marca). El armado aprieta el ritmo con atempo, como los Shorts."""
    import asyncio
    import edge_tts
    palabras: list[dict] = []

    async def _hablar() -> None:
        com = edge_tts.Communicate(texto, voz, rate=velocidad, boundary="WordBoundary")
        with base.with_suffix(".mp3").open("wb") as f:
            async for c in com.stream():
                if c["type"] == "audio":
                    f.write(c["data"])
                elif c["type"] == "WordBoundary":
                    palabras.append({"i": len(palabras), "texto": c["text"], "ini": round(c["offset"] / 1e7, 3),
                                     "fin": round((c["offset"] + c["duration"]) / 1e7, 3)})
    asyncio.run(_hablar())
    base.with_suffix(".json").write_text(json.dumps(palabras, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return len(palabras)


def lote(pedido: Path, carpeta: Path) -> None:
    carpeta.mkdir(parents=True, exist_ok=True)
    for p in json.loads(pedido.read_text(encoding="utf-8"))["piezas"]:
        if p.get("motor") == "edge":
            n = edge(p["texto"], p["voz"], carpeta / p["nombre"], p.get("velocidad", "+0%"))
            print(f"{p['nombre']}: {n} palabras (Edge)", flush=True)
            continue
        ref = referencia(p["ref"], carpeta)
        pcm, pal = locuta(p["texto"], ref, float(p.get("exagerar", 0.5)))
        guardar(pcm, pal, carpeta / p["nombre"])
        print(f"{p['nombre']}: {len(pal)} palabras, {len(pcm) / 2 / SR:.1f} s", flush=True)


def probar() -> None:
    assert frases("Hola. ¿Y vos? Fin") == ["Hola.", "¿Y vos?", "Fin"]
    assert referencia("archivo:x.wav", Path(".")) == Path("x.wav")
    assert agrupar(["Hoy traigo estafas tan ridículas…", "que funcionaron.", "Y la primera es de un señor."]) == [
        "Hoy traigo estafas tan ridículas… que funcionaron.", "Y la primera es de un señor."]
    assert agrupar(["¡Ja!", "¡Claro que sí!", "Le da su reloj de oro."]) == ["¡Ja! ¡Claro que sí!", "Le da su reloj de oro."]
    print("voz_libre: ok")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "probar":
        probar()
    elif len(sys.argv) == 4 and sys.argv[1] == "lote":
        lote(Path(sys.argv[2]), Path(sys.argv[3]))
    else:
        sys.exit(__doc__)
