"""Retención y de dónde llega la gente (22-dic-2026), con la API de Analytics de YouTube. Solo lee.

    python canal/retencion.py medir  <carpeta gh-pages>   lee YouTube y deja medidas/retencion.json (+ historial)
    python canal/retencion.py pagina <carpeta gh-pages>   arma estado/numeros.html con lo medido
    python canal/retencion.py probar                      prueba interna sin red

Por cada video público de canal/subidas.jsonl (y de canal/episodios/*.json cuando haya episodios):
- vistas, minutos vistos, duración media vista y % medio visto (en un Short puede pasar de 100: lo repiten);
- de dónde llega la gente: Shorts, búsqueda, sugeridos, exploración, externos, listas…;
- la curva de retención (qué parte del video sigue mirando la gente en cada punto) y el punto donde más se va.
Si la llave no tiene permiso de Analytics (falta el permiso «yt-analytics.readonly» o la API está apagada en Google
Cloud), no rompe nada: lo dice en el archivo y en la página, con qué hace falta.
"""
from __future__ import annotations

import html
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://youtubeanalytics.googleapis.com/v2/reports"
DESDE = "2026-11-01"
FUENTES = {  # insightTrafficSourceType -> nombre corto en español
    "SHORTS": "Shorts", "YT_SEARCH": "Búsqueda", "RELATED_VIDEO": "Sugeridos", "SUBSCRIBER": "Suscriptores",
    "BROWSE": "Inicio", "EXT_URL": "Fuera de YouTube", "PLAYLIST": "Listas", "YT_CHANNEL": "Tu canal",
    "NO_LINK_OTHER": "Directo", "END_SCREEN": "Pantalla final", "NOTIFICATION": "Avisos", "YT_OTHER_PAGE": "Otras de YouTube",
    "HASHTAGS": "Hashtags", "SOUND_PAGE": "Sonidos", "VIDEO_REMIXES": "Remix", "CAMPAIGN_CARD": "Campañas",
}


def hoy() -> str:
    return (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")


def lineas(p: Path) -> list[dict]:
    if not p.is_file():
        return []
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()]


def token(idioma: str) -> str:
    datos = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"].strip(),
                                    "client_secret": os.environ["YT_CLIENT_SECRET"].strip(),
                                    "refresh_token": os.environ["YT_REFRESH_" + idioma.upper()].strip(),
                                    "grant_type": "refresh_token"}).encode()
    r = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", datos, timeout=60))
    return r["access_token"]


def informe(tok: str, **q) -> dict:
    q = {"ids": "channel==MINE", "startDate": DESDE, "endDate": hoy(), **q}
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(q), headers={"Authorization": "Bearer " + tok})
    return json.load(urllib.request.urlopen(req, timeout=60))


def filas(resp: dict) -> list[dict]:
    cols = [c["name"] for c in resp.get("columnHeaders", [])]
    return [dict(zip(cols, r)) for r in resp.get("rows", []) or []]


def peor_caida(curva: list[list[float]]) -> dict | None:
    """El tramo donde más gente se va (pura). curva = [[fracción del video 0..1, parte que sigue mirando], ...]."""
    pts = sorted((float(a), float(b)) for a, b in curva if a is not None and b is not None)
    peor = None
    for (a0, b0), (a1, b1) in zip(pts, pts[1:]):
        if a0 < 0.03:          # el primer instante siempre cae (la gente que pasa de largo): se mira aparte
            continue
        caida = b0 - b1
        if peor is None or caida > peor["caida"]:
            peor = {"en": round(a1, 3), "caida": round(caida, 4)}
    return peor


def resumir_fuentes(fs: list[dict]) -> dict:
    """{nombre: % de las vistas} (pura)."""
    tot = sum(float(f.get("views") or 0) for f in fs) or 0
    out = {}
    for f in sorted(fs, key=lambda f: -float(f.get("views") or 0)):
        n = FUENTES.get(f.get("insightTrafficSourceType"), f.get("insightTrafficSourceType") or "Otro")
        out[n] = round(100 * float(f.get("views") or 0) / tot, 1) if tot else 0
    return out


