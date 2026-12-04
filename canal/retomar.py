"""Retomar lo guardado (7): antes de empezar una historia nueva, la fábrica busca un video que quedó a medias (su
paquete «video-<nombre>» de una corrida anterior) y lo termina, en vez de gastar desde cero.

    python canal/retomar.py elegir <idioma>                 # imprime nombre=… y art=… del pendiente (o nada)
    python canal/retomar.py traer <art_id> <carpeta>        # baja el paquete y lo deja listo para «producir»

Pendiente = el registro dice que esa historia no dejó video, se intentó una sola vez y su paquete no venció.
Cada historia se retoma como mucho una vez (dos intentos en total): si tampoco sale, queda en la biblioteca y no se insiste.
Se elige la más nueva del idioma pedido.
"""
import io
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
RAIZ = Path(__file__).resolve().parent.parent
MOTOR = RAIZ / "base" / "motor"
CARPETAS_MOTOR = ["src", "kit", "vendor", "fuentes"]       # lo que _monta_escena copia del motor (sin tocar la plantilla)


def gh_json(ruta):
    r = subprocess.run(["gh", "api", ruta], capture_output=True, text=True)
    try:
        return json.loads(r.stdout or "{}")
    except ValueError:
        return {}


def registro():
    out = []
    f = RAIZ / "canal" / "registro.jsonl"
    for l in (f.read_text(encoding="utf-8").splitlines() if f.exists() else []):
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def elegir(idioma):
    reg = registro()
    intentos, ok = {}, set()
    for x in reg:
        n = x.get("nombre") or ""
        intentos[n] = intentos.get(n, 0) + 1
        if x.get("ok"):
            ok.add(n)
    arts = gh_json(f"repos/{REPO}/actions/artifacts?per_page=100").get("artifacts", [])
    candidatos = []
    for a in arts:
        n = a["name"][6:] if a["name"].startswith("video-") else ""
        if not n or a.get("expired") or n in ok or intentos.get(n, 0) != 1:
            continue
        if re.search(r"^\d{8}-v[0-9a-f]{4}-", n):          # 4-dic: los paquetes de «Convertir idioma» no son videos a medias
            continue
        if not (f"-{idioma.lower()}-" in n or (idioma.startswith("es") and "-es-" in n)):
            continue
        candidatos.append((a["created_at"], n, a["id"]))
    if not candidatos:
        return None
    _, n, art = max(candidatos)
    return n, art


def traer(art, carpeta):
    r = subprocess.run(["gh", "api", f"repos/{REPO}/actions/artifacts/{art}/zip"], capture_output=True)
    if r.returncode:
        sys.exit(f"no pude bajar el paquete {art}")
    v = Path(carpeta)
    v.mkdir(parents=True, exist_ok=True)
    zipfile.ZipFile(io.BytesIO(r.stdout)).extractall(v)
    dentro = v / v.name                       # por si el paquete trae la carpeta del video dentro
    if not (v / "encargo.json").exists() and (dentro / "encargo.json").exists():
        for x in dentro.iterdir():
            shutil.move(str(x), str(v / x.name))
        dentro.rmdir()
    # el paquete viaja sin el motor (pesa): se vuelve a copiar, sin pisar historia.js ni los platós ya hechos
    escena = v / "escena"
    if escena.is_dir():
        for c in CARPETAS_MOTOR:
            if (MOTOR / c).is_dir():
                shutil.copytree(MOTOR / c, escena / "motor" / c, dirs_exist_ok=True)
    # el encargo se termina con el modelo de ahora (Sonnet), no con el que lo empezó
    enc = v / "encargo.json"
    if enc.exists():
        e = json.loads(enc.read_text(encoding="utf-8"))
        e["modelo"] = os.environ.get("FABRICA_MODELO", e.get("modelo"))
        e["retomado"] = True
        enc.write_text(json.dumps(e, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # cuántas sesiones traía, para medir aparte lo que cuesta terminarla
    (v / "retomado.txt").write_text(str(len(list(v.glob("sesion-*.jsonl")))), encoding="utf-8")
    hecho = [p for p, q in ((1, "investigacion.md"), (2, "guion.txt"), (3, "voz/palabras.json"), (4, "planos.md"),
                            (5, "escena/actos"), (6, "audio/mezcla.wav"), (7, "renders/previa.mp4")) if (v / q).exists()]
    print(f"retomado {v.name}: ya tenía las puertas {hecho or 'ninguna'}")


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "elegir":
        e = elegir(sys.argv[2])
        if e:
            print(f"nombre={e[0]}\nart={e[1]}")
    elif len(sys.argv) > 3 and sys.argv[1] == "traer":
        traer(sys.argv[2], sys.argv[3])
    else:
        print(__doc__)
