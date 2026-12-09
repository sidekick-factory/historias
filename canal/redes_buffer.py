"""Publica por Buffer en TikTok, Instagram y YouTube las historias aprobadas.

- YouTube (8-dic): si Studio dice «YouTube: Público», sale por Buffer (verificado por Google, así queda público).
  También vuelve a publicar en público las que la API propia dejó bloqueadas en privado. Canal en Buffer: el que se
  llame como «Historias con Truco» (español) o «Tricky Tales» (inglés), en cualquiera de las dos cuentas de Buffer.

- Por canal y por día: las que diga Studio (Plan del día, campo `redesPorDia`; sin dato = 1). «Hoy no publicar» también vale aquí.
- Horario: por la mañana (10:00 hora Argentina = 13:00 UTC). Si hoy ya salió la de ese canal, queda para mañana.
- Texto: el que dejó la vista previa de Studio para cada red; si no hay, título + descripción con créditos + hashtags.
- Video: el de la galería (gh-pages); un video que vino desde una carpeta (versión «videos-locales») se junta y se pone en la
  galería primero, porque Buffer necesita un enlace directo.
- Cuentas: español -> Instagram y TikTok historiascontrucotv (Buffer nuevo, BUFFER_TOKEN);
  inglés -> TikTok trickytalesstories (Buffer nuevo) e Instagram trickitalesstories (Buffer original, BUFFER_TOKEN_SIDEKICK).
Lo hecho se anota en canal/redes.jsonl (una línea por publicación) para no repetir nunca.
"""
import base64
import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import plan_studio  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
REG = RAIZ / "canal" / "redes.jsonl"
SUB = RAIZ / "canal" / "subidas.jsonl"
API = "https://api.buffer.com"
HORA_UTC = 13
PROBAR = "probar" in sys.argv[1:]  # muestra lo que haría, sin programar nada
# (idioma, red) -> (secreto con la llave de Buffer, nombre de la cuenta en Buffer)
DESTINOS = {("es", "tiktok"): ("BUFFER_TOKEN", "historiascontrucotv"), ("es", "instagram"): ("BUFFER_TOKEN", "historiascontrucotv"),
            ("en", "tiktok"): ("BUFFER_TOKEN", "trickytalesstories"), ("en", "instagram"): ("BUFFER_TOKEN_SIDEKICK", "trickitalesstories")}
YT_NOMBRES = {"es": ("truco",), "en": ("tricky",)}
TAGS = {"es": "#historias #historiasreales", "en": "#storytime #truestory"}
CREAR = """mutation($input: CreatePostInput!) { createPost(input: $input) { __typename
  ... on PostActionSuccess { post { id dueAt } } ... on MutationError { message } } }"""


def gh(*a):
    return subprocess.run(["gh", *a, "-R", REPO], capture_output=True, text=True, check=True).stdout


def gql(llave, q, v=None):
    req = urllib.request.Request(API, data=json.dumps({"query": q, "variables": v or {}}).encode(),
                                 headers={"Content-Type": "application/json", "Authorization": "Bearer " + llave})
    with urllib.request.urlopen(req, timeout=60) as r:
        out = json.load(r)
    if out.get("errors"):
        raise RuntimeError(json.dumps(out["errors"])[:400])
    return out["data"]


def canales(llave):
    """{(red, cuenta): id} de una cuenta de Buffer."""
    out = {}
    for org in gql(llave, "query { account { organizations { id } } }")["account"]["organizations"]:
        for c in gql(llave, "query($o: OrganizationId!) { channels(input: {organizationId: $o}) { id service name displayName } }", {"o": org["id"]})["channels"]:
            red = str(c["service"]).lower()
            for n in {(c.get("name") or "").lower().lstrip("@"), (c.get("displayName") or "").lower().lstrip("@")}:
                if n:
                    out[(red, n)] = c["id"]
    return out


