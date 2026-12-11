"""El conversor de idioma (4-dic-2026): de un video terminado a su versión en el otro idioma, sin el agente caro.

    python canal/convertir.py traer   <origen> <nuevo> <idioma> <carpeta>   # baja el paquete «video-<origen>» y lo prepara
    python canal/convertir.py adaptar <carpeta> <idioma>                    # guion adaptado frase por frase + mensaje del cierre
    python canal/convertir.py cierre  <carpeta> <idioma>                    # revisa el cierre (topes del revisor) y, si hace falta, lo reescribe una vez
    python canal/convertir.py atar    <carpeta>                             # después de voz.py: vuelve a atar escenas y sonido a las palabras nuevas
    python canal/convertir.py letreros <carpeta> <idioma>                   # 11-dic: traduce los letreros de los decorados (TRAIDOR -> TRAITOR)
    python canal/convertir.py probar                                        # prueba interna de la lógica (sin red)

Idea: cada escena del video (`escena/actos/*.js`) y cada efecto de sonido (`sonido.json`) están atados a las PALABRAS del guion
(«p12» = la palabra 12 de `palabras.json`). El guion del otro idioma tiene otras palabras. Así que:
  1. el guion se adapta línea por línea (la línea k nueva cuenta lo mismo que la línea k vieja: misma escena, mismo cierre);
  2. la voz nueva (voz.py, Edge TTS) da su propio `palabras.json`;
  3. cada «pN» viejo se cambia por la palabra que ocupa el mismo lugar dentro de la misma frase en el idioma nuevo.
Lo demás (render, mezcla, control de calidad, publicación) es lo de siempre. Nunca toca el video original.
"""
from __future__ import annotations

import bisect
import json
import os
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))

IDIOMAS = {"es-MX": ("español de Latinoamérica (neutro, que se oiga natural en México)", "Español"),
           "es-ES": ("español de España", "Español"),
           "en": ("inglés estadounidense (natural, de calle)", "English")}
TOPE = 65.0          # tope blando de duración (s)
PPS = 3.7            # palabras por segundo de la casa
MODELO = os.environ.get("CONVERTIR_MODELO", "claude-sonnet-5-5")


# ------------------------------------------------------------------ utilidades
def _norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s.lower())
    return re.sub(r"[\W_]+", "", "".join(c for c in s if not unicodedata.combining(c)))


def _leer(p: Path) -> str:
    return p.read_text(encoding="utf-8") if p.is_file() else ""


def lineas_de(texto: str) -> list[str]:
    return [l.strip() for l in texto.splitlines() if l.strip()]


def limites(lineas: list[str], palabras: list[dict]) -> list[tuple[int, int]]:
    """Para cada línea del guion, el tramo [a, b) de palabras de `palabras.json` que la dicen (por cuántas letras suma cada una)."""
    acum, tot = [], 0
    for p in palabras:
        tot += len(_norm(p["texto"]))
        acum.append(tot)
    tl = [len(_norm(l)) for l in lineas]
    S = sum(tl)
    if not palabras or not S or not tot:
        raise ValueError("no hay con qué alinear")
    esc = tot / S
    out, a, c = [], 0, 0.0
    for k, t in enumerate(tl):
        c += t * esc
        if k == len(tl) - 1:
            b = len(palabras)
        else:
            i = bisect.bisect_left(acum, c)
            cand = [j for j in (i - 1, i) if 0 <= j < len(acum)]
            j = min(cand, key=lambda x: abs(acum[x] - c)) if cand else len(acum) - 1
            b = max(a + 1, min(j + 1, len(palabras) - (len(tl) - 1 - k)))
        out.append((a, b))
        a = b
    return out


def mapa_palabras(viejas: list[tuple[int, int]], nuevas: list[tuple[int, int]]):
    """f(i_viejo) -> i_nuevo: misma frase, mismo lugar relativo dentro de ella."""
    def f(i: int) -> int:
        for (a, b), (c, d) in zip(viejas, nuevas):
            if a <= i < b:
                n, m = b - a, d - c
                return c + min(m - 1, int((i - a) / n * m))
        return nuevas[-1][1] - 1 if i >= viejas[-1][1] else 0
    return f


