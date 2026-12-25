"""Qué toca hoy: idioma, nicho, idea y dónde se renderiza. Escribe líneas clave=valor para GITHUB_OUTPUT."""
import argparse
import datetime as dt
import json
import os
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
NICHOS = json.loads((AQUI / "nichos.json").read_text(encoding="utf-8"))

a = argparse.ArgumentParser()
for n in ("evento", "cron", "idioma", "idea", "nicho", "render", "carril", "retomar"):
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
    # 7: con un solo carril (canal/fila.json simultaneas: 1) se alterna: si la última fue en español, ahora inglés
    carril = int(o.carril)
    try:
        _f = json.loads((AQUI / "fila.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        _f = {}
    # 4-dic: el modo de render lo manda fila.json («github», «kaggle» o «auto»: Kaggle hasta el tope semanal de horas)
    _modo = (_f.get("render") or "github").strip().lower()
    idioma, render = ("es-MX" if carril % 2 else "en"), (o.render or ("kaggle" if _modo == "kaggle" else "github" if _modo == "github" else "auto"))
    try:
        una = int(json.loads((AQUI / "fila.json").read_text(encoding="utf-8")).get("simultaneas", 6)) == 1
    except (OSError, ValueError):
        una = False
    if o.idioma:
        idioma = o.idioma
    elif una and (AQUI / "registro.jsonl").exists():
        # 4-dic: se alterna según el último video ORIGINAL; las traducciones (nombre «AAAAMMDD-vXXXX-…») no cuentan
        ultimas = [l for l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines()
                   if '"idioma"' in l and not re.search(r'"nombre": "\d{8}-v[0-9a-f]{4}-', l)]
        if ultimas:
            idioma = "es-MX" if json.loads(ultimas[-1]).get("idioma", "es-MX").startswith("en") else "en"
else:
    idioma, render = (o.idioma or "es-MX"), (o.render or "github")

if render == "auto":
    # 4-dic: Kaggle hasta el tope semanal de horas (fila.json: kaggle_horas_semana, 28 de las 30); pasado el tope, GitHub.
    # Las horas se cuentan del registro (campo kaggle_horas de cada video, de los últimos 7 días).
    try:
        _tope = float(json.loads((AQUI / "fila.json").read_text(encoding="utf-8")).get("kaggle_horas_semana", 28))
    except (OSError, ValueError):
        _tope = 28.0
    _horas, _desde = 0.0, dt.datetime.utcnow() - dt.timedelta(days=7)
    if (AQUI / "registro.jsonl").exists():
        for _l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines():
            try:
                _x = json.loads(_l)
                if _x.get("kaggle_horas") and dt.datetime.strptime((_x.get("dia") or _x.get("fecha") or "2000-01-01"), "%Y-%m-%d") >= _desde:
                    _horas += float(_x["kaggle_horas"])
            except (ValueError, TypeError):
                pass
    render = "kaggle" if _horas < _tope else "github"
    print(f"render auto: {_horas:.1f} h de Kaggle en 7 días (tope {_tope:g}) → {render}", file=__import__('sys').stderr)

ideas = json.loads((AQUI / "ideas.json").read_text(encoding="utf-8")) if (AQUI / "ideas.json").exists() else []
idea, nicho = o.idea.strip(), o.nicho.strip()
if not idea:
    for i in ideas:
        if i.get("idioma") in (None, "", idioma, idioma[:2]):
            idea, nicho = i["idea"], nicho or i.get("nicho", "")
            break
# 8-dic: una idea de la COLA que ya es una historia hecha en este idioma no se usa: la fábrica elige otra.
# 10-dic: una idea pedida A MANO sí se usa aunque ya exista: es un rehacer a propósito (antes se descartaba en silencio
# y salía otra historia distinta de la pedida).
_pedida = bool(o.idea.strip())
if idea and _pedida:
    print("idea pedida a mano: se hace esa, aunque ya exista (rehacer)", file=__import__('sys').stderr)
if idea and not _pedida:
    try:
        import temas
        _h = temas.buscar(idea)
        if temas.ya_existe(_h, idioma):
            print(f"idea descartada: «{_h.get('titulo') or _h['id']}» ya existe en {idioma}", file=__import__('sys').stderr)
            idea = ""
    except Exception as _e:  # noqa: BLE001
        print(f"no pude mirar temas.json: {_e}", file=__import__('sys').stderr)
if not nicho and o.carril.strip().isdigit():
    # en cadena: el tema rota con cada historia hecha hoy (y con el carril), para que dos carriles no repitan
    reg = AQUI / "registro.jsonl"
    hechas = sum(1 for l in reg.read_text(encoding="utf-8").splitlines() if f'"{hoy:%Y-%m-%d}"' in l) if reg.exists() else 0
    nicho = NICHOS[(hoy.timetuple().tm_yday + hechas + int(o.carril)) % len(NICHOS)]["nicho"]
    # 8: con los pesos del maestro semanal, el nicho que rinde sale más seguido (sorteo fijo por día y número de historia)
    pesos = json.loads((AQUI / "pesos-nichos.json").read_text(encoding="utf-8")) if (AQUI / "pesos-nichos.json").exists() else {}
    if pesos:
        import random
        w = [float(pesos.get(n["nicho"].split(":")[0], {}).get("peso", 1.0)) for n in NICHOS]
        nicho = random.Random(f"{hoy:%Y%m%d}-{hechas}-{o.carril}").choices(NICHOS, weights=w)[0]["nicho"]
if not nicho:
    nicho = NICHOS[(hoy.timetuple().tm_yday + "ABCD".find(turno or "A")) % len(NICHOS)]["nicho"]   # cada turno, otro tema

slug = re.sub(r"[^a-z0-9]+", "-", (nicho.split(":")[0]).lower())[:24].strip("-")
nombre = (f"{hoy:%Y%m%d-%H%M}-c{o.carril.strip()}-{idioma.lower()}-{slug}" if o.carril.strip().isdigit()
          else f"{hoy:%Y%m%d}-{(turno or 'm').lower()}-{idioma.lower()}-{slug}")
# 25-dic: dos historias sueltas el mismo día salían con el MISMO comienzo de nombre («AAAAMMDD-m-es…»): la segunda pisaba
# el Short de la primera en gh-pages, su paquete no se guardaba y la biblioteca no le ofrecía los decorados de la primera
# (preparar_platos descarta los de «este mismo video» mirando los primeros 13 caracteres del nombre). Si ese comienzo ya
# está en el registro, se cambia la letra (n, o, p…) sin tocar el formato del nombre.
if not o.carril.strip().isdigit():
    try:
        _usados = (AQUI / "registro.jsonl").read_text(encoding="utf-8")
    except OSError:
        _usados = ""
    for _letra in "nopqrstuvwxyz":
        if f'"nombre": "{nombre[:13]}' not in _usados:
            break
        nombre = f"{hoy:%Y%m%d}-{_letra}-{idioma.lower()}-{slug}"
# 7: en cadena y sin idea ni nicho pedidos, primero se termina lo que quedó a medias (su paquete guardado)
retoma = ""
if o.retomar.strip():
    # 17-dic: un pedido pide terminar ESTE paquete (nombre exacto), aunque ya se haya intentado dos veces: es a propósito
    import sys
    import retomar
    nombre = o.retomar.strip()
    if not re.fullmatch(r"\d{8}-\d{4}-c\d-[a-z0-9-]{3,80}", nombre):
        sys.exit("::error title=Nombre de paquete raro::no se retoma")
    art = retomar.artefacto_de(nombre) if os.environ.get("GH_TOKEN") else None
    if not art:
        sys.exit(f"::error title=No encuentro el paquete::{nombre} no está guardado o venció: no empiezo otro video en su lugar")
    retoma = str(art)
    _i = re.search(r"-c\d-(es-mx|es-es|en)-", nombre)
    if _i:
        idioma = {"es-mx": "es-MX", "es-es": "es-ES", "en": "en"}[_i.group(1)]
    previo = next((json.loads(l) for l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines() if f'"{nombre}"' in l), {})
    corto = previo.get("nicho") or ""
    nicho = next((x["nicho"] for x in NICHOS if corto and x["nicho"].startswith(corto)), corto or nicho)
    idea = ""
elif o.carril.strip().isdigit() and not o.idea.strip() and not o.nicho.strip() and os.environ.get("GH_TOKEN"):
    import retomar
    e = retomar.elegir(idioma)
    if e:
        nombre, retoma = e[0], str(e[1])
        previo = next((json.loads(l) for l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines()
                       if f'"{nombre}"' in l), {})
        corto = previo.get("nicho") or ""             # el registro guarda solo el comienzo del nicho
        nicho = next((x["nicho"] for x in NICHOS if corto and x["nicho"].startswith(corto)), corto or nicho)
        idea = ""
limpio = lambda t: t.replace("\n", " ").replace('"', "'")
print(f"nombre={nombre}")
print(f"idioma={idioma}")
print(f"nicho={limpio(nicho)}")
print(f"idea={limpio(idea)}")
print(f"render={render}")
print(f"turno={turno}")
print(f"retoma={retoma}")
print(f"modelo={os.environ.get('FABRICA_MODELO', 'claude-sonnet-5-5')}")