def canales_youtube():
    """{idioma: (secreto, id)} de los canales de YouTube conectados en Buffer."""
    out = {}
    for sec in ("BUFFER_TOKEN_SIDEKICK", "BUFFER_TOKEN"):
        k = os.environ.get(sec, "").strip()
        if not k:
            continue
        for (red, nombre), cid in canales(k).items():
            if red != "youtube":
                continue
            for idioma, claves in YT_NOMBRES.items():
                if idioma not in out and any(c in nombre for c in claves):
                    out[idioma] = (sec, cid)
    return out


def leer_lineas(p):
    if not p.exists():
        return []
    out = []
    for l in p.read_text(encoding="utf-8").splitlines():
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def textos_red(cuerpo):
    m = re.search(r"<!-- textos-red ([A-Za-z0-9+/=]+) -->", cuerpo or "")
    if not m:
        return {}
    try:
        return json.loads(base64.b64decode(m.group(1)).decode("utf-8"))
    except Exception:
        return {}


def video_local(cuerpo):
    m = re.search(r"<!-- video-local nombre=([\w-]+) partes=(\d+) idioma=(es|en) -->", cuerpo or "")
    return {"nombre": m.group(1), "partes": int(m.group(2)), "idioma": m.group(3)} if m else None


def descripcion(txt):
    lineas, saltar = [], False
    for l in (txt or "").split("\n---\n")[0].splitlines():
        if re.match(r"^\s*(t[ií]tulos?|titles?)\b", l, re.I):
            saltar = True
            continue
        if saltar and (re.match(r"^\s*\d+[.)]\s", l) or not l.strip()):
            if not l.strip():
                saltar = False
            continue
        saltar = False
        if re.match(r"^\s*(DESCRIPCI[ÓO]N|DESCRIPTION|CR[ÉE]DITOS|CREDITS)\s*:?\s*$", l):
            continue  # encabezados del archivo de la fábrica: no van en la publicación
        lineas.append(l)
    return re.sub(r"\n?#Shorts\s*$", "", "\n".join(lineas), flags=re.I).strip()


def texto_para(red, idioma, sub, cuerpo, indice):
    tx = textos_red(cuerpo).get(red) or {}
    if tx.get("texto"):
        return tx["texto"][:2200]
    h = indice.get(sub.get("nombre")) or {}
    txt = subprocess.run(["git", "show", f"origin/gh-pages:historias/{h.get('fecha')}/{h.get('nombre')}.txt"],
                         cwd=RAIZ, capture_output=True, text=True).stdout if h.get("fecha") else ""
    return f"{sub.get('titulo', '')}\n\n{descripcion(txt)}\n\n{TAGS[idioma]}".strip()[:2200]


def url_ok(url):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method="HEAD"), timeout=30) as r:
            return r.status == 200
    except Exception:
        return False


def poner_en_galeria(loc):
    """Junta las partes de un video local y lo deja en gh-pages (historias/locales/NOMBRE.mp4). Devuelve el enlace directo."""
    url = f"https://raw.githubusercontent.com/{REPO}/gh-pages/historias/locales/{loc['nombre']}.mp4"
    if url_ok(url):
        return url
    d = Path(tempfile.mkdtemp())
    subprocess.run(["gh", "release", "download", "videos-locales", "-R", REPO, "-D", str(d), "-p", f"{loc['nombre']}.mp4.parte*"], check=True)
    partes = sorted(d.glob(f"{loc['nombre']}.mp4.parte*"))
    if len(partes) != loc["partes"]:
        raise RuntimeError(f"llegaron {len(partes)} de {loc['partes']} partes")
    w = Path(tempfile.mkdtemp()) / "pages"
    subprocess.run(["git", "worktree", "add", "-f", str(w), "origin/gh-pages"], cwd=RAIZ, check=True, capture_output=True)
    (w / "historias" / "locales").mkdir(parents=True, exist_ok=True)
    with open(w / "historias" / "locales" / f"{loc['nombre']}.mp4", "wb") as f:
        for p in partes:
            f.write(p.read_bytes())
    for c in (["add", "historias/locales"], ["commit", "-qm", f"Video local {loc['nombre']}"], ["push", "-q", "origin", "HEAD:gh-pages"]):
        subprocess.run(["git", *c], cwd=w, check=True)
    return url


