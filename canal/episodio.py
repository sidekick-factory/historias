"""Episodios largos (22-dic-2026): de 6 a 8 historias ya hechas, en horizontal, unidas en un video de 8 a 10 minutos.

La parte cara (guion, decorados, animación) es la de cada historia, que la fábrica ya hace para los Shorts. El episodio
solo vuelve a dibujar cada historia en 16:9 (sin IA) y las une con tarjetas habladas (voz gratis de Edge). Por eso:
- no gasta tu plan de Claude: lo único que gasta son minutos de GitHub, que en este repositorio no se cobran;
- se puede pausar cuando quieras y sigue solo donde quedó: avanza de a una historia y guarda cada una al terminar.

    python canal/episodio.py nuevo <id> <idioma> "<título>" <historia1> <historia2> ...   crea canal/episodios/<id>.json
    python canal/episodio.py estado [id]                       cómo va (o todos)
    python canal/episodio.py pausar <id> | seguir <id>          pausa: no empieza ninguna historia nueva
    python canal/episodio.py siguiente                          (vigía) qué historia toca dibujar: id=… historia=… o nada
    python canal/episodio.py marcar <id> <historia> <estado> [run]   pendiente | dibujando | lista | fallo
    python canal/episodio.py armar <id> <carpeta con las partes> <salida>   tarjetas + partes + sonido parejo + capítulos
    python canal/episodio.py completar <indice.json>           suma historias nuevas del tema a los episodios que las esperan
    python canal/episodio.py publicado <id> <url base>          anota dónde se ve el episodio (vista previa, no YouTube)
    python canal/episodio.py vertical <short.mp4> <salida.mp4>  historia vieja sin paquete: el Short centrado, fondo difuminado
    python canal/episodio.py modo <id> <historia> <modo>        anota cómo se hizo la parte (p. ej. «vertical»)
    python canal/episodio.py enlazar <id>                       pone el enlace al episodio en la descripción de sus Shorts
    python canal/episodio.py calidad <mp4> [segundos esperados]  control de calidad de un video (json)
    python canal/episodio.py probar                              prueba interna

Calidad, porque en un video largo un error cuesta más: cada parte y el episodio entero pasan por el mismo control
(tamaño 1920x1080, que tenga sonido, duración esperada, sin negros ni imagen congelada más de 2 s, volumen parejo).
Lo que no pasa queda en «revisar» y no se sube nada sin tu aprobación.

Material nuevo (22-dic): un episodio puede pedir más historias de las que hay. Guarda «tema», «meta» (cuántas lleva) y
«faltan» (cuántas nuevas espera). Studio pide esas historias a la fábrica como un pedido normal; cuando salen, `completar`
las suma solas al episodio (mismo idioma y tema, hechas después de crear el episodio). Así cada episodio deja Shorts nuevos
y la biblioteca crece. Si a los 3 días no llegaron todas, el episodio sigue con las que tiene (mínimo 2).
"""
from __future__ import annotations

import json
import re
import subprocess
import textwrap
import urllib.request
import sys
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DIR = RAIZ / "canal" / "episodios"
ESTADOS = ("pendiente", "dibujando", "lista", "fallo")
MAX_INTENTOS = 3
ESPERA_NUEVAS_H = 72   # cuánto espera un episodio a sus historias nuevas antes de seguir con las que tiene
VOCES = {"es": "es-MX-JorgeNeural", "en": "en-US-AndrewMultilingualNeural"}
FUENTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
TEXTOS = {
    "es": {"intro": "{titulo}. {k} historias de verdad, y la última es de las mejores. Quédate hasta el final.",
           "puente": "Número {n}.", "fin": "¿Cuál te pareció la más loca? Te leo en los comentarios."},
    "en": {"intro": "{titulo}. {k} true stories, and the last one is one of the best. Stay until the end.",
           "puente": "Number {n}.", "fin": "Which one was the craziest? Tell me in the comments."},
}
# 22-dic: el narrador une una historia con la que viene, nombrándola (así es un programa y no una recopilación)
PUENTES = {
    "es": ["Si eso te sorprendió, espera al número {n}: {t}.", "Ahora vamos con el número {n}: {t}.",
           "Y esto se pone todavía mejor. Número {n}: {t}.", "Agárrate, porque el número {n} es otra cosa: {t}.",
           "Seguimos. Número {n}: {t}.", "Esta no la vas a creer. Número {n}: {t}."],
    "en": ["If that surprised you, wait for number {n}: {t}.", "Now on to number {n}: {t}.",
           "And it only gets better. Number {n}: {t}.", "Hold on, because number {n} is something else: {t}.",
           "Moving on. Number {n}: {t}.", "You won't believe this one. Number {n}: {t}."],
}
ULTIMO = {"es": "Y llegamos al número uno: {t}.", "en": "And here's number one: {t}."}
ENLACE = {"es": "▶ Historia completa y más en el episodio: https://youtu.be/{v}",
          "en": "▶ Watch the full episode: https://youtu.be/{v}"}