REF = re.compile(r"""(['"])p(\d+)(f?)((?:\+[0-9.]+)?)\1""")


def reatar_texto(js: str, f) -> tuple[str, int]:
    n = [0]

    def sub(m):
        n[0] += 1
        return f"{m.group(1)}p{f(int(m.group(2)))}{m.group(3)}{m.group(4)}{m.group(1)}"
    return REF.sub(sub, js), n[0]


# ------------------------------------------------------------------ nombre
def nombre(origen: str, idioma: str) -> None:
    """Imprime nombre=… y nicho=… para el video convertido (el nombre es único por origen e idioma)."""
    import datetime as dt
    import hashlib
    hoy = dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=3)
    m = re.match(r"\d{8}(?:-\d{4})?-(?:c\d|[a-z])?-?(?:es-mx|es-es|en)-(.+)$", origen)
    slug = (m.group(1) if m else origen[-24:]).strip("-")
    h = hashlib.sha1(origen.encode()).hexdigest()[:4]
    nicho = ""
    reg = AQUI / "registro.jsonl"
    for l in (_leer(reg).splitlines()):
        try:
            x = json.loads(l)
        except ValueError:
            continue
        if x.get("nombre") == origen and x.get("nicho"):
            nicho = x["nicho"]
    print(f"nombre={hoy:%Y%m%d}-v{h}-{idioma.lower()}-{slug}")
    print("nicho=" + nicho.replace("\n", " "))


