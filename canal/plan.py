"""Qué toca hoy: idioma, nicho, idea y dónde se renderiza. Escribe líneas clave=valor para GITHUB_OUTPUT."""
import argparse
import datetime as dt
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
NICHOS = json.loads((AQUI / "nichos.json").read_text(encoding="utf-8"))

a = argparse.ArgumentParser()
for n in ("evento", "cron", "idioma", "idea", "nicho", "render"):
    a.add_argument("--" + n, default="")
o = a.parse_args()

hoy = dt.datetime.utcnow() - dt.timedelta(hours=3)            # día de Argentina
if o.evento == "schedule":
    ingles = o.cron.split()[1] == "15" if o.cron else False
    idioma, render = ("en", "kaggle") if ingles else ("es-MX", "github")
else:
    idioma, render = (o.idioma or "es-MX"), (o.render or "github")

ideas = json.loads((AQUI / "ideas.json").read_text(encoding="utf-8")) if (AQUI / "ideas.json").exists() else []
idea, nicho = o.idea.strip(), o.nicho.strip()
if not idea:
    for i in ideas:
        if i.get("idioma") in (None, "", idioma, idioma[:2]):
            idea, nicho = i["idea"], nicho or i.get("nicho", "")
            break
if not nicho:
    nicho = NICHOS[hoy.timetuple().tm_yday % len(NICHOS)]["nicho"]

slug = re.sub(r"[^a-z0-9]+", "-", (nicho.split(":")[0]).lower())[:24].strip("-")
nombre = f"{hoy:%Y%m%d}-{idioma.lower()}-{slug}"
limpio = lambda t: t.replace("\n", " ").replace('"', "'")
print(f"nombre={nombre}")
print(f"idioma={idioma}")
print(f"nicho={limpio(nicho)}")
print(f"idea={limpio(idea)}")
print(f"render={render}")