def ahora() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def ruta(eid: str) -> Path:
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]{2,60}", eid or ""):
        sys.exit(f"id de episodio no válido: {eid!r} (minúsculas, números y guiones)")
    return DIR / f"{eid}.json"


def leer(eid: str) -> dict:
    p = ruta(eid)
    if not p.is_file():
        sys.exit(f"no existe el episodio {eid}")
    return json.loads(p.read_text(encoding="utf-8"))


def guardar(ep: dict) -> None:
    DIR.mkdir(parents=True, exist_ok=True)
    ep["actualizado"] = ahora()
    ruta(ep["id"]).write_text(json.dumps(ep, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def nuevo(eid: str, idioma: str, titulo: str, historias: list[str]) -> dict:
    if ruta(eid).exists():
        sys.exit(f"el episodio {eid} ya existe")
    if not 1 <= len(historias) <= 12:
        sys.exit("un episodio lleva de 1 a 12 historias ya hechas (y las nuevas que pida)")
    ep = {"id": eid, "idioma": idioma, "titulo": titulo.strip()[:100], "estado": "activo", "creado": ahora(),
          "partes": [{"historia": h, "estado": "pendiente", "intentos": 0, "run": ""} for h in historias]}
    guardar(ep)
    return ep


# ------------------------------------------------------------------ la cola (pura)
COLGADA_H = 6   # una vuelta que murió sin avisar (máquina perdida) deja «dibujando»: pasadas 6 h se vuelve a intentar


def colgada(p: dict, cuando: datetime | None = None) -> bool:
    if p.get("estado") != "dibujando" or not p.get("desde"):
        return False
    t = datetime.strptime(p["desde"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    return ((cuando or datetime.now(timezone.utc)) - t).total_seconds() > COLGADA_H * 3600


def elegir(eps: list[dict], ahora_dt: datetime | None = None) -> tuple[str, str] | None:
    """La próxima historia a dibujar: (episodio, historia), o None. Pura.
    Nunca dos a la vez; un episodio en pausa no empieza nada; una historia que falló 3 veces se salta y avisa."""
    if any(p["estado"] == "dibujando" and not colgada(p, ahora_dt) for e in eps for p in e.get("partes", [])):
        return None
    for e in sorted(eps, key=lambda e: e.get("creado", "")):
        if e.get("estado") != "activo":
            continue
        for p in e.get("partes", []):
            if (p["estado"] in ("pendiente", "fallo") or colgada(p, ahora_dt)) and p.get("intentos", 0) < MAX_INTENTOS:
                return e["id"], p["historia"]
    return None


def resumen(ep: dict) -> str:
    n = {s: sum(1 for p in ep["partes"] if p["estado"] == s) for s in ESTADOS}
    return (f"{ep['id']} · {ep['estado']} · {n['lista']}/{len(ep['partes'])} listas"
            + (f" · dibujando 1" if n["dibujando"] else "") + (f" · {n['fallo']} con fallo" if n["fallo"] else "")
            + (f" · espera {ep['faltan']} nuevas" if ep.get("faltan") else ""))


def todos() -> list[dict]:
    return [json.loads(p.read_text(encoding="utf-8")) for p in sorted(DIR.glob("*.json"))] if DIR.is_dir() else []


def marcar(eid: str, historia: str, estado: str, run: str = "") -> None:
    if estado not in ESTADOS:
        sys.exit(f"estado no válido: {estado}")
    ep = leer(eid)
    for p in ep["partes"]:
        if p["historia"] == historia:
            if estado == "dibujando":
                p["intentos"] = p.get("intentos", 0) + 1
                p["desde"] = ahora()
            p["estado"], p["run"] = estado, run or p.get("run", "")
            break
    else:
        sys.exit(f"{historia} no está en {eid}")
    listo_para_unir(ep)
    guardar(ep)
    print(resumen(ep))


def listo_para_unir(ep: dict) -> bool:
    """Si todas sus partes están listas y no espera historias nuevas, pasa a «partes-listas» (pura)."""
    if ep.get("estado") == "activo" and not ep.get("faltan") and ep.get("partes") \
            and all(p["estado"] == "lista" for p in ep["partes"]):
        ep["estado"] = "partes-listas"
        return True
    return False


# ------------------------------------------------------------------ material nuevo
def _norm(t: str) -> str:
    import unicodedata
    t = unicodedata.normalize("NFD", str(t or "")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def del_tema(nicho: str, tema: str) -> bool:
    """¿La historia (por su nicho) es del tema del episodio? Compara la parte antes de «:» sin tildes (pura)."""
    a, b = _norm(str(nicho).split(":")[0]), _norm(str(tema).split(":")[0])
    return bool(a and b) and (a.startswith(b[:24]) or b.startswith(a[:24]))


def completar(eps: list[dict], indice: list[dict], cuando: datetime | None = None) -> list[str]:
    """Suma a cada episodio que espera historias nuevas las que ya salieron (pura salvo la hora). Devuelve los ids cambiados.
    También pone el título de cada parte (para los capítulos de YouTube)."""
    t = cuando or datetime.now(timezone.utc)
    usadas = {p["historia"] for e in eps for p in e.get("partes", [])}
    titulos = {h.get("nombre"): ((h.get("titulos") or [""])[0] or "") for h in indice or [] if isinstance(h, dict)}
    cambiados = []
    for e in sorted(eps, key=lambda e: e.get("creado", "")):
        antes = json.dumps(e, sort_keys=True)
        for p in e.get("partes", []):
            if not p.get("titulo") and titulos.get(p["historia"]):
                p["titulo"] = titulos[p["historia"]][:90]
        faltan = int(e.get("faltan") or 0)
        if faltan > 0 and e.get("estado") in ("activo", "pausado"):
            lang, desde = str(e.get("idioma", ""))[:2], str(e.get("creado", ""))[:10]
            nuevas = [h for h in indice or [] if isinstance(h, dict) and h.get("ok") and h.get("nombre") not in usadas
                      and str(h.get("idioma", ""))[:2] == lang and str(h.get("fecha", "")) >= desde
                      and del_tema(h.get("nicho", ""), e.get("tema", ""))]
            for h in sorted(nuevas, key=lambda h: h.get("nombre", ""))[:faltan]:
                e["partes"].append({"historia": h["nombre"], "titulo": titulos.get(h["nombre"], "")[:90],
                                    "estado": "pendiente", "intentos": 0, "run": "", "nueva": True})
                usadas.add(h["nombre"])
                faltan -= 1
            hasta = e.get("esperar_hasta")
            if faltan > 0 and hasta and t > datetime.strptime(hasta, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc) \
                    and len(e["partes"]) >= 2:
                e.setdefault("avisos", []).append(f"no llegaron {faltan} historias nuevas a tiempo: sigue con {len(e['partes'])}")
                faltan = 0
            e["faltan"] = faltan
        listo_para_unir(e)
        if json.dumps(e, sort_keys=True) != antes:
            cambiados.append(e["id"])
    return cambiados


# ------------------------------------------------------------------ calidad
def _ff(args: list[str]) -> str:
    r = subprocess.run(args, capture_output=True, text=True)
    return (r.stdout or "") + (r.stderr or "")


def juzgar(info: dict, esperado: float | None = None) -> list[str]:
    """Los problemas de un video a partir de lo medido (pura)."""
    fallos = []
    if (info.get("ancho"), info.get("alto")) != (1920, 1080):
        fallos.append(f"no es 1920x1080 ({info.get('ancho')}x{info.get('alto')})")
    if not info.get("audio"):
        fallos.append("no tiene sonido")
    d = info.get("duracion") or 0
    if esperado and abs(d - esperado) > max(2.0, esperado * 0.03):
        fallos.append(f"dura {d:.1f} s y se esperaban {esperado:.1f} s")
    for t, largo in info.get("negros", []):
        if largo > 2.0:
            fallos.append(f"pantalla negra {largo:.1f} s en {t:.0f} s")
    for t, largo in info.get("congelado", []):
        if largo > 2.0:
            fallos.append(f"imagen congelada {largo:.1f} s en {t:.0f} s")
    v = info.get("volumen_medio")
    if v is not None and not -30 <= v <= -8:
        fallos.append(f"volumen raro ({v:.1f} dB de media)")
    return fallos


def medir(mp4: Path) -> dict:
    j = json.loads(_ff(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(mp4)]).strip() or "{}")
    v = next((s for s in j.get("streams", []) if s.get("codec_type") == "video"), {})
    info = {"ancho": v.get("width"), "alto": v.get("height"), "duracion": float(j.get("format", {}).get("duration") or 0),
            "audio": any(s.get("codec_type") == "audio" for s in j.get("streams", []))}
    log = _ff(["ffmpeg", "-v", "info", "-i", str(mp4), "-vf", "blackdetect=d=0.5:pix_th=0.08,freezedetect=n=0.003:d=2",
               "-af", "volumedetect", "-f", "null", "-"])
    info["negros"] = [(float(a), float(b)) for a, b in re.findall(r"black_start:([\d.]+).*?black_duration:([\d.]+)", log)]
    starts = [float(x) for x in re.findall(r"freeze_start: ([\d.]+)", log)]
    durs = [float(x) for x in re.findall(r"freeze_duration: ([\d.]+)", log)]
    info["congelado"] = list(zip(starts, durs))
    m = re.search(r"mean_volume: (-?[\d.]+) dB", log)
    info["volumen_medio"] = float(m.group(1)) if m else None
    return info


def calidad(mp4: Path, esperado: float | None = None) -> dict:
    info = medir(mp4)
    return {"video": mp4.name, "medido": info, "fallos": juzgar(info, esperado), "ok": not juzgar(info, esperado)}


# ------------------------------------------------------------------ armado
def capitulos(tramos: list[tuple[str, float]]) -> str:
    """Capítulos para la descripción de YouTube (pura): el primero en 0:00, cada uno de 10 s o más."""
    t, out = 0.0, []
    for nombre, dur in tramos:
        m, s = divmod(int(round(t)), 60)
        out.append(f"{m}:{s:02d} {nombre}")
        t += dur
    return "\n".join(out)


def _dur(mp4: Path) -> float:
    return float(_ff(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)]).strip() or 0)


def tarjeta(texto: str, grande: str, voz: str, salida: Path, tmp: Path, fondo: Path | None = None) -> Path:
    """Una tarjeta de 1920x1080 con un número/título grande y una frase dicha por la voz del canal. Con `fondo` (un
    cuadro de la historia que viene), ese cuadro desenfocado y oscurecido va detrás, acercándose despacio."""
    mp3 = tmp / (salida.stem + ".mp3")
    subprocess.run(["edge-tts", "--voice", voz, "--rate", "+8%", "--text", texto, "--write-media", str(mp3)], check=True)
    dur = max(2.2, _dur(mp3) + 0.5)
    txt = tmp / (salida.stem + ".txt")
    txt.write_text(grande, encoding="utf-8")
    # se mueve todo el rato (el fondo cambia de tono y el texto late): una imagen quieta hace que la gente se vaya
    tam = 240 if len(grande) <= 4 else max(56, min(96, int(1750 / (0.6 * len(grande)))))
    vf = ("hue=h=t*25,"
          f"drawtext=fontfile={FUENTE}:textfile={txt}:fontsize={tam}:fontcolor=white:borderw=8:bordercolor=0x1d1b26:"
          "x=(w-text_w)/2:y=(h-text_h)/2")
    if fondo and fondo.is_file():
        base = ["-loop", "1", "-framerate", "30", "-t", f"{dur:.2f}", "-i", str(fondo)]
        cuadros = max(1, int(dur * 30))
        vf = ("scale=1920:1080,zoompan=z='1+0.08*on/" + str(cuadros) + "':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:"
              "s=1920x1080:fps=30,boxblur=18:2,eq=brightness=-0.18:saturation=1.2," + vf.split(",", 1)[1])
    else:
        base = ["-f", "lavfi", "-i", f"color=c=0x6b4fd8:s=1920x1080:r=30:d={dur:.2f}"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", *base, "-i", str(mp3), "-vf", vf, "-af", "apad", "-t", f"{dur:.2f}",
                    "-r", "30", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "48000", "-ac", "2", str(salida)],
                   check=True)
    return salida


# ------------------------------------------------------------------ 22-dic: orden, narrador, avance, miniatura, Short viejo
def retencion_por_nombre(ret: dict) -> dict:
    """{nombre de la historia: % visto del Short} desde medidas/retencion.json (pura)."""
    out = {}
    for v in (ret or {}).get("videos", {}).values():
        if isinstance(v, dict) and v.get("nombre") and isinstance(v.get("pct_visto"), (int, float)) and not v.get("largo"):
            out[v["nombre"]] = max(out.get(v["nombre"], 0), float(v["pct_visto"]))
    return out


def fuerza(partes: list[dict], pct: dict) -> list[dict]:
    """Orden por fuerza (pura): la más vista primero, la segunda al final y el resto de más a menos en el medio.
    Sin ningún dato medido se deja como estaba; una sin dato cuenta como la del medio."""
    if len(partes) < 3 or not any(p["historia"] in pct for p in partes):
        return list(partes)
    vals = sorted(pct[p["historia"]] for p in partes if p["historia"] in pct)
    neutro = vals[(len(vals) - 1) // 2]
    orden = sorted(partes, key=lambda p: -pct.get(p["historia"], neutro))
    return [orden[0]] + orden[2:] + [orden[1]]


def puente(lang: str, n: int, titulo: str, i: int) -> str:
    """La frase del narrador antes de la historia número `n` (pura)."""
    t = re.sub(r"[.!?…\s]+$", "", str(titulo or "").strip())[:70]
    if not t:
        return TEXTOS.get(lang, TEXTOS["en"])["puente"].format(n=n)
    if n == 1:
        return ULTIMO.get(lang, ULTIMO["en"]).format(t=t)
    lista = PUENTES.get(lang, PUENTES["en"])
    return lista[i % len(lista)].format(n=n, t=t)


def avance(partes: list[Path], tmp: Path) -> Path | None:
    """Unos 15 s con un momento de cada una de las 3 primeras historias (las más fuertes), para enganchar desde el inicio."""
    clips = []
    for i, p in enumerate(partes[:3]):
        d = _dur(p)
        if d < 12:
            continue
        c = tmp / f"av-{i}.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{d * 0.42:.2f}", "-t", "5", "-i", str(p), "-vf",
                        "scale=1920:1080,setsar=1,fps=30,fade=t=in:st=0:d=0.25,fade=t=out:st=4.7:d=0.3",
                        "-af", "afade=t=in:st=0:d=0.25,afade=t=out:st=4.7:d=0.3", "-c:v", "libx264", "-crf", "20",
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "48000", "-ac", "2", str(c)], check=True)
        clips.append(c)
    if len(clips) < 2:
        return None
    lista = tmp / "av.txt"
    lista.write_text("".join(f"file '{c.name}'\n" for c in clips), encoding="utf-8")
    sal = tmp / "00-avance.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lista), "-c", "copy", str(sal)],
                   check=True, cwd=tmp)
    return sal


