"""Cosechador de la biblioteca (6): abre los paquetes guardados de cada video (artefactos «video-*» de las corridas) y
guarda sus piezas reutilizables en biblioteca/:

  biblioteca/platos/<id>.js      cada decorado 3D (platos/*.js de la escena), tal cual
  biblioteca/escenas/<id>.js     el historia.js completo (reparto + planos): sirve de plantilla de escena y de personajes
  biblioteca/fotos/<id>.png      una foto de muestra si el paquete la trae
  biblioteca/indice.json         una ficha por pieza: tipo, origen, etiquetas, estado, usos

Nunca borra ni pisa nada: si una pieza ya está (mismo contenido), solo suma el origen. Todo entra «en prueba»; las de
videos terminados entran «aprobada» si su video fue aprobado (lo decide el maestro, no este script).
"""
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
RAIZ = Path(__file__).resolve().parent.parent
BIB = RAIZ / "biblioteca"


def gh_json(ruta):
    r = subprocess.run(["gh", "api", ruta], capture_output=True, text=True)
    return json.loads(r.stdout or "{}")


def bajar_zip(art_id):
    r = subprocess.run(["gh", "api", f"repos/{REPO}/actions/artifacts/{art_id}/zip"], capture_output=True)
    return r.stdout if r.returncode == 0 else None


def etiquetas_de(nombre, texto):
    base = set(re.findall(r"[a-záéíóúñ]{4,}", nombre.lower().replace("-", " ")))
    piezas = set(re.findall(r"'([a-z_]{4,})'", texto))
    ruido = {"color", "tipo", "medio", "corto", "largo", "izq", "der", "plano", "camara"}
    return sorted((base | piezas) - ruido)[:25]


def hoja(piezas: dict) -> None:
    """8: la hoja de contacto (biblioteca/hoja.html): una tarjeta por pieza con su foto. Es solo para mirar: nada espera por ella."""
    import html
    tarjetas = []
    for pid, f in sorted(piezas.items(), key=lambda kv: (kv[1]["tipo"] != "plato", kv[1]["nombre"])):
        if f["estado"] == "retirada" or f.get("plantilla"):
            continue
        img = f'<img src="{html.escape(Path(f["foto"]).name and "fotos/" + Path(f["foto"]).name)}" loading="lazy">' if f.get("foto") else '<div class="sf">sin foto</div>'
        tarjetas.append(f'<div class="t">{img}<b>{html.escape(f["nombre"])[:42]}</b><i>{f["tipo"]} · {f["estado"]} · usada {len(f.get("usos", []))}</i>'
                        f'<small>{html.escape(", ".join(f["etiquetas"][:8]))}</small></div>')
    cuerpo = "".join(tarjetas) or "<p>Aún no hay piezas.</p>"
    (BIB / "hoja.html").write_text('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">'
        '<title>Biblioteca</title><style>body{font:14px system-ui;margin:16px;background:#111;color:#eee}.g{display:grid;'
        'grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px}.t{background:#1c1c1c;border-radius:10px;padding:8px;'
        'display:flex;flex-direction:column;gap:4px}.t img,.sf{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:6px;'
        'background:#333;display:flex;align-items:center;justify-content:center}i,small{opacity:.7;font-size:12px}</style>'
        f'<h2>Biblioteca de piezas</h2><div class="g">{cuerpo}</div>', encoding="utf-8")


