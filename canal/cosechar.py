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
    for a in arts:
        if not a["name"].startswith("video-") or a.get("expired") or a["name"] in hechos:
            continue
        datos = bajar_zip(a["id"])
        if not datos:
            print("no pude bajar", a["name"])
            continue
        video = a["name"][6:]
        z = zipfile.ZipFile(io.BytesIO(datos))
        nombres = z.namelist()
        foto = next((n for n in nombres if re.search(r"(snapshots|fotos-banco|previa).*\.(png|jpg)$", n)), None)
        for n in nombres:
            m = re.search(r"escena/platos/([^/]+)\.js$", n)
            es_hist = n.endswith("escena/historia.js")
            if not (m or es_hist):
                continue
            txt = z.read(n).decode("utf-8", "replace")
            if len(txt) < 200:
                continue
            h = hashlib.sha1(txt.encode()).hexdigest()[:10]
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
            if foto:
                fdest = BIB / "fotos" / f"{pid}{Path(foto).suffix}"
                fdest.write_bytes(z.read(foto))
                ficha["foto"] = str(fdest.relative_to(RAIZ))
            piezas[pid] = ficha
            nuevos += 1
        hechos.add(a["name"])
    indice["paquetes_cosechados"] = sorted(hechos)
    indice["actualizado"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    idx_f.write_text(json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")
    # catálogo corto para el agente: solo nombre, tipo, etiquetas y archivo (barato de leer)
    lineas = ["# Biblioteca de piezas (leer ANTES de crear un plató o un personaje)", "",
              "Busca aquí por etiquetas. Si hay una pieza parecida, cópiala a escena/platos/ y adáptala en vez de crearla de",
              "cero. Lee solo el archivo de la pieza elegida. Máximo 2 intentos de adaptar; si no encaja, créala nueva.", ""]
    for pid, f in sorted(piezas.items()):
        if f["estado"] == "retirada":
            continue
        lineas.append(f"- `{f['archivo']}` · {f['tipo']} · {f['nombre']} · {f['estado']} · {', '.join(f['etiquetas'][:10])}")
    (BIB / "CATALOGO.md").write_text("\n".join(lineas) + "\n", encoding="utf-8")
    print(f"{nuevos} piezas nuevas · {len(piezas)} en total · {len(hechos)} paquetes cosechados")


if __name__ == "__main__":
    main()
