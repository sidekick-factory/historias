"""Dibujo en paralelo (9-dic-2026). El video se reparte en pedazos que dibujan varias maquinas de GitHub a la vez
(workflow dibujo-pedazo.yml) y despues se pegan. Usa el render distribuido oficial de HyperFrames: cada cuadro se
calcula por su tiempo absoluto, asi que el pegado es cuadro por cuadro exacto (probado: 600 cuadros, las uniones se
mueven igual que en el render entero). Si algo falla, no se rompe nada: el paso de siempre dibuja el video entero.

    python3 canal/paralelo.py probar                                   prueba sin red de la logica
    python3 canal/paralelo.py plan  <carpeta del video> [pedazos]      arma el plan (/tmp/hfplan.tgz) -> GITHUB_OUTPUT
    python3 canal/paralelo.py pegar <carpeta del video> <clave> <n>    pide los pedazos, espera, pega y revisa uniones
    python3 canal/paralelo.py pedazo <clave> <indice> <run origen>     (lo corre dibujo-pedazo.yml) dibuja un pedazo
    python3 canal/paralelo.py repartir <carpeta del video> [pedazos]  (11-dic, fabrica anterior) plan + release + pegar

Los pedazos no escriben en el registro ni usan IA: solo dibujan y devuelven su pedazo (artefacto de 1 dia).
"""
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

AQUI = Path(__file__).resolve().parent
REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
CACHE = Path.home() / ".hfpar"
PLAN_DIR = Path("/tmp/hfplan")
PLAN_TGZ = Path("/tmp/hfplan.tgz")
PEDAZOS = int(os.environ.get("DIBUJO_PEDAZOS", "10"))
ESPERA_MAX_S = int(os.environ.get("DIBUJO_ESPERA_MAX_S", str(55 * 60)))


def di(t):
    print(t, flush=True)


def salida_gh(**kv):
    f = os.environ.get("GITHUB_OUTPUT")
    if f:
        with open(f, "a", encoding="utf-8") as h:
            for k, v in kv.items():
                h.write(f"{k}={v}\n")
    for k, v in kv.items():
        di(f"{k}={v}")


def resumen(t):
    f = os.environ.get("GITHUB_STEP_SUMMARY")
    if f:
        with open(f, "a", encoding="utf-8") as h:
            h.write(t + "\n")


def version_hf(escena: Path) -> str:
    f = escena / "version-hyperframes.txt"
    v = f.read_text().strip() if f.is_file() else "0.8.61"
    return v if all(c.isalnum() or c in ".-" for c in v) else "0.8.61"


def entorno():
    env = dict(os.environ)
    chrome = shutil.which("google-chrome-stable") or shutil.which("google-chrome") or shutil.which("chromium")
    if chrome:
        env.setdefault("HYPERFRAMES_BROWSER_PATH", chrome)
        env.setdefault("PRODUCER_HEADLESS_SHELL_PATH", chrome)
    env.setdefault("NODE_OPTIONS", "--max-old-space-size=6144")
    env["HF_GL_LIBRE"] = "1"   # todas las maquinas usan el mismo GL por software del runner
    env.setdefault("HF_CHUNK_WORKERS", str(max(2, min(4, os.cpu_count() or 2))))  # 4 por maquina de GitHub (antes 2)
    return env