def _puntaje(jpg: Path) -> float:
    """Qué tan llamativo es un cuadro: color + contraste (de ffmpeg signalstats)."""
    o = _ff(["ffmpeg", "-v", "error", "-i", str(jpg), "-vf", "signalstats,metadata=print:file=-", "-f", "null", "-"])
    v = dict(re.findall(r"lavfi\.signalstats\.(SATAVG|YHIGH|YLOW)=([\d.]+)", o))
    try:
        return float(v["SATAVG"]) + (float(v["YHIGH"]) - float(v["YLOW"])) / 2
    except (KeyError, ValueError):
        return 0.0


def miniatura(partes: list[Path], titulo: str, salida: Path, tmp: Path) -> Path:
    """Elige el cuadro más llamativo de las 2 historias más fuertes y le pone el título grande (1280x720)."""
    cands = []
    for i, p in enumerate(partes[:2]):
        d = _dur(p)
        for j, f in enumerate((0.2, 0.35, 0.5, 0.65, 0.8)):
            c = tmp / f"mi-{i}-{j}.jpg"
            r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{d * f:.2f}", "-i", str(p), "-frames:v", "1",
                                "-vf", "scale=1280:720", str(c)])
            if r.returncode == 0 and c.is_file():
                cands.append((_puntaje(c), c))
    if not cands:
        raise RuntimeError("no salió ningún cuadro para la miniatura")
    mejor = max(cands)[1]
    lineas = textwrap.wrap(str(titulo or "").upper(), 20)[:3]
    tam = 96 if len(lineas) <= 2 else 78
    # una línea por drawtext: algunas versiones de ffmpeg dibujan el salto de línea como un cuadradito
    vf = "eq=contrast=1.12:saturation=1.3,drawbox=x=0:y=ih*0.55:w=iw:h=ih*0.45:color=black@0.45:t=fill"
    for k, linea in enumerate(lineas):
        txt = tmp / f"mi-titulo-{k}.txt"
        txt.write_text(linea, encoding="utf-8")
        abajo = 30 + (len(lineas) - 1 - k) * int(tam * 1.2)
        vf += (f",drawtext=fontfile={FUENTE}:textfile={txt}:fontsize={tam}:fontcolor=white:borderw=7:bordercolor=black:"
               f"y_align=font:x=(w-text_w)/2:y=h-{int(tam * 1.2)}-{abajo}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mejor), "-vf", vf, "-frames:v", "1", "-q:v", "2", str(salida)],
                   check=True)
    return salida