# ------------------------------------------------------------------ traer
def traer(origen: str, nuevo: str, idioma: str, carpeta: str) -> None:
    import retomar
    arts = retomar.gh_json(f"repos/{retomar.REPO}/actions/artifacts?name=video-{origen}&per_page=10").get("artifacts", [])
    vivos = [a for a in arts if not a.get("expired")]
    if not vivos:
        sys.exit(f"no hay paquete vivo «video-{origen}» (los paquetes duran 7 días)")
    art = max(vivos, key=lambda a: a["created_at"])["id"]
    v = Path(carpeta)
    retomar.traer(str(art), carpeta)
    ori = v / "origen"
    ori.mkdir(exist_ok=True)
    # lo del video original que no debe contaminar la versión nueva (costes, revisiones, renders, voz) se aparta
    for q in ("guion.txt", "guion.md", "mensaje-cierre.txt", "encargo.json", "sonido.json", "voz", "sesiones.jsonl",
              "gemini.json", "cierre-estado.json", "biblioteca-uso.json", "biblioteca-uso", "renders", "audio/mezcla.wav",
              "retomado.txt", "ESTADO.md", "INFORME.md"):
        p = v / q
        if p.exists():
            dst = ori / q
            dst.parent.mkdir(parents=True, exist_ok=True)
            if q in ("guion.txt", "guion.md", "mensaje-cierre.txt", "encargo.json", "sonido.json"):
                shutil.copy2(p, dst)
                if q in ("guion.md", "ESTADO.md", "INFORME.md", "retomado.txt"):
                    p.unlink()
            else:
                shutil.move(str(p), str(dst))
    for f in list(v.glob("sesion-*.jsonl")) + list(v.glob("critica-*.json")):
        shutil.move(str(f), str(ori / f.name))
    if not (ori / "voz" / "palabras.json").is_file():
        sys.exit("el paquete original no trae voz/palabras.json: no se puede atar")
    enc = {}
    try:
        enc = json.loads(_leer(v / "encargo.json"))
    except ValueError:
        pass
    enc.update({"idioma": idioma, "idioma_nombre": IDIOMAS.get(idioma, (idioma, idioma))[0], "duracion_max": TOPE,
                "conversion": {"de": origen}})
    if "nombre" in enc:
        enc["nombre"] = nuevo
    enc.pop("retomado", None)
    (v / "encargo.json").write_text(json.dumps(enc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"traído {origen} -> {carpeta} ({idioma})")


# ------------------------------------------------------------------ adaptar
PROMPT_ADAPTAR = """Eres guionista de YouTube Shorts animados. Tienes el guion de un short ya terminado y hay que HACERLO EN OTRO IDIOMA: {destino}.
No es una traducción palabra por palabra: es una ADAPTACIÓN. Los chistes, las expresiones y los juegos de palabras deben funcionar y sonar naturales en el idioma nuevo (cambia la imagen si hace falta), sin cambiar los hechos.

GUION ORIGINAL ({n} frases, una por línea, numeradas):
{numerado}

REGLAS (todas obligatorias):
1. Devuelve EXACTAMENTE {n} frases. La frase k nueva ocupa el lugar de la frase k original: la misma escena, la misma idea, el mismo orden. No juntes ni partas frases.
2. Largo parecido por frase (±30 %) y, en total, MÁXIMO {maxpal} palabras (se leen a unas 3,7 palabras por segundo).
3. Nombres propios, lugares, fechas y cifras iguales; las cifras se escriben en letra cuando son pocas (la voz las lee). Nada de hechos nuevos ni inventados.
4. El cierre (las últimas 3 frases) tiene que dejar CLARO el mensaje: qué cambió, quién tenía razón o quién se equivocó (con nombre), y un remate irónico que termine en la idea, no en un dato suelto.
5. Frases cortas, habladas, para oído. Sin emojis, sin comillas raras, sin acotaciones.
6. «mensaje»: UNA frase (en {destino_corto}) con lo que el espectador debe entender al terminar.

Responde SOLO con JSON: {{"frases": ["...", "..."], "mensaje": "..."}}"""


def _lista_de(texto: str, clave: str) -> list[str] | None:
    """Saca la lista `"clave": [ ... ]` línea por línea aunque el JSON esté roto (comillas sin escapar dentro de una frase)."""
    m = re.search(r'"%s"\s*:\s*\[' % re.escape(clave), texto)
    if not m:
        return None
    cuerpo = texto[m.end():]
    fin = re.search(r'^\s*\]', cuerpo, re.M)
    cuerpo = cuerpo[:fin.start()] if fin else cuerpo
    items = []
    for l in cuerpo.splitlines():
        l = l.strip().rstrip(",").strip()
        if len(l) >= 2 and l[0] == '"' and l[-1] == '"':
            items.append(l[1:-1].replace('\\"', '"'))
    return items or None


def leer_respuesta(texto: str) -> dict | None:
    """Convierte lo que contestó el modelo en un dict. Primero JSON de verdad; si no, lectura tolerante; si no, líneas numeradas."""
    texto = (texto or "").strip()
    a, b = texto.find("{"), texto.rfind("}")
    if 0 <= a < b:
        try:
            return json.loads(texto[a:b + 1])
        except Exception:  # noqa: BLE001
            pass
    d: dict = {}
    for clave in ("frases", "ultimas"):
        lst = _lista_de(texto, clave)
        if lst:
            d[clave] = lst
    m = re.search(r'"mensaje"\s*:\s*"(.*)"\s*[,}]?\s*$', texto, re.M)
    if m:
        d["mensaje"] = m.group(1).replace('\\"', '"')
    if d.get("frases") or d.get("ultimas"):
        return d
    num = [re.sub(r"^\s*\d+[.)]\s*", "", l).strip() for l in texto.splitlines() if re.match(r"^\s*\d+[.)]\s+\S", l)]
    if num:
        return {"frases": num, "mensaje": ""}
    return None


def _llamar(entrada: str, modelo: str = MODELO) -> dict:
    """Una llamada al CLI de Claude (Sonnet). Nunca lanza. Si la respuesta no se entiende, deja el principio en el registro."""
    exe = os.environ.get("FABRICA_CLAUDE_BIN") or shutil.which("claude")
    if not exe:
        return {"ok": False, "motivo": "no hay CLI claude"}
    import tempfile
    try:
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([exe, "-p", "--model", modelo, "--output-format", "json"], input=entrada, capture_output=True,
                               text=True, timeout=240, cwd=tmp)
    except subprocess.TimeoutExpired:
        return {"ok": False, "motivo": "tardó más de 240 s"}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "motivo": f"error al llamar: {type(e).__name__}"}
    if r.returncode:
        print(f"[llamar] código {r.returncode}: {(r.stderr or r.stdout)[:300]!r}", file=sys.stderr)
        return {"ok": False, "motivo": f"salió con código {r.returncode}"}
    try:
        sobre = json.loads(r.stdout)
        coste = float(sobre.get("total_cost_usd") or sobre.get("cost_usd") or 0)
        texto = (sobre.get("result") or "").strip()
    except Exception:  # noqa: BLE001
        print(f"[llamar] sobre ilegible: {r.stdout[:300]!r}", file=sys.stderr)
        return {"ok": False, "motivo": "respuesta que no se pudo leer"}
    d = leer_respuesta(texto)
    if d is None:
        print(f"[llamar] no se entendió: {texto[:500]!r}", file=sys.stderr)
        return {"ok": False, "motivo": "respuesta que no se pudo leer"}
    return {"ok": True, "d": d, "coste": coste}