def preparar(version: str) -> Path:
    """Instala @hyperframes/producer (la misma version que el render de siempre) y el script de pedazos."""
    d = CACHE / version
    dist = d / "node_modules" / "@hyperframes" / "producer" / "dist" / "distributed.js"
    if not dist.is_file():
        d.mkdir(parents=True, exist_ok=True)
        (d / "package.json").write_text('{"name":"hfpar","private":true,"type":"module"}')
        r = subprocess.run(["npm", "install", "--no-audit", "--no-fund", f"@hyperframes/producer@{version}"], cwd=d,
                           capture_output=True, text=True)
        if r.returncode or not dist.is_file():
            raise RuntimeError("no pude instalar @hyperframes/producer: " + (r.stdout + r.stderr)[-1500:])
    s = dist.read_text(encoding="utf-8")
    w_viejo = "const chunkWorkerCount = calculateOptimalWorkers(framesInChunk, void 0, cfg);"
    w_nuevo = ("const chunkWorkerCount = calculateOptimalWorkers(framesInChunk, process.env.HF_CHUNK_WORKERS ? "
               "Number(process.env.HF_CHUNK_WORKERS) : void 0, cfg);")
    s0 = dist.read_text(encoding="utf-8")
    if w_viejo in s0:
        dist.write_text(s0.replace(w_viejo, w_nuevo), encoding="utf-8")
    viejo = "if (shouldVerifyWorkerGpu(task.workerId, workerConfig)) {"
    nuevo = 'if (shouldVerifyWorkerGpu(task.workerId, workerConfig) && process.env.HF_GL_LIBRE !== "1") {'
    if viejo in s:
        dist.write_text(s.replace(viejo, nuevo), encoding="utf-8")
    elif nuevo not in s:
        raise RuntimeError("esta version de HyperFrames no tiene el punto esperado (assertSwiftShader): sin paralelo")
    shutil.copy(AQUI / "paralelo_dist.mjs", d / "paralelo_dist.mjs")
    return d


def node(d: Path, *args, timeout=None) -> dict:
    r = subprocess.run(["node", str(d / "paralelo_dist.mjs"), *map(str, args)], cwd=d, env=entorno(),
                       capture_output=True, text=True, timeout=timeout)
    lineas = [x for x in r.stdout.splitlines() if x.startswith("{")]
    if r.returncode or not lineas:
        raise RuntimeError(f"node {args[0]} fallo (rc {r.returncode}): " + (r.stdout + r.stderr)[-2500:])
    return json.loads(lineas[-1])


def gh(*args, check=True) -> str:
    r = subprocess.run(["gh", *args], capture_output=True, text=True)
    if check and r.returncode:
        raise RuntimeError(f"gh {' '.join(args[:3])}: {r.stderr[-800:]}")
    return r.stdout


# --- 1. plan (en la maquina principal) ---
def plan(video: Path, n: int = PEDAZOS) -> int:
    t0 = time.time()
    try:
        escena = video / "escena"
        if not (escena / "index.html").is_file():
            raise RuntimeError(f"{escena} no tiene index.html")
        d = preparar(version_hf(escena))
        if (escena / "package.json").is_file():   # igual que el render de siempre
            subprocess.run(["npm", "install", "--no-audit", "--no-fund"], cwd=escena, env=entorno(), capture_output=True)
        if PLAN_DIR.exists():
            shutil.rmtree(PLAN_DIR)
        p = node(d, "plan", escena, PLAN_DIR, n, timeout=1200)
        subprocess.run(["tar", "czf", str(PLAN_TGZ), "-C", str(PLAN_DIR.parent), PLAN_DIR.name], check=True)
        clave = f"{video.name[:40]}-{os.environ.get('GITHUB_RUN_ID', 'local')}-{os.environ.get('GITHUB_RUN_ATTEMPT', '1')}"
        (video / "renders").mkdir(parents=True, exist_ok=True)
        (video / "renders" / "paralelo-plan.json").write_text(json.dumps(dict(p, clave=clave, segundos=round(time.time() - t0))))
        di(f"plan listo: {p['chunkCount']} pedazos, {PLAN_TGZ.stat().st_size / 1e6:.1f} MB, {time.time() - t0:.0f} s")
        salida_gh(ok="1", clave=clave, n=str(p["chunkCount"]))
    except Exception as e:  # nunca frena el video: el paso de siempre dibuja entero
        di(f"::warning::dibujo en paralelo no disponible ({e}); se dibuja entero como siempre")
        salida_gh(ok="0")
    return 0