def de_vertical(entrada: Path, salida: Path) -> Path:
    """Historia vieja sin paquete: su Short tal cual, centrado sobre su propio fondo difuminado (1920x1080, sin IA)."""
    fc = ("[0:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=28:3,"
          "eq=brightness=-0.16:saturation=1.15[f];[b]scale=-2:1080[c];[f][c]overlay=(W-w)/2:0,fps=30,setsar=1[v]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(entrada), "-filter_complex", fc, "-map", "[v]", "-map", "0:a:0",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "48000",
                    "-ac", "2", "-movflags", "+faststart", str(salida)], check=True)
    return salida


def con_enlace(desc: str, lang: str, video: str) -> str | None:
    """Descripción del Short con el enlace al episodio al final; None si ya lo tiene (pura)."""
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video or ""):
        raise ValueError("id de YouTube inválido")
    if f"youtu.be/{video}" in (desc or ""):
        return None
    linea = ENLACE.get(lang, ENLACE["en"]).format(v=video)
    return ((desc or "").rstrip() + "\n\n" + linea).strip()


def armar(eid: str, partes_dir: Path, salida: Path, retencion: Path | None = None) -> dict:
    ep = leer(eid)
    lang = ep["idioma"][:2]
    voz, tx = VOCES.get(lang, VOCES["en"]), TEXTOS.get(lang, TEXTOS["en"])
    tmp = salida.parent / f"tmp-{eid}"
    tmp.mkdir(parents=True, exist_ok=True)
    # orden por fuerza: lo que más retuvo como Short va primero y la segunda al final
    if retencion and retencion.is_file():
        try:
            ep["partes"] = fuerza(ep["partes"], retencion_por_nombre(json.loads(retencion.read_text(encoding="utf-8"))))
        except (ValueError, KeyError) as e:
            print(f"aviso: no pude ordenar por fuerza ({e})")
    partes = [partes_dir / f"{p['historia']}.mp4" for p in ep["partes"]]
    faltan = [p.name for p in partes if not p.is_file()]
    if faltan:
        sys.exit(f"faltan partes: {', '.join(faltan)}")
    portada = tmp / "00-fondo.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "3", "-i", str(partes[0]), "-frames:v", "1", str(portada)], check=False)
    piezas, tramos = [], []
    av = avance(partes, tmp)
    if av:
        piezas.append(av)
        tramos.append(("Avance" if lang == "es" else "Coming up", _dur(av)))
    intro = tarjeta(tx["intro"].format(titulo=ep["titulo"], k=len(partes)), ep["titulo"], voz, tmp / "00-intro.mp4", tmp, portada)
    piezas.append(intro)
    tramos.append(("Intro", _dur(intro)))
    total = len(partes)
    for i, (p, meta) in enumerate(zip(partes, ep["partes"])):
        n = total - i
        foto = tmp / f"{i + 1:02d}-fondo.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.5", "-i", str(p), "-frames:v", "1", str(foto)], check=False)
        frase = puente(lang, n, meta.get("titulo", ""), i)
        c = tarjeta(frase, f"#{n}", voz, tmp / f"{i + 1:02d}-tarjeta.mp4", tmp, foto)
        piezas += [c, p]
        tramos.append((f"#{n} · {meta.get('titulo') or meta['historia']}", _dur(c) + _dur(p)))
    fin = tarjeta(tx["fin"], "?", voz, tmp / "99-fin.mp4", tmp, portada)
    piezas.append(fin)
    tramos.append(("Final", _dur(fin)))
    entradas = sum((["-i", str(x)] for x in piezas), [])
    n = len(piezas)
    filtro = "".join(f"[{i}:v:0]scale=1920:1080,setsar=1,fps=30[v{i}];[{i}:a:0]aresample=48000,aformat=channel_layouts=stereo[a{i}];"
                     for i in range(n))
    filtro += "".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[v][a0];[a0]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", filtro, "-map", "[v]", "-map", "[a]",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                    "-movflags", "+faststart", str(salida)], check=True)
    # vista previa liviana pero nítida (720p): Studio igual muestra el completo en 1080p
    previa = salida.with_name(salida.stem + "-previa.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(salida), "-vf", "scale=1280:-2", "-c:v", "libx264", "-crf", "26",
                    "-preset", "medium", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(previa)], check=True)
    try:
        miniatura(partes, ep["titulo"], salida.with_suffix(".jpg"), tmp)
    except (RuntimeError, subprocess.CalledProcessError) as e:
        print(f"aviso: miniatura automática no salió ({e})")
    cal = calidad(salida, sum(d for _, d in tramos))
    ep["capitulos"] = capitulos(tramos)
    ep["duracion"] = round(sum(d for _, d in tramos), 1)
    ep["calidad"] = cal
    ep["estado"] = "para-aprobar" if cal["ok"] else "revisar"
    guardar(ep)
    print(json.dumps({"estado": ep["estado"], "duracion": ep["duracion"], "fallos": cal["fallos"]}, ensure_ascii=False))
    print(ep["capitulos"])
    return ep


