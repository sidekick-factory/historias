"""Qué toca hoy: idioma, nicho, idea y dónde se renderiza. Escribe líneas clave=valor para GITHUB_OUTPUT."""
import argparse
import datetime as dt
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
NICHOS = json.loads((AQUI / "nichos.json").read_text(encoding="utf-8"))

a = argparse.ArgumentParser()
for n in ("evento", "cron", "idioma", "idea", "nicho", "render", "carril"):
    a.add_argument("--" + n, default="")
o = a.parse_args()

hoy = dt.datetime.now(dt.timezone.utc).replace(tzinfo=None) - dt.timedelta(hours=3)            # día de Argentina
TURNOS = {"3": "A", "5": "A", "9": "B", "11": "B", "15": "C", "17": "C", "21": "D", "23": "D"}
POR_TURNO = {"A": ("es-MX", "github"), "B": ("en", "github"), "C": ("es-MX", "kaggle"), "D": ("en", "kaggle")}
turno = ""
if o.evento == "schedule" and o.cron:
    turno = TURNOS.get(o.cron.split()[1], "A")
    idioma, render = POR_TURNO[turno]
elif o.carril.strip().isdigit():
    # 5: modo en cadena. Carriles impares en español, pares en inglés; el armado va a Kaggle (con GitHub de respaldo)
    carril = int(o.carril)
    idioma, render = ("es-MX" if carril % 2 else "en"), (o.render or "kaggle")
else:
    idioma, render = (o.idioma or "es-MX"), (o.render or "github")

ideas = json.loads((AQUI / "ideas.json").read_text(encoding="utf-8")) if (AQUI / "ideas.json").exists() else []
idea, nicho = o.idea.strip(), o.nicho.strip()
if not idea:
    for i in ideas:
        if i.get("idioma") in (None, "", idioma, idioma[:2]):
            idea, nicho = i["idea"], nicho or i.get("nicho", "")
            break
if not nicho and o.carril.strip().isdigit():
    # en cadena: el tema rota con cada historia hecha hoy (y con el carril), para que dos carriles no repitan
    reg = AQUI / "registro.jsonl"
    hechas = sum(1 for l in reg.read_text(encoding="utf-8").splitlines() if f'"{hoy:%Y-%m-%d}"' in l) if reg.exists() else 0
    nicho = NICHOS[(hoy.timetuple().tm_yday + hechas + int(o.carril)) % len(NICHOS)]["nicho"]
if not nicho:
    nicho = NICHOS[(hoy.timetuple().tm_yday + "ABCD".find(turno or "A")) % len(NICHOS)]["nicho"]   # cada turno, otro tema

slug = re.sub(r"[^a-z0-9]+", "-", (nicho.split(":")[0]).lower())[:24].strip("-")
nombre = (f"{hoy:%Y%m%d-%H%M}-c{o.carril.strip()}-{idioma.lower()}-{slug}" if o.carril.strip().isdigit()
          else f"{hoy:%Y%m%d}-{(turno or 'm').lower()}-{idioma.lower()}-{slug}")
limpio = lambda t: t.replace("\n", " ").replace('"', "'")
print(f"nombre={nombre}")
print(f"idioma={idioma}")
print(f"nicho={limpio(nicho)}")
print(f"idea={limpio(idea)}")
print(f"render={render}")
print(f"turno={turno}")