# --- 1b. repartir (11-dic): plan + subirlo a la release + pegar, todo en una orden. Lo llama manos.py desde la fabrica
# anterior (el agente pide «render» como siempre). Si algo falla devuelve 1 y el render de siempre dibuja entero.
RELEASE_PLANES = "planes-dibujo"


def repartir(video: Path, n: int = PEDAZOS) -> int:
    t0 = time.time()
    plan(video, n)
    pj = video / "renders" / "paralelo-plan.json"
    if not PLAN_TGZ.is_file() or not pj.is_file():
        return 1
    p = json.loads(pj.read_text())
    clave, n = p["clave"], int(p["chunkCount"])
    try:
        if gh("release", "view", RELEASE_PLANES, "--repo", REPO, check=False).strip() == "":
            gh("release", "create", RELEASE_PLANES, "--repo", REPO, "--prerelease", "--title", "Planes de dibujo",
               "--notes", "Planes que la fabrica anterior reparte entre las maquinas ayudantes (11-dic). Uso interno.", check=False)
        tgz = PLAN_TGZ.with_name(f"plan-{clave}.tgz")
        shutil.copy(PLAN_TGZ, tgz)
        gh("release", "upload", RELEASE_PLANES, str(tgz), "--repo", REPO, "--clobber")
    except RuntimeError as e:
        di(f"::warning::no pude dejar el plan para las ayudantes ({e}); se dibuja entero como siempre")
        return 1
    ok = video / "renders" / ".paralelo-ok"
    if ok.exists():
        ok.unlink()
    pegar(video, clave, n)
    if ok.is_file() and (video / "renders" / "render.mp4").is_file():
        di(f"repartir: listo en {(time.time() - t0) / 60:.1f} min")
        return 0
    return 1


# --- 2. pedir pedazos, esperar, pegar y revisar (en la maquina principal) ---
def _pedir(clave: str, i: int, n: int):
    gh("workflow", "run", "dibujo-pedazo.yml", "--repo", REPO, "--ref", "main", "-f", f"clave={clave}", "-f", f"indice={i}",
       "-f", f"n={n}", "-f", f"origen={os.environ.get('GITHUB_RUN_ID', '')}")


def _corridas(clave: str) -> dict:
    out = gh("run", "list", "--repo", REPO, "--workflow", "dibujo-pedazo.yml", "--limit", "100", "--json",
             "databaseId,displayTitle,status,conclusion", check=False)
    vistos = {}
    for r in json.loads(out or "[]"):
        t = r.get("displayTitle", "")
        if t.startswith(f"Pedazo {clave} "):
            try:
                i = int(t.split()[-1])
            except ValueError:
                continue
            # la mas nueva manda (si se reintento)
            if i not in vistos or r["databaseId"] > vistos[i]["databaseId"]:
                vistos[i] = r
    return vistos


def contar_cuadros(f: Path) -> int:
    r = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries",
                        "stream=nb_read_packets", "-of", "default=nw=1:nk=1", str(f)], capture_output=True, text=True)
    num = "".join(ch for ch in r.stdout.split("\n")[0] if ch.isdigit())
    return int(num or 0)


def _gris(f: Path, i: int) -> bytes:
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-vf", f"select=eq(n\\,{i}),scale=90:160", "-frames:v", "1",
                        "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True)
    return r.stdout


def _dif(a: bytes, b: bytes) -> float:
    if not a or len(a) != len(b):
        return -1.0
    return sum(abs(x - y) for x, y in zip(a, b)) / len(a)


def revisar_uniones(f: Path, cortes: list) -> list:
    """En cada union compara el salto de un cuadro al siguiente con el de sus vecinos. Un salto raro = mala union."""
    malas = []
    for c in cortes:
        g = {k: _gris(f, k) for k in (c - 2, c - 1, c, c + 1)}
        antes, union, despues = _dif(g[c - 2], g[c - 1]), _dif(g[c - 1], g[c]), _dif(g[c], g[c + 1])
        base = max(antes, despues, 0.5)
        if union < 0 or union > 4 * base + 3:
            malas.append({"cuadro": c, "union": round(union, 2), "vecinos": [round(antes, 2), round(despues, 2)]})
    return malas