def enlazar(eid: str) -> dict:
    """Pone en la descripción de cada Short del episodio el enlace al episodio en YouTube. Solo cuando ya está publicado
    (campo «youtube») y Stephano lo pide desde Studio. La API de YouTube no deja tocar el botón de video relacionado de
    los Shorts: lo que sí deja es la descripción."""
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import subir_youtube as sy
    ep = leer(eid)
    vid = ep.get("youtube", "")
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", vid or ""):
        sys.exit("el episodio todavía no está en YouTube (falta su id)")
    lang = ep["idioma"][:2]
    shorts = {}
    for linea in (RAIZ / "canal" / "subidas.jsonl").read_text(encoding="utf-8").splitlines():
        try:
            r = json.loads(linea)
        except ValueError:
            continue
        if r.get("ok") and r.get("video"):
            shorts[r.get("nombre")] = r["video"]
    tok = sy.token(lang)
    hechos, fallos = list(ep.get("enlazados", [])), []
    for p in ep["partes"]:
        sid = shorts.get(p["historia"])
        if not sid or sid in hechos:
            continue
        try:
            q = urllib.request.Request(f"https://www.googleapis.com/youtube/v3/videos?part=snippet&id={sid}",
                                       headers={"Authorization": f"Bearer {tok}"})
            item = json.load(urllib.request.urlopen(q, timeout=60))["items"][0]
            nueva = con_enlace(item["snippet"].get("description", ""), lang, vid)
            if nueva is not None:
                sn = {k: item["snippet"][k] for k in ("title", "categoryId", "tags", "defaultLanguage") if k in item["snippet"]}
                sn["description"] = nueva
                cuerpo = json.dumps({"id": sid, "snippet": sn}).encode()
                q = urllib.request.Request("https://www.googleapis.com/youtube/v3/videos?part=snippet", data=cuerpo, method="PUT",
                                           headers={"Authorization": f"Bearer {tok}", "Content-Type": "application/json"})
                urllib.request.urlopen(q, timeout=60).read()
            hechos.append(sid)
        except Exception as e:  # noqa: BLE001 - se anota y se sigue con el resto
            fallos.append(f"{p['historia']}: {str(e)[:160]}")
    ep["enlazados"] = hechos
    if fallos:
        ep["enlace_fallos"] = fallos
    guardar(ep)
    print(json.dumps({"enlazados": len(hechos), "fallos": fallos}, ensure_ascii=False))
    return ep


