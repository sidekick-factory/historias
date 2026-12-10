"""Guarda la biblioteca en la rama sin perder nada (10-dic-2026).

El paso de guardado anterior hacía `git commit -q ... || true` y `git pull --rebase` en silencio: desde el 9-dic no
quedó guardado NINGÚN decorado nuevo (cada uno se pagaba y se perdía al terminar la máquina) y nadie se enteró.
Este programa:
  - parte SIEMPRE de la punta actual de la rama (otra copia de trabajo aparte), no del checkout viejo de la máquina;
  - copia encima lo que cambió aquí, sin borrar nada de lo que ya hay en la rama;
  - catalogo.json se UNE (los platós de los dos lados), no se pisa: si otra vuelta agregó decorados mientras tanto,
    se conservan los suyos y los de esta;
  - si al final no pudo guardar, el paso FALLA a la vista (::error::), en vez de seguir como si nada.

    python3 canal/perillas/guardar.py "<mensaje>" biblioteca/perillas [biblioteca/kits ...]
    python3 canal/perillas/guardar.py probar
"""
import json
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

RAMA = "motor-perillas"


def sh(*args, cwd=None, check=True):
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True)
    if check and r.returncode != 0:
        raise RuntimeError(f"{' '.join(args[:3])}… falló: {(r.stderr or r.stdout).strip()[-400:]}")
    return r


def unir_catalogo(nuestro: Path, suyo: Path) -> dict:
    """Une dos catalogo.json: todos los platós de los dos; si uno está en ambos, gana el de esta vuelta (es el más
    nuevo), pero sus `usos` se suman sin repetir."""
    def leer(p):
        try:
            return json.loads(p.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {"platos": {}}
    a, b = leer(suyo), leer(nuestro)
    out = dict(a)
    platos = dict(a.get("platos") or {})
    for k, v in (b.get("platos") or {}).items():
        if k in platos and isinstance(v, dict) and isinstance(platos[k], dict):
            usos = list(platos[k].get("usos") or [])
            for u in v.get("usos") or []:
                if u not in usos:
                    usos.append(u)
            v = {**platos[k], **v, "usos": usos}
        platos[k] = v
    out.update({k: v for k, v in b.items() if k != "platos"})
    out["platos"] = platos
    return out


def copiar_encima(origen: Path, destino: Path) -> int:
    """Copia todos los archivos de origen sobre destino. No borra nada de destino. Devuelve cuántos copió."""
    n = 0
    for f in origen.rglob("*"):
        if f.is_dir() or ".git" in f.parts or "fotos-banco" in f.parts:
            continue
        rel = f.relative_to(origen)
        d = destino / rel
        if f.name == "catalogo.json":
            continue                                   # se une aparte
        if d.is_file() and d.read_bytes() == f.read_bytes():
            continue
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, d)
        n += 1
    return n


def guardar(mensaje: str, rutas: list, raiz: Path = Path("."), rama: str = RAMA, intentos: int = 5) -> str:
    raiz = raiz.resolve()
    ultimo = ""
    for i in range(intentos):
        tmp = Path(tempfile.mkdtemp(prefix="guardar-"))
        try:
            sh("git", "fetch", "-q", "origin", rama, cwd=raiz)
            sh("git", "worktree", "add", "-q", "-f", "--detach", str(tmp), "FETCH_HEAD", cwd=raiz)
            copiados = 0
            for r in rutas:
                o, d = raiz / r, tmp / r
                if not o.exists():
                    continue
                copiados += copiar_encima(o, d)
                for cat in o.rglob("catalogo.json"):
                    dc = d / cat.relative_to(o)
                    unido = unir_catalogo(cat, dc)
                    dc.parent.mkdir(parents=True, exist_ok=True)
                    nuevo = json.dumps(unido, ensure_ascii=False, indent=1) + "\n"
                    if not dc.is_file() or dc.read_text(encoding="utf-8") != nuevo:
                        dc.write_text(nuevo, encoding="utf-8")
                        copiados += 1
            sh("git", "add", "--", *[r for r in rutas if (tmp / r).exists()], cwd=tmp)
            if sh("git", "diff", "--cached", "--quiet", cwd=tmp, check=False).returncode == 0:
                return "nada nuevo que guardar"
            sh("git", "-c", "user.name=fabrica-bot", "-c", "user.email=fabrica-bot@users.noreply.github.com",
               "commit", "-qm", mensaje, cwd=tmp)
            r = sh("git", "push", "-q", "origin", f"HEAD:{rama}", cwd=tmp, check=False)
            if r.returncode == 0:
                sha = sh("git", "rev-parse", "--short", "HEAD", cwd=tmp).stdout.strip()
                return f"guardado {sha}: {copiados} archivos"
            ultimo = (r.stderr or r.stdout).strip()[-300:]
        except RuntimeError as e:
            ultimo = str(e)
        finally:
            sh("git", "worktree", "remove", "-f", str(tmp), cwd=raiz, check=False)
            shutil.rmtree(tmp, ignore_errors=True)
        time.sleep(4 + 3 * i)                          # otra vuelta empujó a la vez: se reintenta desde la punta nueva
    raise RuntimeError(f"no se pudo guardar después de {intentos} intentos: {ultimo}")