def _gris_png(f: Path) -> bytes:
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-vf", "scale=90:160", "-frames:v", "1", "-f", "rawvideo",
                        "-pix_fmt", "gray", "-"], capture_output=True)
    return r.stdout


def es_corte_de_toma(escena: Path, c: int, fps: int = 30) -> bool:
    """Una union con salto grande puede ser un cambio de toma que cae justo ahi. Se confirma con dos fotos sueltas,
    dibujadas aparte (cuadro c-1 y cuadro c): si entre ellas tambien hay salto, el salto es del video, no de la union."""
    out = Path("/tmp/hfunion") / str(c)
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    env = entorno()
    env.pop("GEMINI_API_KEY", None)
    ts = f"{(c - 1) / fps:.4f},{c / fps:.4f}"
    subprocess.run(["npx", "--yes", f"hyperframes@{version_hf(escena)}", "snapshot", ".", "--at", ts, "--no-end",
                    "--no-browser-gpu", "--timeout", "120000", "-o", str(out)], cwd=escena, env=env, capture_output=True,
                   timeout=900)
    fotos = sorted(out.rglob("*.png"))
    if len(fotos) < 2:
        return False
    return _dif(_gris_png(fotos[0]), _gris_png(fotos[1])) > 15


def pegar(video: Path, clave: str, n: int) -> int:
    t0 = time.time()
    renders = video / "renders"
    try:
        p = json.loads((renders / "paralelo-plan.json").read_text())
        d = preparar(version_hf(video / "escena"))
        for i in range(n):
            _pedir(clave, i, n)
        di(f"pedidos {n} pedazos a {n} maquinas")
        listos, reintentos = {}, {}
        dl = Path("/tmp/hfpedazos")
        dl.mkdir(exist_ok=True)
        while len(listos) < n:
            if time.time() - t0 > ESPERA_MAX_S:
                raise RuntimeError(f"a los {ESPERA_MAX_S // 60} min faltaban pedazos: {sorted(set(range(n)) - set(listos))}")
            time.sleep(20)
            for i, r in _corridas(clave).items():
                if i in listos or r["status"] != "completed":
                    continue
                if r["conclusion"] == "success":
                    gh("run", "download", str(r["databaseId"]), "--repo", REPO, "-n", f"pedazo-{clave}-{i}", "-D", str(dl / str(i)))
                    archivos = list((dl / str(i)).glob("*.mp4"))
                    if not archivos:
                        raise RuntimeError(f"el pedazo {i} llego vacio")
                    listos[i] = archivos[0]
                    di(f"pedazo {i} listo ({len(listos)}/{n}) a los {time.time() - t0:.0f} s")
                elif reintentos.get(i, 0) < 1:
                    reintentos[i] = reintentos.get(i, 0) + 1
                    di(f"::warning::el pedazo {i} fallo: se pide otra vez")
                    _pedir(clave, i, n)
                else:
                    raise RuntimeError(f"el pedazo {i} fallo dos veces")
        pegado = renders / "render-paralelo.mp4"
        r = node(d, "pegar", Path(p["planDir"]), pegado, *[listos[i] for i in range(n)], timeout=1800)
        # uniones: donde termina cada pedazo
        cuadros = [contar_cuadros(listos[i]) for i in range(n)]
        cortes, acu = [], 0
        for c in cuadros[:-1]:
            acu += c
            cortes.append(acu)
        malas = revisar_uniones(pegado, cortes)
        malas = [m for m in malas if not es_corte_de_toma(video / "escena", m["cuadro"])]
        if malas:
            raise RuntimeError(f"uniones con salto raro: {malas}")
        if r["cuadros"] != sum(cuadros):
            raise RuntimeError(f"cuadros pegados {r['cuadros']} != suma de pedazos {sum(cuadros)}")
        shutil.copy(pegado, renders / "render.mp4")
        (renders / ".paralelo-ok").write_text(json.dumps({"pedazos": n, "minutos": round((time.time() - t0) / 60, 1),
                                                           "uniones": len(cortes), "reintentos": sum(reintentos.values())}))
        msg = (f"Dibujo en paralelo: {n} pedazos, {sum(cuadros)} cuadros, {len(cortes)} uniones revisadas sin saltos, "
               f"{(time.time() - t0) / 60:.1f} min")
        di("✓ " + msg)
        resumen("### " + msg)
        salida_gh(listo="1")
    except Exception as e:
        di(f"::warning::dibujo en paralelo sin terminar ({e}); se dibuja entero como siempre")
        resumen(f"Dibujo en paralelo: no salió ({str(e)[:300]}); se dibujó entero como siempre.")
        salida_gh(listo="0")
    return 0