# ------------------------------------------------------------------ pruebas
def probar() -> None:
    e1 = {"id": "ep-a", "estado": "activo", "creado": "1", "partes": [{"historia": "h1", "estado": "lista"},
                                                                       {"historia": "h2", "estado": "pendiente"}]}
    e2 = {"id": "ep-b", "estado": "pausado", "creado": "0", "partes": [{"historia": "h3", "estado": "pendiente"}]}
    assert elegir([e1, e2]) == ("ep-a", "h2")                                    # el pausado no empieza nada
    e1["partes"][1]["estado"] = "dibujando"
    assert elegir([e1, e2]) is None                                               # nunca dos a la vez
    e1["partes"][1].update(desde="2026-12-22T00:00:00Z", intentos=1)
    assert elegir([e1], datetime(2026, 12, 22, 3, tzinfo=timezone.utc)) is None    # 3 h dibujando: se espera
    assert elegir([e1], datetime(2026, 12, 22, 7, tzinfo=timezone.utc)) == ("ep-a", "h2")  # 7 h: quedó colgada
    e1["partes"][1].update(estado="fallo", intentos=3)
    assert elegir([e1]) is None                                                   # 3 intentos y se deja
    e1["partes"][1]["intentos"] = 1
    assert elegir([e1]) == ("ep-a", "h2")                                         # un fallo se reintenta
    ok = {"ancho": 1920, "alto": 1080, "audio": True, "duracion": 60.0, "negros": [], "congelado": [], "volumen_medio": -16}
    assert juzgar(ok, 60.5) == []
    malo = dict(ok, alto=1920, audio=False, negros=[(10.0, 3.0)], congelado=[(5.0, 4.2)], volumen_medio=-40)
    f = juzgar(malo, 80)
    assert len(f) == 6, f
    assert capitulos([("Intro", 5.2), ("#2 · A", 64.0), ("#1 · B", 61.0)]) == "0:00 Intro\n0:05 #2 · A\n1:09 #1 · B"
    for malo_id in ("A", "x", "../e", "ep con espacio"):
        try:
            ruta(malo_id)
            raise AssertionError(malo_id)
        except SystemExit:
            pass
    # material nuevo: suma solo del mismo idioma y tema, hechas después de crearlo, y une recién cuando no espera nada
    ind = [{"nombre": "n1", "ok": True, "idioma": "es-MX", "fecha": "2026-12-23", "nicho": "Estafas, timos y trampas: x", "titulos": ["T1"]},
           {"nombre": "n2", "ok": True, "idioma": "en", "fecha": "2026-12-23", "nicho": "Estafas, timos y trampas: x"},
           {"nombre": "n3", "ok": True, "idioma": "es-MX", "fecha": "2026-12-23", "nicho": "Espías y misterios"},
           {"nombre": "n4", "ok": True, "idioma": "es-MX", "fecha": "2026-12-01", "nicho": "Estafas, timos y trampas"},
           {"nombre": "h1", "ok": True, "idioma": "es-MX", "fecha": "2026-12-20", "titulos": ["Vieja"]}]
    e3 = {"id": "ep-c", "idioma": "es-MX", "tema": "Estafas, timos y trampas", "estado": "activo", "creado": "2026-12-22T00:00:00Z",
          "faltan": 2, "esperar_hasta": "2026-12-25T00:00:00Z", "partes": [{"historia": "h1", "estado": "lista"}]}
    assert completar([e3], ind, datetime(2026, 12, 23, tzinfo=timezone.utc)) == ["ep-c"]
    assert [p["historia"] for p in e3["partes"]] == ["h1", "n1"] and e3["faltan"] == 1 and e3["partes"][0]["titulo"] == "Vieja"
    e3["partes"][1]["estado"] = "lista"
    completar([e3], ind, datetime(2026, 12, 23, tzinfo=timezone.utc))
    assert e3["estado"] == "activo"                                               # todavía espera 1 nueva
    completar([e3], ind, datetime(2026, 12, 26, tzinfo=timezone.utc))
    assert e3["faltan"] == 0 and e3["estado"] == "partes-listas" and e3["avisos"]  # pasó la espera: sigue con 2
    assert del_tema("Estafas, timos y trampas de dinero: un engaño", "Estafas, timos y trampas") and not del_tema("Espías", "Estafas")
    # 22-dic: orden por fuerza, narrador y enlace
    ps = [{"historia": x} for x in ("a", "b", "c", "d", "e")]
    assert [p["historia"] for p in fuerza(ps, {"a": 40, "b": 70, "c": 55, "d": 61, "e": 30})] == ["b", "c", "a", "e", "d"]
    assert [p["historia"] for p in fuerza(ps, {})] == ["a", "b", "c", "d", "e"]           # sin datos no toca nada
    assert [p["historia"] for p in fuerza(ps[:2], {"b": 90})] == ["a", "b"]               # con 2 no hay medio
    assert fuerza(ps, {"c": 80, "a": 50})[0]["historia"] == "c"                          # sin dato = la del medio
    assert retencion_por_nombre({"videos": {"x": {"nombre": "h", "pct_visto": 61.1}, "y": {"nombre": "e", "largo": True, "pct_visto": 9}}}) == {"h": 61.1}
    assert puente("es", 1, "El último gran truco!", 3) == "Y llegamos al número uno: El último gran truco."
    assert puente("en", 4, "", 0) == "Number 4." and "número 3" in puente("es", 3, "Algo", 1)
    assert con_enlace("Hola", "es", "abcdefghijk").endswith("https://youtu.be/abcdefghijk")
    assert con_enlace("x https://youtu.be/abcdefghijk", "en", "abcdefghijk") is None
    try:
        con_enlace("", "es", "javascript:x")
        raise AssertionError("id malo")
    except ValueError:
        pass
    print("episodio: 26/26 ok")