def probar():
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        origen = d / "origen.git"
        sh("git", "init", "-q", "--bare", "-b", RAMA, str(origen))
        sem = d / "semilla"
        sh("git", "clone", "-q", str(origen), str(sem))
        (sem / "biblioteca/perillas/viejo-1").mkdir(parents=True)
        (sem / "biblioteca/perillas/viejo-1/plato.js").write_text("viejo\n")
        (sem / "biblioteca/perillas/catalogo.json").write_text(json.dumps({"platos": {"viejo-1": {"usos": ["a"]}}}))
        sh("git", "-c", "user.name=t", "-c", "user.email=t", "add", "-A", cwd=sem)
        sh("git", "-c", "user.name=t", "-c", "user.email=t", "commit", "-qm", "semilla", cwd=sem)
        sh("git", "push", "-q", "origin", f"HEAD:{RAMA}", cwd=sem)
        # la máquina: checkout SUPERFICIAL de la punta de ese momento
        maq = d / "maquina"
        sh("git", "clone", "-q", "--depth", "1", "--branch", RAMA, f"file://{origen}", str(maq))
        # mientras la máquina trabaja, OTRA vuelta agrega un decorado a la rama
        sh("git", "pull", "-q", cwd=sem)
        (sem / "biblioteca/perillas/otro-2").mkdir()
        (sem / "biblioteca/perillas/otro-2/plato.js").write_text("de otra vuelta\n")
        c = json.loads((sem / "biblioteca/perillas/catalogo.json").read_text())
        c["platos"]["otro-2"] = {"usos": ["x"]}
        (sem / "biblioteca/perillas/catalogo.json").write_text(json.dumps(c))
        sh("git", "-c", "user.name=t", "-c", "user.email=t", "add", "-A", cwd=sem)
        sh("git", "-c", "user.name=t", "-c", "user.email=t", "commit", "-qm", "otra vuelta", cwd=sem)
        sh("git", "push", "-q", "origin", f"HEAD:{RAMA}", cwd=sem)
        # la máquina crea su decorado y usa el viejo
        (maq / "biblioteca/perillas/nuevo-3").mkdir()
        (maq / "biblioteca/perillas/nuevo-3/plato.js").write_text("nuevo de esta vuelta\n")
        c = json.loads((maq / "biblioteca/perillas/catalogo.json").read_text())
        c["platos"]["nuevo-3"] = {"usos": ["y"]}
        c["platos"]["viejo-1"]["usos"].append("y")
        (maq / "biblioteca/perillas/catalogo.json").write_text(json.dumps(c))
        print("  ", guardar("Perillas: prueba", ["biblioteca/perillas"], raiz=maq))
        # comprobar en la rama: estan los tres, y los usos se sumaron
        fin = d / "fin"
        sh("git", "clone", "-q", "--branch", RAMA, str(origen), str(fin))
        assert (fin / "biblioteca/perillas/nuevo-3/plato.js").is_file(), "se perdió el decorado nuevo"
        assert (fin / "biblioteca/perillas/otro-2/plato.js").is_file(), "se borró el de la otra vuelta"
        cat = json.loads((fin / "biblioteca/perillas/catalogo.json").read_text())["platos"]
        assert set(cat) == {"viejo-1", "otro-2", "nuevo-3"}, cat
        assert cat["viejo-1"]["usos"] == ["a", "y"], cat["viejo-1"]
        # sin cambios: no hace commit vacío
        assert guardar("Perillas: nada", ["biblioteca/perillas"], raiz=maq) == "nada nuevo que guardar"
    print("guardar: 6 pruebas ok (punta nueva, otra vuelta a la vez, catálogo unido, nada se borra)")


if __name__ == "__main__":
    if sys.argv[1:2] == ["probar"]:
        probar()
    elif len(sys.argv) >= 3:
        try:
            print(guardar(sys.argv[1], sys.argv[2:]))
        except RuntimeError as e:
            print(f"::error::NO se guardó la biblioteca: {e}")
            sys.exit(1)
    else:
        print(__doc__)
