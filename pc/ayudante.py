"""Ayudante de la PC de Stephano (Windows, Python 3.12, sin instalar nada más).

Mientras la PC está prendida:
  1. Cada minuto avisa «estoy prendida» (edita la lista «Ayudante PC» del repo de historias).
  2. Si la fábrica dejó un render en la fila (una «release» render-…), lo toma, lo arma con la tarjeta de la PC
     y sube el video. Si algo falla, sube fallo.txt y la fábrica lo hace en Kaggle o GitHub como siempre.
GitHub nunca entra a la PC: es la PC la que pregunta. La llave (solo historias: contenido e issues) vive en
%USERPROFILE%\\.kresko\\ayudante-token.txt y la pega Stephano la primera vez.
"""
import io
import json
import os
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
import traceback
import urllib.error
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path

REPO = "sidekick-factory/historias"
API = f"https://api.github.com/repos/{REPO}"
CASA = Path(os.environ.get("USERPROFILE", str(Path.home()))) / ".kresko"
TOKEN_F = CASA / "ayudante-token.txt"
LOG = CASA / "ayudante.log"
TITULO_LATIDO = "Ayudante PC"
VERSION = "1"


def di(t):
    linea = f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {t}"
    print(linea, flush=True)
    try:
        CASA.mkdir(parents=True, exist_ok=True)
        with LOG.open("a", encoding="utf-8") as f:
            f.write(linea + "\n")
        if LOG.stat().st_size > 2_000_000:
            LOG.write_text(LOG.read_text(encoding="utf-8")[-500_000:], encoding="utf-8")
    except OSError:
        pass


def pedir_token():
    """La primera vez: una ventanita donde Stephano pega la llave. Nunca se muestra ni se manda a otro lado."""
    import tkinter as tk
    from tkinter import simpledialog, messagebox
    r = tk.Tk()
    r.withdraw()
    t = simpledialog.askstring("Ayudante Kresko", "Pega aquí la llave de GitHub del ayudante\n(empieza con github_pat_):", show="•")
    if not t or not t.strip().startswith("github_pat_"):
        messagebox.showwarning("Ayudante Kresko", "No se guardó: la llave debe empezar con github_pat_. Vuelve a abrir el ayudante.")
        sys.exit(1)
    CASA.mkdir(parents=True, exist_ok=True)
    TOKEN_F.write_text(t.strip(), encoding="utf-8")
    messagebox.showinfo("Ayudante Kresko", "Listo. El ayudante queda funcionando y arranca solo cuando prendes la PC.")


def token():
    if not TOKEN_F.exists():
        pedir_token()
    return TOKEN_F.read_text(encoding="utf-8").strip()


