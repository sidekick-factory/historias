"""Revisa si el CIERRE de un guion se entiende, con topes que impone el código (no el agente).

    python3 canal/revisar_cierre.py <carpeta del vídeo>            (lo llama el agente al terminar guion.txt)
    python3 canal/revisar_cierre.py --prueba <guion.txt> <mensaje.txt>   (una sola revisión suelta, para calibrar)

Topes (siempre, pase lo que pase):
  * como mucho 2 revisiones por vídeo: la primera, y una segunda solo si el guion CAMBIÓ después de la primera;
  * como mucho 1 reescritura (la que hay entre las dos revisiones);
  * una revisión son 2 llamadas baratas (espectador ciego + juez), cada una con tiempo máximo; si falla o tarda -> estado «sin_revisar» y el vídeo sigue (no se reintenta);
  * si tras la segunda sigue dudoso -> estado «dudoso» (lo verá Stephano en el registro) y el vídeo sigue igual.
Nunca sale con error ni frena el vídeo: siempre termina con código 0 y dice al agente qué hacer.

Usa el CLI `claude` con el token que la corrida ya tiene (sin claves nuevas) y un modelo barato (CIERRE_MODELO).
Deja en <vídeo>/cierre-estado.json: estado, revisiones, reescrituras, coste_usd, historial. publicar.py lo copia al registro.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

MODELO = os.environ.get("CIERRE_MODELO", "claude-haiku-5-5")
TIEMPO_MAX = int(os.environ.get("CIERRE_TIEMPO_MAX", "150"))   # segundos por llamada
MAX_REVISIONES = 2
MAX_REESCRITURAS = 1
MODELO_JUEZ = os.environ.get("CIERRE_MODELO_JUEZ", "claude-sonnet-5-5")   # el juez es el que decide: un modelo mejor (cuesta ~1 centavo)

PROMPT_CIEGO = """Eres un espectador cualquiera de YouTube Shorts: no sabes nada de esta historia salvo lo que dice el guion.
Esto es lo que dice la voz, una frase por línea (idioma: {idioma}):

{guion}