def hora_libre(hechas, canal_red):
    """Hoy a las 10 (ARG) si todavía no pasó y no salió nada en ese canal; si no, el próximo día libre a las 10."""
    ahora = dt.datetime.now(dt.timezone.utc) + dt.timedelta(minutes=20)
    dia = ahora.date()
    ocupados = {x.get("dia") for x in hechas if x.get("canal") == canal_red}
    for _ in range(30):
        t = dt.datetime.combine(dia, dt.time(HORA_UTC, 0), dt.timezone.utc)
        if t > ahora and dia.isoformat() not in ocupados:
            return t
        dia += dt.timedelta(days=1)
    return None


def main():
    plan = plan_studio.leer()
    if not plan_studio.publica_hoy(plan):
        print("hoy no se publica (Plan del día de Studio)")
        return
    redes = ["tiktok", "instagram"] if (plan and plan.get("redes")) or PROBAR else []
    if (plan or {}).get("youtube", "publico") == "publico":
        redes.append("youtube")
    if not redes:
        print("TikTok e Instagram apagados y YouTube en privado (Plan del día de Studio): no se programa nada")
        return
    print("redes de hoy:", ", ".join(redes))
    por_dia = 1  # uno por día por canal (lo pidió Stephano)
    hechas = leer_lineas(REG)
    ya = {(str(x.get("issue")), x.get("red")) for x in hechas if x.get("ok")}
    subidas = [s for s in leer_lineas(SUB) if s.get("ok")]
    ultimo = {}
    for s in subidas:
        ultimo[str(s["issue"])] = s
    indice = {x.get("nombre"): x for x in json.loads(subprocess.run(["git", "show", "origin/gh-pages:historias/indice.json"],
                                                                     cwd=RAIZ, capture_output=True, text=True).stdout or "[]")}
    llaves, ids = {}, {}
    for sec in {s for s, _ in DESTINOS.values()}:
        k = os.environ.get(sec, "").strip()
        if not k:
            print(f"falta el secreto {sec}: esas cuentas esperan")
            continue
        llaves[sec] = k
        try:
            ids[sec] = canales(k)
        except Exception as e:
            print(f"Buffer ({sec}) no respondió: {e}")
    yt = {}
    if "youtube" in redes:
        try:
            yt = canales_youtube()
        except Exception as e:
            print("no pude ver los canales de YouTube en Buffer:", e)
        if not yt:
            print("YouTube público: todavía no hay canal de YouTube conectado en Buffer")
    nuevas = []
    # de la más nueva a la más vieja: sale primero lo último que subiste
    # 8-dic: los «otro ángulo» (historia ya hecha en ese idioma) van al final de la fila, nunca se descartan
    try:
        import temas
        _t = temas.leer()
        _otro = lambda s0: temas.es_otro_angulo(s0.get("nombre", ""), _t)
    except Exception:  # noqa: BLE001
        _otro = lambda s0: False
    orden = sorted(ultimo.items(), key=lambda kv: (kv[1].get("dia", ""), int(kv[0])), reverse=True)
    orden = [kv for kv in orden if not _otro(kv[1])] + [kv for kv in orden if _otro(kv[1])]
    for n, s in orden:
        idioma = "en" if s.get("idioma") == "en" else "es"
        if re.match(r"^\s*(sound|sonido|music|m[uú]sica)\s*:", s.get("titulo") or "", re.I):
            continue  # salió con un título roto (una línea de créditos): no se repite en otras redes
        try:
            cuerpo = json.loads(gh("issue", "view", n, "--json", "body"))["body"]
        except Exception:
            cuerpo = ""
        for red in redes:
            if (n, red) in ya:
                continue
            if red == "youtube":
                # las que van por Buffer, y las que la API dejó bloqueadas en privado (se vuelven a subir en público)
                if s.get("via") != "buffer" and s.get("estado") != "privado":
                    continue
                if idioma not in yt:
                    continue
                sec, cid = yt[idioma]
                cuenta = "youtube-" + idioma
            else:
                sec, cuenta = DESTINOS[(idioma, red)]
                cid = ids.get(sec, {}).get((red, cuenta))
            if not cid:
                continue
            canal_red = f"{red}:{cuenta}"
            cuando = hora_libre(hechas + nuevas, canal_red)
            if not cuando or sum(1 for x in hechas + nuevas if x.get("canal") == canal_red and x.get("dia") == cuando.date().isoformat()) >= por_dia:
                continue
            if (cuando.date() - dt.datetime.now(dt.timezone.utc).date()).days > 2:
                continue  # no se llena la cola de Buffer más de 2 días adelante (el plan puede cambiar)
            loc = video_local(cuerpo)
            h = indice.get(s.get("nombre")) or {}
            try:
                video = poner_en_galeria(loc) if loc else f"https://raw.githubusercontent.com/{REPO}/gh-pages/historias/{h.get('fecha')}/{h.get('nombre')}.mp4"
            except Exception as e:
                print(f"#{n}: no pude preparar el video local: {e}")
                continue
            if not url_ok(video):
                print(f"#{n}: el video ya no está en la galería; {red} lo salta")
                nuevas.append({"issue": n, "red": red, "canal": canal_red, "dia": "", "ok": True, "salto": "sin video"})
                continue
            inp = {"text": texto_para(red, idioma, s, cuerpo, indice), "channelId": cid, "schedulingType": "automatic",
                   "mode": "customScheduled", "dueAt": cuando.isoformat().replace("+00:00", "Z"), "assets": {"video": {"url": video}}}
            if red == "instagram":
                inp["metadata"] = {"instagram": {"type": "reel", "shouldShareToFeed": True}}
            if red == "youtube":
                tx = textos_red(cuerpo).get("youtube") or {}
                titulo = (tx.get("titulo") or s.get("titulo") or "")[:100]
                if not tx.get("texto"):
                    inp["text"] = re.sub(r"^" + re.escape(s.get("titulo") or "") + r"\s*", "", inp["text"]).strip() + "\n\n#Shorts"
                inp["metadata"] = {"youtube": {"title": titulo, "categoryId": "24", "type": "short", "madeForKids": False,
                                               "isAiGenerated": True, "notifySubscribers": True}}
            if PROBAR:
                print(f"[prueba] #{n} {red} ({cuenta}) {cuando.isoformat()} video={video}\n{inp['text'][:300]}\n")
                nuevas.append({"issue": n, "red": red, "canal": canal_red, "dia": cuando.date().isoformat(), "ok": True})
                continue
            try:
                r = gql(llaves[sec], CREAR, {"input": inp})["createPost"]
            except Exception as e:
                print(f"#{n} {red}: Buffer no aceptó: {e}")
                continue
            if r.get("__typename") != "PostActionSuccess":
                print(f"#{n} {red}: Buffer no aceptó: {r.get('message')}")
                continue
            nuevas.append({"issue": n, "red": red, "canal": canal_red, "dia": cuando.date().isoformat(), "ok": True,
                           "post": r["post"]["id"], "hora": cuando.isoformat()})
            print(f"#{n}: {red} ({cuenta}) programado para {cuando.isoformat()}")
    if not nuevas or PROBAR:
        print("nada nuevo para TikTok, Instagram ni YouTube" if not nuevas else "prueba: no se programó ni se anotó nada")
        return
    for _ in range(5):
        subprocess.run(["git", "fetch", "-q", "origin", "main"], cwd=RAIZ)
        subprocess.run(["git", "reset", "-q", "--hard", "origin/main"], cwd=RAIZ)
        with REG.open("a", encoding="utf-8") as f:
            for x in nuevas:
                f.write(json.dumps(x, ensure_ascii=False) + "\n")
        subprocess.run(["git", "add", str(REG)], cwd=RAIZ)
        subprocess.run(["git", "-c", "user.name=fabrica-bot", "-c", "user.email=fabrica-bot", "commit", "-qm", "Redes: TikTok, Instagram y YouTube"], cwd=RAIZ)
        if subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=RAIZ).returncode == 0:
            break


if __name__ == "__main__":
    main()