def gh(metodo, url, datos=None, crudo=None, tipo="application/json", aceptar="application/vnd.github+json"):
    h = {"Authorization": "Bearer " + token(), "Accept": aceptar, "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "kresko-ayudante"}
    cuerpo = crudo if crudo is not None else (json.dumps(datos).encode() if datos is not None else None)
    if cuerpo is not None:
        h["Content-Type"] = tipo
    req = urllib.request.Request(url if url.startswith("http") else API + url, data=cuerpo, method=metodo, headers=h)
    with urllib.request.urlopen(req, timeout=600) as r:
        b = r.read()
    return json.loads(b) if b and aceptar.endswith("json") else b


def latido(estado="libre"):
    """Edita (o crea) la lista «Ayudante PC» con la hora: la fábrica la mira para saber si la PC está prendida."""
    ahora = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    cuerpo = (f"Esta lista la mantiene el ayudante de la PC de Stephano. No la cierres.\n\n"
              f"latido: {ahora}\nestado: {estado}\nversion: {VERSION}\n")
    lst = gh("GET", "/issues?state=open&labels=ayudante-pc&per_page=5")
    lst = [i for i in lst if i.get("title") == TITULO_LATIDO]
    if lst:
        gh("PATCH", f"/issues/{lst[0]['number']}", {"body": cuerpo})
    else:
        gh("POST", "/issues", {"title": TITULO_LATIDO, "body": cuerpo, "labels": ["ayudante-pc"]})


def herramientas():
    """Chrome del sistema, npx y ffmpeg (si no está, se baja una vez a .kresko\\ffmpeg)."""
    env = dict(os.environ)
    for c in [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
              str(Path(os.environ.get("LOCALAPPDATA", "")) / r"Google\Chrome\Application\chrome.exe")]:
        if Path(c).exists():
            env["HYPERFRAMES_BROWSER_PATH"] = c
            break
    if not shutil.which("ffmpeg"):
        dest = CASA / "ffmpeg"
        exe = next(dest.rglob("ffmpeg.exe"), None) if dest.exists() else None
        if not exe:
            di("bajando ffmpeg (una sola vez)…")
            z = urllib.request.urlopen("https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip", timeout=600).read()
            zipfile.ZipFile(io.BytesIO(z)).extractall(dest)
            exe = next(dest.rglob("ffmpeg.exe"))
        env["PATH"] = str(exe.parent) + os.pathsep + env.get("PATH", "")
    env["NODE_OPTIONS"] = "--max-old-space-size=8192"
    npx = shutil.which("npx.cmd") or shutil.which("npx")
    if not npx:
        raise RuntimeError("no encuentro npx (Node.js)")
    return env, npx


def subir_asset(rel, nombre, datos, tipo):
    url = rel["upload_url"].split("{")[0] + "?name=" + nombre
    return gh("POST", url, crudo=datos, tipo=tipo)


def pendiente():
    """La release render-… más vieja que no tiene ni render.mp4, ni fallo.txt, ni tomado.txt."""
    rels = gh("GET", "/releases?per_page=30")
    for r in sorted(rels, key=lambda x: x.get("created_at", "")):
        if not str(r.get("tag_name", "")).startswith("render-"):
            continue
        nombres = {a["name"] for a in r.get("assets", [])}
        if "escena.tar.gz" in nombres and not nombres & {"render.mp4", "fallo.txt", "tomado.txt"}:
            return r
    return None


def renderizar(rel):
    t0 = time.time()
    subir_asset(rel, "tomado.txt", f"PC {datetime.now(timezone.utc):%Y-%m-%dT%H:%M:%SZ}".encode(), "text/plain")
    di(f"tomé {rel['tag_name']}")
    latido("armando " + rel["tag_name"])
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        a = next(x for x in rel["assets"] if x["name"] == "escena.tar.gz")
        # el repo es público: se baja por el enlace directo, sin mandar la llave a otro servidor
        datos = urllib.request.urlopen(a["browser_download_url"], timeout=600).read()
        escena = tmp / "escena"
        escena.mkdir()
        with tarfile.open(fileobj=io.BytesIO(datos), mode="r:gz") as t:
            t.extractall(escena, filter="data")  # sin rutas raras fuera de la carpeta
        env, npx = herramientas()
        v = (escena / "version-hyperframes.txt").read_text().strip() if (escena / "version-hyperframes.txt").exists() else "0.8.61"
        if not all(ch.isalnum() or ch in ".-" for ch in v):
            v = "0.8.61"
        salida = tmp / "render.mp4"
        log = tmp / "render.log"
        base = [npx, "--yes", f"hyperframes@{v}", "render", ".", "--quality", "looks", "--fps", "30", "--workers", "4", "-o", str(salida)]
        with log.open("w", encoding="utf-8") as f:
            rc = subprocess.run(base + ["--browser-gpu"], cwd=escena, env=env, stdout=f, stderr=subprocess.STDOUT).returncode
            if rc or not salida.is_file():
                f.write("\n--- sin --browser-gpu ---\n")
                f.flush()
                rc = subprocess.run(base, cwd=escena, env=env, stdout=f, stderr=subprocess.STDOUT).returncode
        if rc or not salida.is_file():
            subir_asset(rel, "fallo.txt", log.read_bytes()[-20000:], "text/plain")
            di(f"✗ {rel['tag_name']} falló (rc {rc})")
            return
        subir_asset(rel, "tiempos.txt", f"rc 0 en {time.time() - t0:.0f} s en la PC\n".encode(), "text/plain")
        subir_asset(rel, "render.mp4", salida.read_bytes(), "video/mp4")
        di(f"✓ {rel['tag_name']} listo en {time.time() - t0:.0f} s")


def instalar_inicio():
    """Que arranque solo al prender la PC: un acceso en la carpeta Inicio (sin permisos de administrador)."""
    inicio = Path(os.environ.get("APPDATA", "")) / r"Microsoft\Windows\Start Menu\Programs\Startup"
    if not inicio.exists():
        return
    pyw = Path(sys.executable).with_name("pythonw.exe")
    (inicio / "Kresko Ayudante.cmd").write_text(
        f'@echo off\r\nstart "" "{pyw if pyw.exists() else sys.executable}" "{Path(__file__).resolve()}"\r\n', encoding="utf-8")


def main():
    CASA.mkdir(parents=True, exist_ok=True)
    token()
    instalar_inicio()
    di(f"ayudante v{VERSION} en marcha")
    ultimo = 0.0
    while True:
        try:
            if time.time() - ultimo > 60:
                latido()
                ultimo = time.time()
            r = pendiente()
            if r:
                renderizar(r)
                ultimo = 0.0
        except urllib.error.HTTPError as e:
            di(f"GitHub respondió {e.code}" + (" (la llave no sirve: bórrala en .kresko y vuelve a pegarla)" if e.code in (401, 403) else ""))
            time.sleep(120)
        except Exception:  # noqa: BLE001 - el ayudante nunca se cae: anota y sigue
            di("error: " + traceback.format_exc()[-800:])
            time.sleep(60)
        time.sleep(30)


if __name__ == "__main__":
    if "--una-vez" in sys.argv:
        latido()
        print("latido enviado")
    else:
        main()
