"""Sube a YouTube las historias que Stephano aprobó (casilla «Aprobar para publicar» marcada en su lista de aprobación).

- Español -> «Historias con Truco» (YT_REFRESH_ES) · Inglés -> «Tricky Tales» (YT_REFRESH_EN).
- Tope de subidas por canal y por día (hora ARG): lo elige Studio (issue «studio», campo `subidas`: un número o «sin tope»;
  sin dato o con error, 4). Lo que pasa el tope espera al día siguiente; un video aprobado con «subir ahora igual» (marca
  <!-- fuera-de-tope --> en su lista) se sube sin aplicarle el tope. Los videos se siguen haciendo siempre.
- Si una subida falla, la lista queda abierta y se reintenta en la próxima pasada; al tercer fallo se marca
  «subida-fallo» para que se vea en Studio y se pueda reintentar con un clic (o a mano desde Actions).
- Nada sin aprobar se sube nunca. Lo subido se anota en canal/subidas.jsonl (lo lee Studio).

    python canal/subir_youtube.py            # todas las aprobadas pendientes
    python canal/subir_youtube.py 12         # solo la lista nº 12 (reintento manual)
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
RAIZ = Path(__file__).resolve().parent.parent
REG = RAIZ / "canal" / "subidas.jsonl"
MAX_DIA = 4  # el de siempre: si Studio no dejó nada o no se puede leer
CANALES = {"es": "YT_REFRESH_ES", "en": "YT_REFRESH_EN"}


def gh(*a):
    r = subprocess.run(["gh", *a, "-R", REPO], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr.strip()[:300])
    return r.stdout


def tope_dia():
    """Tope de subidas por canal y por día que dejó Studio (issue «studio», campo `subidas`). Un número, o None = sin tope.
    Misma regla que Studio (KS.topeNormal). Cualquier duda o error al leer = el de siempre (MAX_DIA): leerlo mal nunca frena la fábrica."""
    try:
        lista = json.loads(gh("issue", "list", "--label", "studio", "--state", "open", "--limit", "1", "--json", "body") or "[]")
        m = re.search(r"```json\s*(\{[\s\S]*?\})\s*```", (lista[0]["body"] if lista else "") or "")
        cfg = (json.loads(m.group(1)).get("subidas") if m else None) or {}
        if cfg.get("modo") == "sin":
            return None
        n = int(float(cfg.get("tope")))
        return n if 1 <= n <= 50 else MAX_DIA
    except Exception:
        return MAX_DIA


def hoy():
    return (datetime.utcnow() - timedelta(hours=3)).strftime("%Y-%m-%d")


def leer_registro():
    if not REG.exists():
        return []
    return [json.loads(l) for l in REG.read_text(encoding="utf-8").splitlines() if l.strip()]


def token(idioma):
    datos = urllib.parse.urlencode({
        "client_id": os.environ["YT_CLIENT_ID"].strip(),
        "client_secret": os.environ["YT_CLIENT_SECRET"].strip(),
        "refresh_token": os.environ[CANALES[idioma]].strip(),
        "grant_type": "refresh_token",
    }).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", datos, timeout=60))["access_token"]


def elegido(cuerpo):
    """El título que Stephano eligió o escribió en Studio: línea «Título elegido: …» en la CABECERA de la lista
    (antes de «<details»). Sin esa línea, o si queda vacía o rara, no hay elegido y se usa el primero propuesto."""
    cab = (cuerpo or "").split("<details", 1)[0]
    m = re.search(r"^Título elegido:[ \t]*(.+?)[ \t]*$", cab, re.M)
    if not m:
        return ""
    t = re.sub(r"[\x00-\x1f\x7f<>]", " ", m.group(1))
    t = re.sub(r"\s+", " ", t).strip()
    return t[:100].strip()


def buen_titulo(titulo, h):
    """1-ene-2027: nunca se publica un título roto (salieron «Under 60 chars?» y un crédito de sonido): si el elegido no
    vale, el siguiente propuesto que sí; si ninguno vale, vacío (el video espera a que se elija uno en Studio)."""
    try:
        from titulos import valido
    except ImportError:
        return titulo
    for t in [titulo] + list((h or {}).get("titulos") or []):
        if t and valido(t):
            return t[:100]
    return ""


def textos_red(cuerpo):
    """Textos por red que deja la vista previa de Studio (comentario <!-- textos-red BASE64 -->). Devuelve los de YouTube o None."""
    m = re.search(r"<!-- textos-red ([A-Za-z0-9+/=]+) -->", cuerpo or "")
    if not m:
        return None
    try:
        import base64
        yt = json.loads(base64.b64decode(m.group(1)).decode("utf-8")).get("youtube") or {}
        t = re.sub(r"\s+", " ", re.sub(r"[\x00-\x1f\x7f<>]", " ", str(yt.get("titulo") or ""))).strip()
        return {"titulo": t, "texto": str(yt.get("texto") or "").strip()}
    except Exception:
        return None


def video_local(cuerpo):
    """Marca que deja Studio cuando el video viaja desde una carpeta: <!-- video-local nombre=X partes=N idioma=es|en -->."""
    m = re.search(r"<!-- video-local nombre=([\w-]+) partes=(\d+) idioma=(es|en) -->", cuerpo or "")
    return {"nombre": m.group(1), "partes": int(m.group(2)), "idioma": m.group(3)} if m else None


def juntar_local(loc, dest):
    """Baja las partes de la versión «videos-locales» y las junta en orden. Si falta alguna, falla (y se reintenta luego)."""
    d = Path(tempfile.mkdtemp())
    subprocess.run(["gh", "release", "download", "videos-locales", "-R", REPO, "-D", str(d), "-p", f"{loc['nombre']}.mp4.parte*"],
                   check=True, capture_output=True, text=True)
    partes = sorted(d.glob(f"{loc['nombre']}.mp4.parte*"))
    if len(partes) != loc["partes"]:
        raise RuntimeError(f"llegaron {len(partes)} de {loc['partes']} partes del video local")
    with open(dest, "wb") as f:
        for p in partes:
            f.write(p.read_bytes())
    if Path(dest).stat().st_size < 100_000:
        raise RuntimeError("el video local quedó demasiado chico")


def descripcion(txt):
    """La descripción del vídeo sin la lista de títulos propuestos y sin el guion; los créditos de música se quedan
    (la licencia CC BY los exige)."""
    desc = txt.split("\n---\n")[0]
    lineas, saltar = [], False
    for l in desc.splitlines():
        if re.match(r"^\s*(t[ií]tulos?|titles?)\b", l, re.I):
            saltar = True
            continue
        if saltar and (re.match(r"^\s*\d+[.)]\s", l) or not l.strip()):
            if not l.strip():
                saltar = False
            continue
        saltar = False
        lineas.append(l)
    return ("\n".join(lineas).strip() + "\n\n#Shorts").strip()[:4900]


def subir(idioma, mp4, titulo, desc):
    tok = token(idioma)
    meta = {
        "snippet": {"title": titulo[:100], "description": desc, "categoryId": "24",
                    "defaultLanguage": "es" if idioma == "es" else "en",
                    "defaultAudioLanguage": "es" if idioma == "es" else "en"},
        # privado: Stephano lo revisa en YouTube y lo pasa a público (y mientras la app no tenga la auditoría de
        # Google, YouTube lo deja privado igual). Contenido hecho con IA: se declara.
        "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True},
    }
    datos = Path(mp4).read_bytes()
    ini = urllib.request.Request(
        "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
        data=json.dumps(meta).encode(), method="POST",
        headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json; charset=UTF-8",
                 "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(len(datos))})
    destino = urllib.request.urlopen(ini, timeout=60).headers["Location"]
    put = urllib.request.Request(destino, data=datos, method="PUT",
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "video/mp4"})
    return json.load(urllib.request.urlopen(put, timeout=600))["id"]


def bajar(url, dest):
    with urllib.request.urlopen(url, timeout=300) as r, open(dest, "wb") as f:
        f.write(r.read())
    if Path(dest).stat().st_size < 100_000:
        raise RuntimeError("el vídeo bajado es demasiado chico (¿no existe?)")


def main():
    solo = sys.argv[1] if len(sys.argv) > 1 else None
    indice = json.loads(subprocess.run(
        ["git", "show", "origin/gh-pages:historias/indice.json"], cwd=RAIZ, capture_output=True, text=True).stdout or "[]")
    por_issue = {str(x.get("issue")): x for x in indice if x.get("issue")}
    # el índice no siempre trae el número de lista: se cruza también por el nombre del registro
    for l in (RAIZ / "canal" / "registro.jsonl").read_text(encoding="utf-8").splitlines():
        r = json.loads(l)
        if r.get("issue") and str(r["issue"]) not in por_issue:
            x = next((i for i in indice if i.get("nombre") == r.get("nombre")), None)
            if x:
                por_issue[str(r["issue"])] = x
    listas = json.loads(gh("issue", "list", "--label", "aprobacion-historias", "--state", "open",
                           "--json", "number,body,labels", "--limit", "100"))
    for nombre_et, color in (("subida-youtube", "1D76DB"), ("subida-fallo", "D93F0B")):
        subprocess.run(["gh", "label", "create", nombre_et, "--color", color, "-R", REPO], capture_output=True)
    registro = leer_registro()
    hechos = {str(r["issue"]) for r in registro if r.get("ok")}
    cambios = False
    tope = tope_dia()
    print("tope de subidas por canal y por día:", "sin tope" if tope is None else tope)
    import plan_studio  # 8-dic: «Hoy no publicar» en Studio: no sube nada hoy (salvo lo marcado «subir ahora igual»)
    sin_publicar = not plan_studio.publica_hoy(plan_studio.leer())
    publico = (plan_studio.leer() or {}).get("youtube", "publico") == "publico"
    yt_buffer = {}
    if publico:
        try:
            import redes_buffer
            yt_buffer = redes_buffer.canales_youtube()
        except Exception as e:
            print("no pude ver los canales de YouTube en Buffer:", e)
        print("YouTube: público por Buffer en", ", ".join(sorted(yt_buffer)) or "ningún idioma (sin canal en Buffer: va privado por la API)")
    if sin_publicar:
        print("hoy no se publica (Plan del día de Studio); solo lo marcado «subir ahora igual»")
    # 8-dic: los «otro ángulo» (historia ya hecha en ese idioma) no se borran: van al final de la fila y solo salen si su
    # historia no se publicó en los últimos 14 días en ese canal.
    try:
        import temas
        _t = temas.leer()
    except Exception:  # noqa: BLE001
        temas, _t = None, {"historias": []}

    def _otro(it):
        h0 = por_issue.get(str(it["number"])) or {}
        return any(l.get("name") == "otro-angulo" for l in it.get("labels") or []) or bool(temas and temas.es_otro_angulo(h0.get("nombre", ""), _t))

    def _historia_reciente(nombre, idioma):
        h1 = temas.historia_de_video(nombre, _t) if temas else None
        if not h1:
            return False
        desde = (datetime.now(timezone.utc) - timedelta(days=14)).strftime("%Y-%m-%d")
        return any(r.get("ok") and r.get("nombre") in h1.get("videos", []) and r.get("idioma") == idioma and (r.get("dia") or "") >= desde
                   for r in registro)

    for it in sorted(listas, key=lambda i: (_otro(i), i["number"])):
        n = str(it["number"])
        if solo and n != solo:
            continue
        if n in hechos:
            continue
        if not re.search(r"- \[[xX]\] Aprobar para publicar", it["body"] or ""):
            continue  # sin su «sí», nunca
        h = por_issue.get(n)
        loc = video_local(it["body"])  # 8-dic: video mandado desde la carpeta de Studio (por partes, versión «videos-locales»)
        if not h and not loc:
            print(f"#{n}: no encuentro su vídeo en el índice; se deja como está")
            continue
        if not h:
            h = {"nombre": loc["nombre"], "idioma": loc["idioma"], "titulos": [], "mp4": None, "fecha": None}
        idioma = "es" if (loc or h)["idioma"].startswith("es") else "en"
        fuera = "<!-- fuera-de-tope -->" in (it["body"] or "")   # Stephano dijo «subir ahora igual» en Studio
        if not fuera and _otro(it) and _historia_reciente(h["nombre"], idioma):
            print(f"#{n}: otro ángulo de una historia publicada hace menos de 14 días en {idioma}; espera al final de la fila")
            continue
        if sin_publicar and not fuera:
            continue
        if tope is not None and not fuera and sum(1 for r in registro if r.get("ok") and r.get("dia") == hoy() and r.get("idioma") == idioma) >= tope:
            print(f"#{n}: el canal {idioma} ya tiene {tope} subidas hoy (tope elegido en Studio); queda para mañana")
            continue
        titulo = elegido(it["body"]) or (h.get("titulos") or [h["nombre"]])[0]
        tx0 = textos_red(it["body"]) or {}  # 11-dic: sin textos de la vista previa de Studio, se usa el titulo de siempre
        if tx0.get("titulo"):
            titulo = tx0["titulo"][:100]
        titulo = buen_titulo(titulo, h)
        if not titulo:
            print(f"#{n}: ningún título propuesto sirve (parecen instrucciones o créditos); se deja para elegirlo en Studio")
            continue
        if publico and yt_buffer.get(idioma):
            # 8-dic: «YouTube: Público» en Studio. La API propia (sin auditoría de Google) deja todo bloqueado en privado;
            # Buffer sí está verificado, así que la sube redes_buffer.py en público, a la hora de siempre.
            r = {"issue": n, "nombre": h["nombre"], "idioma": idioma, "dia": hoy(), "ok": True, "via": "buffer",
                 "url": "", "titulo": titulo, "estado": "publico-buffer"}
            registro.append(r)
            REG.open("a", encoding="utf-8").write(json.dumps(r, ensure_ascii=False) + "\n")
            cambios = True
            print(f"#{n}: aprobado -> sale público en YouTube por Buffer")
            try:
                gh("issue", "comment", n, "--body", "✅ Aprobado: sale **público** en YouTube por Buffer (próximo horario libre, 10:00 hora ARG).")
                gh("issue", "edit", n, "--add-label", "subida-youtube")
                gh("issue", "close", n)
            except RuntimeError as e:
                print(f"#{n}: anotado, pero no pude cerrarlo: {e}")
            continue
        try:
            tmp = Path(tempfile.mkdtemp())
            if loc:
                juntar_local(loc, tmp / "v.mp4")
            else:
                bajar(h["mp4"], tmp / "v.mp4")
            txt = subprocess.run(["git", "show", f"origin/gh-pages:historias/{h['fecha']}/{h['nombre']}.txt"],
                                 cwd=RAIZ, capture_output=True, text=True).stdout if h.get("fecha") else ""
            desc = descripcion(txt)
            tx = textos_red(it["body"])  # 8-dic: lo que Stephano revisó en la vista previa de Studio manda
            if tx:
                titulo = buen_titulo((tx.get("titulo") or titulo)[:100], h) or titulo
                desc = (tx.get("texto") or desc)[:4900]
            vid = subir(idioma, tmp / "v.mp4", titulo, desc)
        except Exception as e:
            det = e.read().decode()[:300] if isinstance(e, urllib.error.HTTPError) else ""
            fallos = sum(1 for r in registro if str(r.get("issue")) == n and not r.get("ok")) + 1
            r = {"issue": n, "nombre": h["nombre"], "idioma": idioma, "dia": hoy(), "ok": False,
                 "error": f"{e} {det}".strip()[:300], "intento": fallos}
            registro.append(r)
            REG.open("a", encoding="utf-8").write(json.dumps(r, ensure_ascii=False) + "\n")
            cambios = True
            print(f"#{n}: FALLÓ la subida (intento {fallos}): {r['error']}")
            if fallos >= 3:
                gh("issue", "edit", n, "--add-label", "subida-fallo")
                gh("issue", "comment", n, "--body",
                   f"⚠️ No se pudo subir a YouTube tras {fallos} intentos: `{r['error'][:200]}`. "
                   "Sigue aprobado: se puede reintentar desde Studio o desde Actions → «Subir a YouTube».")
            continue
        url = f"https://youtube.com/shorts/{vid}"
        r = {"issue": n, "nombre": h["nombre"], "idioma": idioma, "dia": hoy(), "ok": True, "video": vid,
             "url": url, "titulo": titulo, "estado": "privado"}
        registro.append(r)
        REG.open("a", encoding="utf-8").write(json.dumps(r, ensure_ascii=False) + "\n")
        cambios = True
        print(f"#{n}: subido -> {url}")
        try:
            gh("issue", "comment", n, "--body", f"✅ Subido a YouTube (privado por ahora): {url}")
            gh("issue", "edit", n, "--add-label", "subida-youtube")
            gh("issue", "close", n)
        except RuntimeError as e:
            print(f"#{n}: subido, pero no pude anotarlo en la lista: {e}")
    if cambios:
        subprocess.run(["git", "config", "user.name", "fabrica-bot"], cwd=RAIZ)
        subprocess.run(["git", "config", "user.email", "fabrica-bot"], cwd=RAIZ)
        # Dos pasadas seguidas agregan líneas al final del mismo archivo y el rebase choca (así se perdió la #1
        # el 2-dic). Por eso: se guardan las líneas nuevas, se toma lo último de main y se vuelven a agregar.
        base = subprocess.run(["git", "show", "HEAD:canal/subidas.jsonl"], cwd=RAIZ, capture_output=True, text=True).stdout.splitlines()
        mias = [l for l in REG.read_text(encoding="utf-8").splitlines() if l.strip() and l not in base]
        for _ in range(5):
            subprocess.run(["git", "fetch", "-q", "origin", "main"], cwd=RAIZ)
            subprocess.run(["git", "reset", "-q", "--hard", "origin/main"], cwd=RAIZ)
            hay = REG.read_text(encoding="utf-8").splitlines() if REG.exists() else []
            faltan = [l for l in mias if l not in hay]
            if not faltan:
                break
            with REG.open("a", encoding="utf-8") as f:
                if hay and not REG.read_text(encoding="utf-8").endswith("\n"):
                    f.write("\n")
                f.write("\n".join(faltan) + "\n")
            subprocess.run(["git", "add", str(REG)], cwd=RAIZ)
            subprocess.run(["git", "commit", "-q", "-m", "Subidas a YouTube"], cwd=RAIZ)
            if subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=RAIZ).returncode == 0:
                break
            time.sleep(5)


if __name__ == "__main__":
    main()
