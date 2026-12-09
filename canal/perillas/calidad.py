"""El control de calidad del video terminado, con consecuencias (9-dic-2026).

`base/herramientas/hoja.py qa` ya detecta parpadeos, fotogramas negros, imagen congelada y sonido fuera de nivel,
pero en el taller su resultado se perdía («|| echo QC con avisos») y el video salía igual. Esto lo guarda y lo marca:

    videos/<video>/renders/qa.txt   el informe tal cual
    videos/<video>/calidad.json     {"ok", "parpadeo", "fallos", "avisos"}  -> lo lee publicar.py y lo ve Studio

Si hay parpadeo, el video NO se da por bueno: queda marcado para revisar (y, con --rehacer, se pide de nuevo).

    python canal/perillas/calidad.py <carpeta del video> [--rehacer]
    python canal/perillas/calidad.py probar
"""
import json
import re
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
HOJA = RAIZ / "base" / "herramientas" / "hoja.py"

PARPADEO = re.compile(r"parpadeo|fotograma\(s\) suelto|fotogramas negros|imagen congelada", re.I)


def leer_informe(texto: str) -> dict:
    """Separa el informe de hoja.py qa en fallos (✗) y avisos (⚠), y dice si hay parpadeo."""
    fallos = [l.strip()[2:].strip() for l in texto.splitlines() if l.strip().startswith("✗")]
    avisos = [l.strip()[2:].strip() for l in texto.splitlines() if l.strip().startswith("⚠")]
    return {"ok": not fallos, "parpadeo": any(PARPADEO.search(x) for x in fallos + avisos),
            "fallos": fallos, "avisos": avisos}


def revisar(video: Path, rehacer: bool = False) -> dict:
    nombre = video.name
    mp4 = video / "renders" / f"{nombre}.mp4"
    if not mp4.is_file():
        d = {"ok": False, "parpadeo": False, "fallos": ["no hay máster que revisar"], "avisos": []}
        (video / "calidad.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print("calidad: no hay máster que revisar")
        return d
    r = subprocess.run([sys.executable, str(HOJA), "qa", str(mp4)], capture_output=True, text=True,
                       cwd=str(RAIZ / "base"))
    texto = (r.stdout or "") + (r.stderr or "")
    (video / "renders").mkdir(parents=True, exist_ok=True)
    (video / "renders" / "qa.txt").write_text(texto, encoding="utf-8")
    d = leer_informe(texto)
    d["codigo"] = r.returncode
    if d["parpadeo"]:
        d["revisar"] = ("parpadeo: algún fotograma no se pintó. No es del dibujo en paralelo (los videos con parpadeo "
                        "salieron sin él): se rehace el tramo y se vuelve a revisar antes de publicar.")
    (video / "calidad.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(texto.strip() or "(el control no dijo nada)")
    print(f"calidad: {'pasa' if d['ok'] else 'NO pasa'}"
          + (" · PARPADEO detectado: el video queda marcado para revisar" if d["parpadeo"] else "")
          + (f" · {len(d['fallos'])} fallo(s), {len(d['avisos'])} aviso(s)"))
    if rehacer and d["parpadeo"]:
        (video / "renders" / ".rehacer-dibujo").write_text("parpadeo\n", encoding="utf-8")
        print("calidad: pedido el redibujado del video (renders/.rehacer-dibujo)")
    return d


def probar() -> None:
    texto = ("video.mp4: 1080x1920 · 30.0 fps · 58.20 s · 12 MB · audio sí\n"
             "  sonido: -14.1 LUFS, pico -1.2 dBFS\n"
             "  ⚠ 1 fotograma(s) suelto(s) en 12.40 s: si no es un golpe de diseño, es un parpadeo\n"
             "  ✗ parpadeo: 4 fotogramas sueltos de 3.10 a 3.23 s (fotogramas 93, 94, 95, 96)\n")
    d = leer_informe(texto)
    assert d["ok"] is False and d["parpadeo"] is True
    assert len(d["fallos"]) == 1 and len(d["avisos"]) == 1, d
    bien = leer_informe("video.mp4: 1080x1920\n  ✓ pasa\n")
    assert bien["ok"] and not bien["parpadeo"]
    solo_aviso = leer_informe("v.mp4\n  ⚠ pico de -0.2 dBFS: muy cerca del tope\n  ✓ pasa (con avisos)\n")
    assert solo_aviso["ok"] and not solo_aviso["parpadeo"]
    print("calidad: 7 pruebas ok")


def main() -> int:
    if sys.argv[1:2] == ["probar"]:
        probar()
        return 0
    if not sys.argv[1:]:
        print(__doc__)
        return 0
    d = revisar(Path(sys.argv[1]).resolve(), "--rehacer" in sys.argv)
    return 0 if d["ok"] else 2            # 2 = hay que revisarlo (el taller lo marca, no frena la cadena)


if __name__ == "__main__":
    sys.exit(main())