def adaptar(carpeta: str, idioma: str) -> None:
    v = Path(carpeta)
    ori = lineas_de(_leer(v / "origen" / "guion.txt"))
    if not ori:
        sys.exit("el original no tiene guion.txt")
    n = len(ori)
    maxpal = int((TOPE - 2) * PPS)
    destino, _ = IDIOMAS.get(idioma, (idioma, idioma))
    pedido = PROMPT_ADAPTAR.format(destino=destino, destino_corto=destino.split(" (")[0], n=n, maxpal=maxpal,
                                   numerado="\n".join(f"{i + 1}. {l}" for i, l in enumerate(ori)))
    ultimo = ""
    for intento in range(3):
        r = _llamar(pedido + (f"\n\nOJO: tu respuesta anterior tenía {ultimo}. Devuelve exactamente {n} frases." if ultimo else ""))
        if not r["ok"]:
            ultimo = r.get("motivo", "un error")
            continue
        fr = [re.sub(r"\s+", " ", str(x)).strip() for x in r["d"].get("frases", [])]
        if len(fr) != n or not all(fr):
            ultimo = f"{len(fr)} frases"
            continue
        pal = sum(len(f.split()) for f in fr)
        if pal > maxpal + 12:
            ultimo = f"{pal} palabras (máximo {maxpal})"
            continue
        (v / "guion.txt").write_text("\n".join(fr) + "\n", encoding="utf-8")
        (v / "mensaje-cierre.txt").write_text(str(r["d"].get("mensaje", "")).strip() + "\n", encoding="utf-8")
        (v / "conversion-coste.txt").write_text(f"{r.get('coste', 0):.4f}\n", encoding="utf-8")
        print(f"adaptado a {idioma}: {n} frases, {pal} palabras, {r.get('coste', 0):.3f} $")
        return
    sys.exit(f"no se pudo adaptar el guion ({ultimo})")


# ------------------------------------------------------------------ cierre
PROMPT_FINAL = """Este es el guion de un short en {idioma}. Su cierre quedó dudoso. Reescribe SOLO las últimas {k} frases para que el cierre
quede claro, con exactamente {k} frases nuevas (mismo número) y sin añadir hechos que no estén en el guion.

MENSAJE QUE DEBE QUEDAR CLARO: {mensaje}

GUION ENTERO:
{guion}

LO QUE DIJO EL REVISOR:
{revision}

Reglas: frases cortas, habladas; no cambies nada antes de esas últimas {k} frases; el final termina en la idea (qué cambió, quién tenía razón, remate), no en un dato suelto.
Responde SOLO con JSON: {{"ultimas": ["...", "..."]}}"""


