"""Revisa si el CIERRE de un guion se entiende, con topes que impone el código (no el agente).

    python3 canal/revisar_cierre.py <carpeta del vídeo>            (lo llama el agente al terminar guion.txt)
    python3 canal/revisar_cierre.py --prueba <guion.txt> <mensaje.txt>   (una sola revisión suelta, para calibrar)

Topes (siempre, pase lo que pase):
  * como mucho 2 revisiones por vídeo: la primera, y una segunda solo si el guion CAMBIÓ después de la primera;
  * como mucho 1 reescritura (la que hay entre las dos revisiones);
  * cada llamada tiene tiempo máximo; si falla o tarda -> estado «sin_revisar» y el vídeo sigue (no se reintenta);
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

PROMPT = """Eres un espectador cualquiera de YouTube Shorts: no sabes nada de esta historia salvo lo que dice el guion.
Abajo está lo que dice la voz, una frase por línea (idioma: {idioma}). Después va el mensaje que el autor quería dejar.

GUION:
{guion}

PASO 1 (hazlo mirando SOLO el guion, antes de leer el mensaje del autor): ¿qué te llevas de la historia, en UNA frase?
PASO 2: lee el mensaje que el autor quería dejar y compáralo con lo que entendiste.

MENSAJE QUE EL AUTOR QUERÍA DEJAR:
{mensaje}

Responde SOLO con un JSON (sin texto antes ni después, sin ```), con estas claves:
{{"entiendo": "<tu frase del PASO 1>",
  "coincide": true/false,                  (lo que entendiste dice lo mismo que el mensaje del autor)
  "remata": true/false,                    (la última frase cierra la idea y se entiende por qué importa o hace gracia; es false si termina en un dato suelto)
  "hilos_sueltos": ["<cosa nombrada en las últimas 5 frases que el espectador no conoce>", ...],
  "problema": "<una frase: qué falla en el cierre, o vacío si todo bien>",
  "sugerencia": ["<última frase 1 reescrita>", "<última frase 2>", ...]   (solo si algo falla: reescribe las ÚLTIMAS 2 a 4 frases en el mismo idioma, mismo tono, sin añadir hechos nuevos; si todo bien, [])
}}"""


def _hash(texto: str) -> str:
    return hashlib.sha1(texto.encode("utf-8")).hexdigest()[:12]


def _claude() -> str | None:
    return os.environ.get("FABRICA_CLAUDE_BIN") or shutil.which("claude")


def revisar(guion: str, mensaje: str, idioma: str) -> dict:
    """Una sola llamada. Devuelve {"ok": bool, ...}. Nunca lanza."""
    exe = _claude()
    if not exe:
        return {"ok": False, "motivo": "no hay CLI claude"}
    entrada = PROMPT.format(guion=guion.strip(), mensaje=(mensaje.strip() or "(el autor no dejó mensaje: juzga solo si el cierre se entiende solo)"),
                            idioma=idioma)
    try:
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run([exe, "-p", "--model", MODELO, "--output-format", "json"], input=entrada, capture_output=True,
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
        d = json.loads(texto[a:b + 1])
    except Exception:  # noqa: BLE001
        return {"ok": False, "motivo": "respuesta que no se pudo leer"}
    claro = bool(d.get("coincide")) and bool(d.get("remata")) and not d.get("hilos_sueltos")
    return {"ok": True, "claro": claro, "coste_usd": round(coste, 4), "entiendo": d.get("entiendo", ""), "coincide": bool(d.get("coincide")),
            "remata": bool(d.get("remata")), "hilos_sueltos": d.get("hilos_sueltos") or [], "problema": d.get("problema", ""),
            "sugerencia": d.get("sugerencia") or []}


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
        e["historial"].append({"hash": h, **{k: r[k] for k in ("claro", "entiendo", "coincide", "remata", "hilos_sueltos", "problema", "sugerencia")}})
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
