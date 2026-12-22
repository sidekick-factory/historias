"""Versión horizontal (16:9) de una historia ya hecha (22-dic-2026). No usa IA: vuelve a dibujar la MISMA escena en
1920x1080 y le pone el mismo sonido. Sirve para los episodios largos: cada historia es un Short en vertical y, además,
un capítulo del episodio en horizontal, sin pagar dos veces la parte cara (guion, decorados, animación).

    python canal/horizontal.py preparar <carpeta del video>   cambia la escena a 1920x1080 (la vertical no se toca: copia)
    python canal/horizontal.py unir <carpeta del video>       junta renders/horizontal-mudo.mp4 con audio/mezcla.wav
    python canal/horizontal.py probar                         prueba interna sin red

La escena se copia a escena-h/ y ahí se cambia: el tamaño del lienzo y los subtítulos (en horizontal la altura es 1080,
así que van más grandes en proporción y más abajo). Las cámaras no se tocan: el motor mantiene el alto que se ve y en
16:9 se ve más a los lados.
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

ANCHO, ALTO = 1920, 1080
SUBS = "subtitulos: { tam: 0.065, y: 0.84 },"


def a_horizontal_html(html: str) -> str:
    """index.html de la escena, a 1920x1080 (pura)."""
    html2, n = re.subn(r'data-width="\d+"\s+data-height="\d+"', f'data-width="{ANCHO}" data-height="{ALTO}"', html)
    if not n:
        raise ValueError("la escena no tiene data-width/data-height")
    return re.sub(r"width=\d+,\s*height=\d+", f"width={ANCHO}, height={ALTO}", html2)


def a_horizontal_js(js: str) -> str:
    """historia.js: subtítulos para 16:9 (pura). Si la historia traía los suyos, quedan guardados con otro nombre."""
    if "crearCorto({" not in js:
        raise ValueError("historia.js sin crearCorto({")
    js = re.sub(r"(?<![\w$])subtitulos\s*:", "_subtitulosVertical:", js)
    return js.replace("crearCorto({", "crearCorto({ " + SUBS, 1)


def preparar(video: Path) -> Path:
    esc, dest = video / "escena", video / "escena-h"
    if not (esc / "index.html").is_file():
        sys.exit(f"{video.name}: no tiene escena/index.html")
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(esc, dest, symlinks=True)
    (dest / "index.html").write_text(a_horizontal_html((esc / "index.html").read_text(encoding="utf-8")), encoding="utf-8")
    (dest / "historia.js").write_text(a_horizontal_js((esc / "historia.js").read_text(encoding="utf-8")), encoding="utf-8")
    print(f"{video.name}: escena-h lista ({ANCHO}x{ALTO})")
    return dest


def unir(video: Path) -> Path:
    mudo, audio = video / "renders" / "horizontal-mudo.mp4", video / "audio" / "mezcla.wav"
    salida = video / "renders" / "horizontal.mp4"
    if not mudo.is_file() or not audio.is_file():
        sys.exit(f"{video.name}: falta {'el dibujo horizontal' if not mudo.is_file() else 'audio/mezcla.wav'}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mudo), "-i", str(audio), "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(salida)], check=True)
    print(f"{video.name}: {salida.name} listo")
    return salida


def probar() -> None:
    html = '<meta name="viewport" content="width=1080, height=1920" />\n<div id="root" data-width="1080" data-height="1920" data-duration="60"></div>'
    h = a_horizontal_html(html)
    assert 'data-width="1920" data-height="1080"' in h and "width=1920, height=1080" in h, h
    js = "import x from './y.js';\ncrearCorto({\n  duracion: 60,\n  subtitulos: { y: 0.7 },\n  planos: [],\n});"
    j = a_horizontal_js(js)
    assert j.count("subtitulos:") == 1 and "_subtitulosVertical:" in j and j.index(SUBS) < j.index("duracion"), j
    j2 = a_horizontal_js("crearCorto({ planos: [] });")
    assert SUBS in j2 and "_subtitulosVertical" not in j2
    for malo, f in (("<div></div>", a_horizontal_html), ("nada()", a_horizontal_js)):
        try:
            f(malo)
            raise AssertionError("tenía que fallar")
        except ValueError:
            pass
    print("horizontal: 5/5 ok")


if __name__ == "__main__":
    orden = sys.argv[1] if len(sys.argv) > 1 else "probar"
    if orden == "probar":
        probar()
    elif orden == "preparar":
        preparar(Path(sys.argv[2]))
    elif orden == "unir":
        unir(Path(sys.argv[2]))
    else:
        sys.exit(__doc__)