Responde SOLO con un JSON (sin texto antes ni después, sin ```), en el idioma del guion:
{{"entiendo": "<qué te llevas de la historia, en UNA frase>",
  "ultima_frase_significa": "<qué significa la ÚLTIMA frase para la historia, en una frase; si no se entiende, escribe: no se entiende>"}}"""

PROMPT_JUEZ = """Eres un editor exigente. Un autor quería dejar este MENSAJE DEL CIERRE en un short:

{mensaje}

GUION COMPLETO (para saber qué se presentó antes):
{guion}

ÚLTIMAS 5 FRASES (el cierre):
{final}

Esto es lo que entendió un espectador que vio el short entero y no sabe nada más:
- Se llevó: {entiendo}
- Sobre la última frase: {ultima}

Haz esto:
1. Separa el mensaje en sus 2 IDEAS CLAVE como máximo (lo mínimo imprescindible, sin detalles).
2. Para cada idea, di si el cierre (las ÚLTIMAS 5 FRASES) la entrega: vale si se dice ahí con claridad, o si el cierre la retoma con una pregunta o un
   guiño a algo que ya se presentó antes (por ejemplo «¿Y el FBI?» retoma al FBI). No vale si solo se adivina, o si estaba al principio y el cierre no vuelve a ella.
3. Di si la última frase remata (true): viendo el short entero se entiende por qué importa o hace gracia; o si termina en un dato suelto que el espectador
   no sabe cómo interpretar (false). Un remate irónico o una vuelta al gancho es válido.
4. Si algo falla, reescribe las ÚLTIMAS 2 a 4 frases (mismo idioma, mismo tono, sin hechos nuevos) para que se digan las ideas que faltan.

Responde SOLO con un JSON (sin texto antes ni después, sin ```), con estas claves:
{{"ideas": [{{"idea": "<idea clave>", "dicha_al_final": true/false}}],
  "remata": true/false,
  "hilos_sueltos": ["<cosa nombrada en las últimas 5 frases que NO aparece antes en el guion>"],
  "problema": "<una frase: qué falla en el cierre, o vacío si todo bien>",
  "sugerencia": ["<frase reescrita 1>", "<frase 2>"]}}"""


def _hash(texto: str) -> str:
    return hashlib.sha1(texto.encode("utf-8")).hexdigest()[:12]


def _claude() -> str | None:
    return os.environ.get("FABRICA_CLAUDE_BIN") or shutil.which("claude")


def _llamar(entrada: str, modelo: str = MODELO) -> dict:
    """Una llamada al CLI. Devuelve {"ok": True, "d": json, "coste": float} o {"ok": False, "motivo": ...}. Nunca lanza."""
    exe = _claude()
    if not exe:
        return {"ok": False, "motivo": "no hay CLI claude"}
    try:
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([exe, "-p", "--model", modelo, "--output-format", "json"], input=entrada, capture_output=True,
                               text=True, timeout=TIEMPO_MAX, cwd=tmp)
    except subprocess.TimeoutExpired:
        return {"ok": False, "motivo": f"tardó más de {TIEMPO_MAX} s"}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "motivo": f"error al llamar: {type(e).__name__}"}
    if r.returncode:
        return {"ok": False, "motivo": f"salió con código {r.returncode}"}
    try:
        sobre = json.loads(r.stdout)
        coste = float(sobre.get("total_cost_usd") or sobre.get("cost_usd") or 0)
        texto = (sobre.get("result") or "").strip()
        a, b = texto.find("{"), texto.rfind("}")
        return {"ok": True, "d": json.loads(texto[a:b + 1]), "coste": coste}
    except Exception:  # noqa: BLE001
        return {"ok": False, "motivo": "respuesta que no se pudo leer"}


def revisar(guion: str, mensaje: str, idioma: str) -> dict:
    """Una revisión = 2 llamadas: (1) un espectador ciego dice qué entendió; (2) un juez comprueba, idea por idea, que el
    mensaje del autor se dice de forma explícita en las últimas 5 frases. Nunca lanza."""
    guion = guion.strip()
    frases = [l for l in guion.splitlines() if l.strip()]
    final = "\n".join(frases[-5:])
    c1 = _llamar(PROMPT_CIEGO.format(guion=guion, idioma=idioma or "el del guion"))
    if not c1["ok"]:
        return c1
    d1 = c1["d"]
    c2 = _llamar(PROMPT_JUEZ.format(mensaje=mensaje.strip() or "(el autor no dejó mensaje: usa como idea clave lo que el espectador debería entender de la historia)",
                                    final=final, guion=guion, entiendo=d1.get("entiendo", ""), ultima=d1.get("ultima_frase_significa", "")), MODELO_JUEZ)
    if not c2["ok"]:
        return c2
    d = c2["d"]
    ideas = [i for i in (d.get("ideas") or []) if isinstance(i, dict)]
    faltan = [str(i.get("idea", "")) for i in ideas if not i.get("dicha_al_final")]
    remata = bool(d.get("remata"))
    claro = (not faltan) and remata and bool(ideas)
    return {"ok": True, "claro": claro, "coste_usd": round(c1["coste"] + c2["coste"], 4), "entiendo": d1.get("entiendo", ""),
            "ultima": d1.get("ultima_frase_significa", ""), "faltan": faltan, "remata": remata,
            "hilos_sueltos": d.get("hilos_sueltos") or [], "problema": d.get("problema", ""), "sugerencia": d.get("sugerencia") or []}


def _leer(p: Path) -> str:
    return p.read_text(encoding="utf-8") if p.is_file() else ""


def _idioma(v: Path) -> str:
    try:
        return json.loads(_leer(v / "encargo.json")).get("idioma_nombre", "")
    except Exception:  # noqa: BLE001
        return ""


def _guardar(v: Path, e: dict):
    try:
        (v / "cierre-estado.json").write_text(json.dumps(e, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    except OSError:
        pass


def decir(e: dict, r: dict | None = None):
    est = e["estado"]
    if est == "claro":
        print("CIERRE CLARO. Sigue con la Puerta 3. No vuelvas a revisar.")
    elif est == "sin_revisar":
        print("SIGUE: la revisión no pudo hacerse (" + e.get("motivo", "sin motivo") + "). Continúa con el guion que hay; "
              "se marca «sin revisar». No repitas la orden.")
    elif est == "dudoso" and e["reescrituras"] >= MAX_REESCRITURAS:
        print("SIGUE: ya se usaron la revisión y la reescritura permitidas; el cierre queda marcado «dudoso» para que lo mire "
              "Stephano. Continúa con el guion que hay. No repitas la orden.")
    else:  # dudoso y todavía se puede reescribir
        print("CIERRE DUDOSO. Reescribe SOLO las últimas 2–4 frases de guion.txt (y su mensaje-cierre.txt si hace falta) y ejecuta la "
              "orden UNA vez más. Es la única reescritura permitida.")
        if r:
            if r.get("entiendo"):
                print(f"- Un espectador entendió: {r['entiendo']}")
            if r.get("faltan"):
                print(f"- Ideas del mensaje que el final NO dice: {'; '.join(r['faltan'])}")
            if r.get("problema"):
                print(f"- Problema: {r['problema']}")
            if r.get("hilos_sueltos"):
                print(f"- Cosas sin presentar antes: {', '.join(map(str, r['hilos_sueltos']))}")
            if r.get("sugerencia"):
                print("- Sugerencia para las últimas frases:")
                for s in r["sugerencia"]:
                    print(f"    · {s}")


def main():
    if len(sys.argv) >= 2 and sys.argv[1] == "--prueba":
        g, m = Path(sys.argv[2]), Path(sys.argv[3])
        res = revisar(_leer(g), _leer(m), "")
        print(json.dumps(res, ensure_ascii=False, indent=1))
        return
    v = Path(sys.argv[1])
    guion = _leer(v / "guion.txt")
    if not guion.strip():
        print("SIGUE: no hay guion.txt todavía; escríbelo y ejecuta la orden cuando esté.")
        return
    mensaje = _leer(v / "mensaje-cierre.txt")
    h = _hash(guion)
    est_f = v / "cierre-estado.json"
    try:
        e = json.loads(_leer(est_f)) if est_f.is_file() else {}
    except ValueError:
        e = {}
    e.setdefault("revisiones", 0)
    e.setdefault("reescrituras", 0)
    e.setdefault("coste_usd", 0.0)
    e.setdefault("historial", [])
    e.setdefault("modelo", MODELO)
    e.setdefault("estado", "")
    # --- topes impuestos por el código ---
    if e["estado"] in ("claro", "sin_revisar"):
        decir(e)
        return
    if e["revisiones"] >= MAX_REVISIONES:
        decir(e)
        return
    if e["revisiones"] >= 1:
        if e.get("ultimo_hash") == h:   # volvió a llamar sin cambiar el guion: no se gasta otra revisión
            print("SIGUE: el guion no cambió desde la última revisión, así que no se revisa otra vez. Continúa con lo que hay "
                  "(queda «dudoso»).")
            return
        e["reescrituras"] += 1
    t0 = time.time()
    r = revisar(guion, mensaje, _idioma(v))
    e["revisiones"] += 1
    e["ultimo_hash"] = h
    e["segundos"] = round(e.get("segundos", 0) + time.time() - t0, 1)
    if not r["ok"]:
        e["estado"], e["motivo"] = "sin_revisar", r.get("motivo", "")
        e["historial"].append({"hash": h, "ok": False, "motivo": r.get("motivo", "")})
    else:
        e["coste_usd"] = round(e["coste_usd"] + r["coste_usd"], 4)
        e["estado"] = "claro" if r["claro"] else "dudoso"
        e["historial"].append({"hash": h, **{k: r[k] for k in ("claro", "entiendo", "ultima", "faltan", "remata", "hilos_sueltos", "problema", "sugerencia")}})
    _guardar(v, e)
    decir(e, r if r.get("ok") else None)


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except BaseException as ex:  # noqa: BLE001  (nunca frena el vídeo)
        print(f"SIGUE: la revisión falló ({type(ex).__name__}); continúa con el guion que hay.")
    sys.exit(0)