if __name__ == "__main__":
    a = sys.argv[1:] or ["probar"]
    if a[0] == "probar":
        probar()
    elif a[0] == "nuevo" and len(a) >= 5:
        print(resumen(nuevo(a[1], a[2], a[3], a[4:])))
    elif a[0] == "estado":
        for e in ([leer(a[1])] if len(a) > 1 else todos()):
            print(resumen(e))
    elif a[0] in ("pausar", "seguir") and len(a) == 2:
        ep = leer(a[1])
        if ep["estado"] in ("activo", "pausado"):
            ep["estado"] = "pausado" if a[0] == "pausar" else "activo"
            guardar(ep)
        print(resumen(ep))
    elif a[0] == "siguiente":
        s = elegir(todos())
        if s:
            print(f"id={s[0]}\nhistoria={s[1]}")
    elif a[0] == "marcar" and len(a) >= 4:
        marcar(a[1], a[2], a[3], a[4] if len(a) > 4 else "")
    elif a[0] == "armar" and len(a) in (4, 5):
        armar(a[1], Path(a[2]), Path(a[3]), Path(a[4]) if len(a) == 5 else None)
    elif a[0] == "vertical" and len(a) == 3:
        de_vertical(Path(a[1]), Path(a[2]))
    elif a[0] == "enlazar" and len(a) == 2:
        enlazar(a[1])
    elif a[0] == "modo" and len(a) == 4:
        ep = leer(a[1])
        for p in ep["partes"]:
            if p["historia"] == a[2]:
                p["modo"] = a[3][:20]
        guardar(ep)
    elif a[0] == "completar" and len(a) == 2:
        eps = todos()
        cambiados = completar(eps, json.loads(Path(a[1]).read_text(encoding="utf-8")))
        for e in eps:
            if e["id"] in cambiados:
                guardar(e)
                print("cambio " + resumen(e))
    elif a[0] == "publicado" and len(a) == 3:
        ep = leer(a[1])
        base = a[2].rstrip("/")
        if not base.startswith("https://github.com/"):
            sys.exit("la dirección tiene que ser de github.com")
        ep.update(video=f"{base}/{ep['id']}.mp4", previa=f"{base}/{ep['id']}-previa.mp4", miniatura=f"{base}/{ep['id']}.jpg")
        guardar(ep)
        print(resumen(ep))
    elif a[0] == "calidad" and len(a) >= 2:
        print(json.dumps(calidad(Path(a[1]), float(a[2]) if len(a) > 2 else None), ensure_ascii=False, indent=1))
    else:
        sys.exit(__doc__)