def medir(gh: Path) -> dict:
    subidas = [s for s in lineas(RAIZ / "canal" / "subidas.jsonl") if s.get("ok") and s.get("video")]
    yt = json.loads((gh / "medidas" / "youtube.json").read_text()) if (gh / "medidas" / "youtube.json").is_file() else {}
    publicos = {k for k, v in (yt.get("videos") or {}).items() if v.get("estado") in ("public", "unlisted")}
    por_idioma: dict[str, list[dict]] = {"es": [], "en": []}
    for s in subidas:
        if s.get("idioma") in por_idioma and (not publicos or s["video"] in publicos):
            por_idioma[s["idioma"]].append(s)
    for ep in sorted((RAIZ / "canal" / "episodios").glob("*.json")) if (RAIZ / "canal" / "episodios").is_dir() else []:
        e = json.loads(ep.read_text(encoding="utf-8"))
        if e.get("video") and e.get("idioma", "")[:2] in por_idioma:
            por_idioma[e["idioma"][:2]].append({"video": e["video"], "titulo": e.get("titulo", ""), "nombre": e.get("id"),
                                                "idioma": e["idioma"][:2], "largo": True})
    out = {"fecha": hoy(), "videos": {}, "avisos": []}
    for idioma, lista in por_idioma.items():
        if not lista:
            continue
        try:
            tok = token(idioma)
            base = {f["video"]: f for f in filas(informe(
                tok, dimensions="video", metrics="views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained",
                filters="video==" + ",".join(s["video"] for s in lista[:200]), sort="-views", maxResults=200))}
        except urllib.error.HTTPError as e:
            cuerpo = e.read().decode("utf-8", "replace")[:300]
            que = ("la llave de YouTube no tiene permiso de Analytics: hay que volver a autorizarla con «yt-analytics.readonly»"
                   if e.code in (401, 403) else f"YouTube respondió {e.code}")
            out["avisos"].append(f"{idioma}: {que}")
            continue
        except Exception as e:  # sin red, sin secretos…
            out["avisos"].append(f"{idioma}: no se pudo medir ({type(e).__name__})")
            continue
        for s in lista:
            b = base.get(s["video"])
            if not b:
                continue
            v = {"idioma": idioma, "titulo": s.get("titulo", ""), "nombre": s.get("nombre", ""), "largo": bool(s.get("largo")),
                 "vistas": int(b.get("views") or 0), "minutos": round(float(b.get("estimatedMinutesWatched") or 0), 1),
                 "seg_medios": round(float(b.get("averageViewDuration") or 0), 1),
                 "pct_visto": round(float(b.get("averageViewPercentage") or 0), 1), "subs": int(b.get("subscribersGained") or 0)}
            try:
                v["fuentes"] = resumir_fuentes(filas(informe(tok, dimensions="insightTrafficSourceType", metrics="views",
                                                             filters="video==" + s["video"])))
            except Exception as e:
                v["fuentes_error"] = str(e)[:120]
            try:
                curva = [[f["elapsedVideoTimeRatio"], f["audienceWatchRatio"]] for f in filas(informe(
                    tok, dimensions="elapsedVideoTimeRatio", metrics="audienceWatchRatio", filters="video==" + s["video"]))]
                v["curva"] = curva
                v["peor_caida"] = peor_caida(curva)
            except Exception as e:
                v["curva_error"] = str(e)[:120]
            out["videos"][s["video"]] = v
    return out


# ------------------------------------------------------------------ página
def _sparkline(curva: list, ancho=160, alto=40) -> str:
    pts = sorted((float(a), float(b)) for a, b in curva or [])
    if len(pts) < 2:
        return ""
    tope = max(1.0, max(b for _, b in pts))
    xy = " ".join(f"{a * ancho:.1f},{alto - (b / tope) * alto:.1f}" for a, b in pts)
    return (f'<svg width="{ancho}" height="{alto}" viewBox="0 0 {ancho} {alto}" aria-label="retención">'
            f'<polyline fill="none" stroke="#6b4fd8" stroke-width="2" points="{xy}"/></svg>')


def _seg(x: float) -> str:
    return f"{int(x // 60)}:{int(x % 60):02d}" if x >= 60 else f"{x:.0f} s"