def cierre(carpeta: str, idioma: str) -> None:
    v = Path(carpeta)
    revisor = [sys.executable, str(AQUI / "revisar_cierre.py"), str(v)]
    subprocess.run(revisor, check=False)
    est = json.loads(_leer(v / "cierre-estado.json") or "{}")
    if est.get("estado") != "dudoso" or est.get("reescrituras", 0) >= 1:
        return
    hist = (est.get("historial") or [{}])[-1]
    fr = lineas_de(_leer(v / "guion.txt"))
    k = min(4, len(fr))
    rev = "\n".join(filter(None, [
        "Un espectador entendió: " + str(hist.get("entiendo", "")),
        "Ideas que el final no dice: " + "; ".join(map(str, hist.get("faltan", []))),
        "Problema: " + str(hist.get("problema", "")),
        "Cosas sin presentar antes: " + ", ".join(map(str, hist.get("hilos_sueltos", []))),
        "Sugerencia: " + " | ".join(map(str, hist.get("sugerencia", [])))]))
    r = _llamar(PROMPT_FINAL.format(idioma=IDIOMAS.get(idioma, (idioma,))[0], k=k, mensaje=_leer(v / "mensaje-cierre.txt").strip(),
                                    guion="\n".join(fr), revision=rev))
    if r["ok"]:
        nuevas = [re.sub(r"\s+", " ", str(x)).strip() for x in r["d"].get("ultimas", [])]
        if len(nuevas) == k and all(nuevas):
            (v / "guion.txt").write_text("\n".join(fr[:-k] + nuevas) + "\n", encoding="utf-8")
            print(f"cierre reescrito ({k} frases)")
            subprocess.run(revisor, check=False)
            return
    print("no se pudo reescribir el cierre; queda marcado dudoso")


# ------------------------------------------------------------------ atar
def atar(carpeta: str) -> None:
    v = Path(carpeta)
    ori_pal = json.loads(_leer(v / "origen" / "voz" / "palabras.json"))
    new_pal = json.loads(_leer(v / "voz" / "palabras.json"))
    ori_lin = lineas_de(_leer(v / "origen" / "guion.txt"))
    new_lin = lineas_de(_leer(v / "guion.txt"))
    if len(ori_lin) != len(new_lin):
        sys.exit(f"el guion nuevo tiene {len(new_lin)} frases y el original {len(ori_lin)}")
    lv, ln = limites(ori_lin, ori_pal), limites(new_lin, new_pal)
    f = mapa_palabras(lv, ln)
    total = 0
    esc = v / "escena"
    for p in sorted(esc.rglob("*.js")):
        rel = p.relative_to(esc).parts
        if rel[0] in ("motor", "node_modules"):
            continue
        txt = p.read_text(encoding="utf-8")
        nuevo, n = reatar_texto(txt, f)
        if n:
            p.write_text(nuevo, encoding="utf-8")
            total += n
    # el sonido: cada efecto va en una palabra
    sj = v / "sonido.json"
    if sj.is_file():
        d = json.loads(sj.read_text(encoding="utf-8"))
        for e in d.get("efectos", []) + ([d["musica"]] if isinstance(d.get("musica"), dict) else []):
            if isinstance(e, dict) and e.get("palabra") is not None:
                e["palabra"] = f(int(e["palabra"]))
                total += 1
        d.pop("duracion", None)         # la mezcla la saca de la voz nueva
        sj.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    # la duración: la voz nueva manda
    fin = float(new_pal[-1]["fin"])
    idx = esc / "index.html"
    if idx.is_file():
        h = idx.read_text(encoding="utf-8")
        h = re.sub(r'(data-duration=")[0-9.]+(")', lambda m: f"{m.group(1)}{fin + 0.1:.2f}{m.group(2)}", h)
        idx.write_text(h, encoding="utf-8")
    hj = esc / "historia.js"
    if hj.is_file():
        h = hj.read_text(encoding="utf-8")
        h = re.sub(r"(duracion:\s*)[0-9.]+", lambda m: f"{m.group(1)}{fin + 0.1:.2f}", h, count=1)
        hj.write_text(h, encoding="utf-8")
    nueva_pal = esc / "palabras.json"
    nueva_pal.write_text(json.dumps(new_pal, ensure_ascii=False), encoding="utf-8")
    print(f"atado: {total} referencias a palabras; {len(ori_lin)} frases; la voz dura {fin:.2f} s")


# ------------------------------------------------------------------ letreros (11-dic)
# Los decorados llevan textos escritos en la escena (carteles, rótulos, pantallas): `texto: 'TRAIDOR'`. Al cambiar de idioma
# se traducen los que el público tiene que leer en su idioma; los nombres propios y lo que es del lugar (POLITIE en
# Ámsterdam, JOURNAUX en París) se quedan. Una sola llamada barata. Si algo falla, el video sigue con los letreros de antes.
CAMPOS_LETRERO = ("texto", "rotulo", "mensaje", "titulo", "etiqueta")
_RE_LETRERO = re.compile(r"\b(%s)(\s*:\s*)(['\"])((?:(?!\3)[^\\\n]|\\.){1,60})\3" % "|".join(CAMPOS_LETRERO))

