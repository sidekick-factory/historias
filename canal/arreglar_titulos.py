"""Cambia en YouTube los títulos de la lista canal/titulos-arreglo.json (1-ene-2027: tres Shorts salieron con
«Under 60 chars?», «Under 60 characters each?» y un crédito de sonido como título). Solo el título: la descripción,
las etiquetas y todo lo demás quedan igual. Cambia el video solo si su título sigue siendo el roto («antes»).
También lo corrige en canal/subidas.jsonl, que es lo que lee Studio.

    python canal/arreglar_titulos.py            # con YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_EN y YT_REFRESH_ES
"""
import json
import os
import sys
import urllib.parse
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
from titulos import valido  # noqa: E402

API = "https://www.googleapis.com/youtube/v3/videos"


def token(idioma):
    datos = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"].strip(),
                                    "client_secret": os.environ["YT_CLIENT_SECRET"].strip(),
                                    "refresh_token": os.environ["YT_REFRESH_" + idioma.upper()].strip(),
                                    "grant_type": "refresh_token"}).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", datos, timeout=60))["access_token"]


def main():
    lista = json.loads((AQUI / "titulos-arreglo.json").read_text(encoding="utf-8"))
    hechos, fallos = {}, 0
    for f in lista:
        vid, nuevo = f["video"], f["titulo"].strip()
        if not valido(nuevo):
            print(f"{vid}: el título nuevo no pasa el control, no lo pongo"); fallos += 1; continue
        try:
            tok = token(f["idioma"])
            h = {"Authorization": "Bearer " + tok}
            r = json.load(urllib.request.urlopen(urllib.request.Request(
                API + "?" + urllib.parse.urlencode({"part": "snippet", "id": vid}), headers=h), timeout=60))
            if not r.get("items"):
                print(f"{vid}: no lo encuentro en el canal"); fallos += 1; continue
            sn = r["items"][0]["snippet"]
            if sn.get("title") == nuevo:
                print(f"{vid}: ya tenía el título bueno"); hechos[vid] = nuevo; continue
            if sn.get("title") != f["antes"]:
                print(f"{vid}: su título ya no es el roto ({sn.get('title')!r}): lo dejo como está")
                if valido(sn.get("title") or ""):
                    hechos[vid] = sn["title"]          # el registro queda igual que YouTube
                continue
            cuerpo = {"id": vid, "snippet": {"title": nuevo, "description": sn.get("description", ""),
                                             "categoryId": sn.get("categoryId", "24"), "tags": sn.get("tags", []),
                                             "defaultLanguage": sn.get("defaultLanguage") or f["idioma"]}}
            req = urllib.request.Request(API + "?part=snippet", data=json.dumps(cuerpo).encode(), method="PUT",
                                         headers={**h, "Content-Type": "application/json"})
            urllib.request.urlopen(req, timeout=60).read()
            print(f"{vid}: título cambiado a «{nuevo}»"); hechos[vid] = nuevo
        except Exception as e:  # noqa: BLE001
            det = e.read().decode()[:300] if hasattr(e, "read") else ""
            print(f"{vid}: no se pudo: {e} {det}".strip()); fallos += 1
    reg = AQUI / "subidas.jsonl"
    if hechos and reg.exists():
        filas = []
        for l in reg.read_text(encoding="utf-8").splitlines():
            if l.strip():
                x = json.loads(l)
                if x.get("video") in hechos:
                    x["titulo"] = hechos[x["video"]]
                filas.append(json.dumps(x, ensure_ascii=False))
        reg.write_text("\n".join(filas) + "\n", encoding="utf-8")
    return 1 if fallos else 0


if __name__ == "__main__":
    sys.exit(main())