def pagina(datos: dict) -> str:
    vids = sorted((datos.get("videos") or {}).items(), key=lambda kv: (not kv[1].get("largo"), -kv[1].get("vistas", 0)))
    filas_html = []
    for vid, v in vids:
        fu = v.get("fuentes") or {}
        fuentes = ", ".join(f"{k} {p:g} %" for k, p in list(fu.items())[:3]) or "—"
        pc = v.get("peor_caida")
        caida = f"al {pc['en'] * 100:.0f} % se va el {pc['caida'] * 100:.0f} %" if pc else "—"
        filas_html.append(
            "<tr>"
            f"<td>{'🎬 Largo' if v.get('largo') else 'Short'} · {html.escape(v.get('idioma', ''))}</td>"
            f"<td><a href='https://youtube.com/watch?v={html.escape(vid)}'>{html.escape(v.get('titulo') or vid)}</a></td>"
            f"<td>{v.get('vistas', 0):,}</td><td>{v.get('pct_visto', 0):g} %</td><td>{_seg(v.get('seg_medios', 0))}</td>"
            f"<td>{v.get('subs', 0)}</td><td>{html.escape(fuentes)}</td><td>{_sparkline(v.get('curva'))}</td><td>{caida}</td>"
            "</tr>")
    avisos = "".join(f"<p class='aviso'>⚠ {html.escape(a)}</p>" for a in datos.get("avisos") or [])
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Números de los videos</title><style>
body{{font:15px system-ui,sans-serif;margin:16px;color:#1d1b26}} table{{border-collapse:collapse;width:100%}}
td,th{{padding:6px 8px;border-bottom:1px solid #e4e1ee;text-align:left;vertical-align:middle}} th{{font-size:13px;color:#615c74}}
.aviso{{background:#fff3cd;padding:8px 10px;border-radius:6px}} .nota{{color:#615c74;font-size:13px}}
</style></head><body>
<h1>Números de los videos</h1>
<p class="nota">Medido el {html.escape(datos.get('fecha', '?'))}. «% visto»: qué parte del video mira la gente de media (en un Short
puede pasar de 100 porque lo repiten). «Se va»: el punto donde más gente deja de mirar; ahí hay que mejorar.</p>
{avisos}
<table><tr><th>Tipo</th><th>Video</th><th>Vistas</th><th>% visto</th><th>Tiempo medio</th><th>Subs</th><th>De dónde llegan</th>
<th>Retención</th><th>Se va</th></tr>{''.join(filas_html) or '<tr><td colspan=9>Todavía no hay números.</td></tr>'}</table>
</body></html>"""


def probar() -> None:
    curva = [[0.0, 1.0], [0.01, 0.8], [0.25, 0.6], [0.5, 0.55], [0.75, 0.3], [1.0, 0.25]]
    pc = peor_caida(curva)
    assert pc == {"en": 0.75, "caida": 0.25}, pc
    fu = resumir_fuentes([{"insightTrafficSourceType": "SHORTS", "views": 30}, {"insightTrafficSourceType": "RELATED_VIDEO", "views": 70}])
    assert list(fu) == ["Sugeridos", "Shorts"] and fu["Sugeridos"] == 70.0, fu
    h = pagina({"fecha": "2026-12-22", "videos": {"abc": {"idioma": "es", "titulo": "Prueba <b>", "vistas": 10, "pct_visto": 42.5,
                                                         "seg_medios": 75, "subs": 1, "fuentes": fu, "curva": curva, "peor_caida": pc,
                                                         "largo": True}},
                "avisos": ["es: sin permiso"]})
    assert "Prueba &lt;b&gt;" in h and "<polyline" in h and "1:15" in h and "sin permiso" in h and "al 75 %" in h
    assert "Todavía no hay" in pagina({})
    print("retencion: 5/5 ok")


if __name__ == "__main__":
    orden = sys.argv[1] if len(sys.argv) > 1 else "probar"
    if orden == "probar":
        probar()
    elif orden == "medir":
        gh = Path(sys.argv[2])
        d = medir(gh)
        (gh / "medidas").mkdir(exist_ok=True)
        (gh / "medidas" / "retencion.json").write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
        with (gh / "medidas" / "retencion-historial.jsonl").open("a", encoding="utf-8") as f:
            f.write(json.dumps({k: v for k, v in d.items()}, ensure_ascii=False) + "\n")
        print(len(d["videos"]), "videos con retención;", "avisos:", d["avisos"] or "ninguno")
    elif orden == "pagina":
        gh = Path(sys.argv[2])
        datos = json.loads((gh / "medidas" / "retencion.json").read_text(encoding="utf-8"))
        (gh / "estado").mkdir(exist_ok=True)
        (gh / "estado" / "numeros.html").write_text(pagina(datos), encoding="utf-8")
        print("estado/numeros.html listo")
    else:
        sys.exit(__doc__)