PROMPT_LETREROS = """Estos son los textos escritos DENTRO de los decorados de un short animado (carteles, rótulos, pantallas).
El video se está pasando a {destino}. La historia: {resumen}

Decide cuáles hay que traducir para que un espectador que habla {destino_corto} los entienda, y tradúcelos.
- Traduce las palabras comunes que están en otro idioma que el del lugar de la escena (p. ej. «TRAIDOR» → «TRAITOR»).
- NO traduzcas: nombres propios (personas, lugares, marcas, obras), siglas, números, ni lo que está escrito en el idioma del
  lugar donde pasa la escena (un cartel «POLITIE» en Ámsterdam o «JOURNAUX» en París se queda: es ambientación).
- Mismo estilo: si estaba en MAYÚSCULAS, en mayúsculas; igual de corto (es un cartel).

TEXTOS:
{lista}

Responde SOLO con JSON: {{"cambios": {{"TEXTO ORIGINAL": "TRADUCCIÓN", ...}}}} — solo los que cambian (puede ir vacío)."""


def letreros_de(js: str) -> list[str]:
    out = []
    for m in _RE_LETRERO.finditer(js):
        t = m.group(4)
        if t.startswith("#") or re.fullmatch(r"p\d+[a-z]?([+-][0-9.]+)?", t) or not re.search(r"[A-Za-zÀ-ÿ]{2}", t):
            continue
        out.append(t)
    return out


def cambiar_letreros(js: str, cambios: dict) -> tuple[str, int]:
    n = 0
    def sub(m):
        nonlocal n
        t = m.group(4)
        nv = cambios.get(t)
        if not nv or nv == t:
            return m.group(0)
        n += 1
        q = m.group(3)
        nv = str(nv).replace("\\", "").replace(q, "\\" + q).replace("\n", " ")[:60]
        return f"{m.group(1)}{m.group(2)}{q}{nv}{q}"
    return _RE_LETRERO.sub(sub, js), n


def _escenas_js(v: Path):
    esc = v / "escena"
    for p in sorted(esc.rglob("*.js")):
        rel = p.relative_to(esc).parts
        if rel[0] in ("motor", "node_modules"):
            continue
        yield p


def letreros(carpeta: str, idioma: str) -> None:
    v = Path(carpeta)
    try:
        textos = []
        for p in _escenas_js(v):
            for t in letreros_de(p.read_text(encoding="utf-8")):
                if t not in textos:
                    textos.append(t)
        if not textos:
            print("letreros: la escena no tiene textos escritos")
            return
        destino, _ = IDIOMAS.get(idioma, (idioma, idioma))
        resumen = " ".join(lineas_de(_leer(v / "guion.txt"))[:4])[:500]
        r = _llamar(PROMPT_LETREROS.format(destino=destino, destino_corto=destino.split(" (")[0], resumen=resumen,
                                           lista="\n".join(f"- {t}" for t in textos[:120])))
        if not r["ok"]:
            print(f"::warning::letreros sin traducir ({r.get('motivo')}); el video sigue igual")
            return
        cambios = {str(k): str(x).strip() for k, x in (r["d"].get("cambios") or {}).items() if str(k) in textos and str(x).strip()}
        total = 0
        for p in _escenas_js(v):
            js = p.read_text(encoding="utf-8")
            nuevo, n = cambiar_letreros(js, cambios)
            if n:
                p.write_text(nuevo, encoding="utf-8")
                total += n
        (v / "letreros.txt").write_text("\n".join(f"{k} -> {x}" for k, x in cambios.items()) + "\n", encoding="utf-8")
        print(f"letreros: {len(textos)} textos vistos, {len(cambios)} traducidos ({total} lugares), {r.get('coste', 0):.3f} $")
        for k, x in cambios.items():
            print(f"  {k} -> {x}")
    except Exception as e:  # noqa: BLE001  (nunca frena la traducción)
        print(f"::warning::letreros sin traducir ({type(e).__name__}: {e}); el video sigue igual")