# --- 3. un pedazo (en cada maquina ayudante) ---
def pedazo(clave: str, i: int, origen: str) -> int:
    t0 = time.time()
    try:
        gh("run", "download", origen, "--repo", REPO, "-n", f"plan-{clave}", "-D", "/tmp/hfplan-dl")
    except RuntimeError:
        # 11-dic: la fabrica anterior dibuja desde dentro del agente (sin paso de artefactos): su plan va a la release
        gh("release", "download", RELEASE_PLANES, "--repo", REPO, "-p", f"plan-{clave}.tgz", "-D", "/tmp/hfplan-dl", "--clobber")
    tgz = next(Path("/tmp/hfplan-dl").glob("*.tgz"))
    if PLAN_DIR.exists():
        shutil.rmtree(PLAN_DIR)
    subprocess.run(["tar", "xzf", str(tgz), "-C", str(PLAN_DIR.parent)], check=True)
    plan_dir = PLAN_DIR
    v = str(json.loads((plan_dir / "plan.json").read_text()).get("producerVersion") or "0.8.61")
    d = preparar(v if all(c.isalnum() or c in ".-" for c in v) else "0.8.61")
    out = Path("/tmp/hfpedazo") / f"pedazo-{i:03d}.mp4"
    out.parent.mkdir(exist_ok=True)
    r = node(d, "pedazo", plan_dir, i, out, timeout=4 * 3600)
    msg = f"Pedazo {i}: {r['cuadros']} cuadros en {(time.time() - t0) / 60:.1f} min ({r.get('modo')}, {r.get('workers')} workers)"
    di("✓ " + msg)
    resumen(msg)
    return 0


def probar() -> int:
    a = bytes([10] * 100)
    b = bytes([12] * 100)
    assert _dif(a, b) == 2.0 and _dif(a, a) == 0.0 and _dif(b"", a) == -1.0
    assert (AQUI / "paralelo_dist.mjs").is_file(), "falta paralelo_dist.mjs"
    assert contar_cuadros(Path("/no/existe.mp4")) == 0
    print("paralelo: pruebas de la logica OK")
    return 0


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        sys.exit(0)
    if a[0] == "probar":
        sys.exit(probar())
    if a[0] == "plan":
        sys.exit(plan(Path(a[1]).resolve(), int(a[2]) if len(a) > 2 else PEDAZOS))
    if a[0] == "pegar":
        sys.exit(pegar(Path(a[1]).resolve(), a[2], int(a[3])))
    if a[0] == "pedazo":
        sys.exit(pedazo(a[1], int(a[2]), a[3]))
    if a[0] == "repartir":
        sys.exit(repartir(Path(a[1]).resolve(), int(a[2]) if len(a) > 2 else PEDAZOS))
    print(__doc__)
    sys.exit(2)