def main():
    BIB.mkdir(exist_ok=True)
    for d in ("platos", "escenas", "fotos"):
        (BIB / d).mkdir(exist_ok=True)
    idx_f = BIB / "indice.json"
    indice = json.loads(idx_f.read_text(encoding="utf-8")) if idx_f.exists() else {"piezas": {}}
    piezas = indice["piezas"]
    hechos = set(indice.get("paquetes_cosechados", []))
    arts = gh_json(f"repos/{REPO}/actions/artifacts?per_page=100").get("artifacts", [])
    nuevos = 0
    # 7: lo que es copia exacta de la plantilla del motor no es una pieza (no se borra: se marca y no sale en el catálogo)
    molde = {hashlib.sha1(t.encode()).hexdigest()[:10] for f in (RAIZ / "base" / "motor" / "plantilla").rglob("*.js")
             for t in {f.read_bytes().decode("utf-8", "replace"), f.read_bytes().decode("utf-8", "replace").replace("\r", "")}}
    for pid, f in piezas.items():
        if pid.rsplit("-", 1)[-1] in molde:
            f["plantilla"] = True
    viejo = indice.get("actualizado", "")
    for a in arts:
        # 7: un video retomado deja otro paquete con el mismo nombre: se cosecha por nombre@id
        clave = f"{a['name']}@{a['id']}"
        if not a["name"].startswith("video-") or a.get("expired") or clave in hechos:
            continue
        if a["name"] in hechos and a.get("created_at", "") <= viejo.replace("Z", ":59Z"):
            continue
        datos = bajar_zip(a["id"])
        if not datos:
            print("no pude bajar", a["name"])
            continue
        video = a["name"][6:]
        z = zipfile.ZipFile(io.BytesIO(datos))
        nombres = z.namelist()
        fotos_v = [n for n in nombres if re.search(r"(snapshots|fotos-banco|previa).*\.(png|jpg)$", n)]
        foto = fotos_v[0] if fotos_v else None
        # 7: qué piezas de la biblioteca usó este video (lo apunta el agente en biblioteca-uso.json)
        for uso in (n for n in nombres if re.search(r"biblioteca-uso(/[^/]+)?\.json$", n)):
            try:
                datos_uso = json.loads(z.read(uso).decode("utf-8", "replace"))
                for u in (datos_uso if isinstance(datos_uso, list) else [datos_uso]):
                    pid_u = Path(str(u.get("pieza", ""))).stem
                    if pid_u in piezas:
                        lista = "fallos" if u.get("como") == "descartada" else "usos"
                        marca = f"{video}: {u.get('motivo', '')}".strip(": ") if lista == "fallos" else video
                        if marca not in piezas[pid_u][lista]:
                            piezas[pid_u][lista].append(marca)
            except (ValueError, AttributeError):
                print("biblioteca-uso.json ilegible en", a["name"])
        for n in nombres:
            m = re.search(r"escena/platos/([^/]+)\.js$", n)
            es_hist = n.endswith("escena/historia.js")
            if not (m or es_hist):
                continue
            txt = z.read(n).decode("utf-8", "replace")
            if len(txt) < 200:
                continue
            h = hashlib.sha1(txt.encode()).hexdigest()[:10]
            if h in molde or hashlib.sha1(txt.replace("\r", "").encode()).hexdigest()[:10] in molde:
                continue
            tipo = "plato" if m else "escena"
            nombre = m.group(1) if m else video
            pid = f"{tipo}-{re.sub(r'[^a-z0-9]+', '-', nombre.lower())[:40]}-{h}"
            dest = BIB / ("platos" if m else "escenas") / f"{pid}.js"
            if pid in piezas:
                if video not in piezas[pid]["origen"]:
                    piezas[pid]["origen"].append(video)
                continue
            dest.write_text(txt, encoding="utf-8")
            ficha = {"tipo": tipo, "nombre": nombre, "archivo": str(dest.relative_to(RAIZ)), "origen": [video],
                     "idioma": "en" if "-en-" in video else "es", "etiquetas": etiquetas_de(nombre + " " + video, txt),
                     "lineas": txt.count("\n"), "estado": "en prueba", "usos": [], "fallos": [],
                     "entro": datetime.now(timezone.utc).strftime("%Y-%m-%d")}
            # 8: la foto de CADA pieza: la que lleva el nombre del plato si existe; si no, la primera del video
            foto_p = next((f for f in fotos_v if re.sub(r"[^a-z0-9]", "", nombre.lower())[:12] in re.sub(r"[^a-z0-9]", "", f.lower())), foto)
            if foto_p and len(z.read(foto_p)) < 600_000:
                fdest = BIB / "fotos" / f"{pid}{Path(foto_p).suffix}"
                fdest.write_bytes(z.read(foto_p))
                ficha["foto"] = str(fdest.relative_to(RAIZ))
            piezas[pid] = ficha
            nuevos += 1
        hechos.add(clave)
    indice["paquetes_cosechados"] = sorted(hechos)
    indice["actualizado"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    idx_f.write_text(json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")
    # catálogo corto para el agente: solo nombre, tipo, etiquetas y archivo (barato de leer)
    lineas = ["# Biblioteca de piezas (leer ANTES de crear un plató o un personaje)", "",
              "Busca aquí por etiquetas. Si hay una pieza parecida, cópiala a escena/platos/ y adáptala en vez de crearla de",
              "cero. Lee solo el archivo de la pieza elegida. Máximo 2 intentos de adaptar; si no encaja, créala nueva.", ""]
    for pid, f in sorted(piezas.items(), key=lambda kv: (kv[1]["tipo"] != "plato", kv[1]["nombre"], kv[0])):
        if f["estado"] == "retirada" or f.get("plantilla"):
            continue
        foto = f" · foto del video `{f['foto']}`" if f.get("foto") else ""
        usado = f" · usada {len(f['usos'])}" if f.get("usos") else ""
        lineas.append(f"- `{f['archivo']}` · {f['tipo']} · {f['nombre']} · {f['estado']}{usado} · "
                      f"{', '.join(f['etiquetas'][:10])}{foto}")
    (BIB / "CATALOGO.md").write_text("\n".join(lineas) + "\n", encoding="utf-8")
    hoja(piezas)
    print(f"{nuevos} piezas nuevas · {len(piezas)} en total · {len(hechos)} paquetes cosechados")


if __name__ == "__main__":
    main()