# ------------------------------------------------------------------ prueba
def probar() -> None:
    ori = ["He sold the box.", "It prints money, you see.", "The sheriff paid with taxes.", "Nobody called the cops."]
    nue = ["Le vendió la caja.", "Imprime dinero, ya ves, de verdad.", "El sheriff pagó con impuestos.", "Nadie llamó a la policía."]
    def mk(lines):
        out, i, t = [], 0, 0.0
        for l in lines:
            for w in l.split():
                out.append({"i": i, "texto": w, "ini": round(t, 2), "fin": round(t + 0.2, 2)})
                i, t = i + 1, t + 0.25
        return out
    po, pn = mk(ori), mk(nue)
    lv, ln = limites(ori, po), limites(nue, pn)
    assert lv == [(0, 4), (4, 9), (9, 14), (14, 18)], lv
    assert ln == [(0, 4), (4, 10), (10, 15), (15, 20)], ln
    f = mapa_palabras(lv, ln)
    assert [f(i) for i in (0, 3, 4, 8, 9, 13, 14, 17)] == [0, 3, 4, 8, 10, 14, 15, 18], [f(i) for i in (0, 3, 4, 8, 9, 13, 14, 17)]
    js = "{ de: 'p4', actores: { a: { habla: ['p9', 'p13f'], acciones: [{ t: 'p14+0.2' }, { t: \"p8\" }] } }, k: 'p12x' }"
    r, n = reatar_texto(js, f)
    assert n == 5 and "'p4'" in r and "'p10'" in r and "'p14f'" in r and "p15+0.2" in r and "'p12x'" in r, r
    # lectura tolerante de la respuesta del modelo
    ok = leer_respuesta('```json\n{"frases": ["uno", "dos"], "mensaje": "m"}\n```')
    assert ok == {"frases": ["uno", "dos"], "mensaje": "m"}, ok
    roto = '{"frases": [\n  "Dijo "hola" y se fue",\n  "Fin."\n], "mensaje": "Gana quien "calla""}'
    rr = leer_respuesta(roto)
    assert rr and rr["frases"] == ['Dijo "hola" y se fue', "Fin."] and rr["mensaje"].startswith("Gana"), rr
    assert leer_respuesta("1. Uno.\n2. Dos.\n")["frases"] == ["Uno.", "Dos."]
    assert leer_respuesta("no puedo ayudar") is None
    # letreros
    js = "['cartel', { texto: 'TRAIDOR', fondo: '#d41f2b' }], ['cartel', { texto: \"POLITIE\" }], { rotulo: '#2d5d8a', de: 'p12', titulo: 'EXP. 1945' }"
    assert letreros_de(js) == ["TRAIDOR", "POLITIE", "EXP. 1945"], letreros_de(js)
    r2, n2 = cambiar_letreros(js, {"TRAIDOR": "TRAITOR", "EXP. 1945": "FILE 1945"})
    assert n2 == 2 and "'TRAITOR'" in r2 and '"POLITIE"' in r2 and "'#2d5d8a'" in r2 and "'p12'" in r2 and "'FILE 1945'" in r2, r2
    r3, _ = cambiar_letreros("{ texto: 'FALSO' }", {"FALSO": "IT'S FAKE"})
    assert r3 == "{ texto: 'IT\\'S FAKE' }", r3
    print("prueba ok")


def main() -> None:
    a = sys.argv[1:]
    if not a:
        print(__doc__)
    elif a[0] == "probar":
        probar()
    elif a[0] == "nombre" and len(a) == 3:
        nombre(a[1], a[2])
    elif a[0] == "traer" and len(a) == 5:
        traer(*a[1:])
    elif a[0] == "adaptar" and len(a) == 3:
        adaptar(a[1], a[2])
    elif a[0] == "cierre" and len(a) == 3:
        cierre(a[1], a[2])
    elif a[0] == "atar" and len(a) == 2:
        atar(a[1])
    elif a[0] == "letreros" and len(a) == 3:
        letreros(a[1], a[2])
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
