"""Con que corre la IA de esta vuelta: tu plan de Claude o la API. Lee lo que Studio dejo en el issue «studio»
(campo `ia`) y aplica la MISMA regla que Studio (KS.motorElegido en js/nucleo.js). Cualquier duda o error = plan.
Escribe en GITHUB_ENV: FABRICA_MOTOR (plan|api), y los modelos si Studio los pidio. Nunca imprime ni guarda claves."""
import datetime as dt
import json
import os
import re
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
MOTORES = ("plan", "api", "monto", "fecha", "alternar")
MODELOS = ("claude-sonnet-5-5", "claude-opus-5-5", "claude-haiku-5-5")
DEF_HASTA = "2026-12-17"


def _num(v, d):
    try:
        if v is None or v == "":
            return d
        n = float(v)
        return n if n >= 0 else d
    except (TypeError, ValueError):
        return d


def normal(x):
    o = x if isinstance(x, dict) else {}
    m = o.get("modelo") if isinstance(o.get("modelo"), dict) else {}
    pick = lambda k: m.get(k) if m.get(k) in MODELOS else "claude-sonnet-5-5"
    return {"motor": o.get("motor") if o.get("motor") in MOTORES else "plan",
            "hasta": o.get("hasta") if re.fullmatch(r"\d{4}-\d\d-\d\d", str(o.get("hasta"))) else DEF_HASTA,
            "monto": _num(o.get("monto"), 25), "topeDia": _num(o.get("topeDia"), 0), "topeSemana": _num(o.get("topeSemana"), 0),
            "desde": o.get("desde") if re.fullmatch(r"\d{4}-\d\d-\d\d", str(o.get("desde"))) else "",
            "modelo": {"cuidado": pick("cuidado"), "rutina": pick("rutina"), "clips": pick("clips")}}


def elegir(ia, ahora, usado):
    """ahora: datetime con zona; usado: {'total','hoy','semana'} en dolares gastados POR API."""
    a = normal(ia)
    u = {"total": 0, "hoy": 0, "semana": 0, **(usado or {})}
    if a["motor"] == "plan":
        return "plan", "Corre con tu plan de Claude."
    if a["topeDia"] > 0 and u["hoy"] >= a["topeDia"]:
        return "plan", "Llego al tope del dia: vuelve a tu plan."
    if a["topeSemana"] > 0 and u["semana"] >= a["topeSemana"]:
        return "plan", "Llego al tope de la semana: vuelve a tu plan."
    if a["motor"] == "api":
        return "api", "Corre con la API."
    if a["motor"] == "monto":
        return ("api", f"API hasta gastar US${a['monto']:g}.") if u["total"] < a["monto"] else ("plan", "Ya se gasto el monto elegido: vuelve a tu plan.")
    if a["motor"] == "fecha":
        fin = dt.datetime.fromisoformat(a["hasta"] + "T21:00:00-03:00")
        return ("api", f"API hasta el {a['hasta']} a las 21:00.") if ahora < fin else ("plan", "Paso la fecha elegida: vuelve a tu plan.")
    dia = int((ahora.timestamp() - 3 * 3600) // 86400)
    return ("api", "Hoy toca API (alterna cada dia).") if dia % 2 == 0 else ("plan", "Hoy toca tu plan (alterna cada dia).")


def leer_issue():
    r = subprocess.run(["gh", "issue", "list", "--label", "studio", "--state", "open", "--limit", "1", "--json", "body"],
                       capture_output=True, text=True, timeout=60)
    if r.returncode != 0:
        return {}
    lista = json.loads(r.stdout or "[]")
    m = re.search(r"```json\s*(\{[\s\S]*?\})\s*```", (lista[0]["body"] if lista else "") or "")
    return json.loads(m.group(1)).get("ia") if m else {}


def gastado(desde, ahora):
    """Gasto de los videos hechos por API desde que se encendio el interruptor (canal/registro.jsonl)."""
    hoy = (ahora - dt.timedelta(hours=3)).date()
    hace7 = hoy - dt.timedelta(days=6)
    t = h = s = 0.0
    try:
        lineas = (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines()
    except OSError:
        return {"total": 0, "hoy": 0, "semana": 0}
    for ln in lineas:
        try:
            r = json.loads(ln)
            if r.get("motor") != "api" or not r.get("dia") or (desde and r["dia"] < desde):
                continue
            usd = float(((r.get("gasto") or {}).get("total_usd")) or r.get("coste_claude_usd") or 0)
            d = dt.date.fromisoformat(r["dia"])
        except (ValueError, TypeError, AttributeError):
            continue
        t += usd
        h += usd if d == hoy else 0
        s += usd if d >= hace7 else 0
    return {"total": t, "hoy": h, "semana": s}


def api_responde(clave, abrir=None):
    """15-dic: una llamada mínima (fracción de centavo) antes de empezar. El 12-dic la API estaba en su límite de gasto y la
    corrida esperó horas sin producir. (True, '') = se puede usar; (False, motivo) = esta vuelta va con el plan.
    Solo un rechazo claro de la cuenta (clave, permiso, saldo o límite) cambia a plan; un corte pasajero no."""
    import urllib.error
    import urllib.request
    pedido = urllib.request.Request("https://api.anthropic.com/v1/messages", method="POST",
                                    data=json.dumps({"model": "claude-sonnet-5-5", "max_tokens": 1, "messages": [{"role": "user", "content": "ok"}]}).encode(),
                                    headers={"x-api-key": clave, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    try:
        (abrir or urllib.request.urlopen)(pedido, timeout=30).close()
        return True, ""
    except urllib.error.HTTPError as e:
        texto = e.read(2000).decode("utf-8", "replace").lower()
        if e.code in (401, 402, 403):
            return False, "La API rechazo la clave o el pago: esta vuelta va con tu plan."
        if "usage limit" in texto or "credit balance" in texto or "spend" in texto:
            return False, "La API llego a su limite de gasto: esta vuelta va con tu plan."
        return True, ""
    except Exception:  # noqa: BLE001
        return True, ""


def probar():
    import io
    import urllib.error

    def falla(codigo, texto):
        def f(*_a, **_k):
            raise urllib.error.HTTPError("u", codigo, "x", {}, io.BytesIO(texto.encode()))
        return f
    assert api_responde("x", lambda *a, **k: io.BytesIO(b"{}")) == (True, "")
    assert not api_responde("x", falla(400, "You have reached your specified workspace API usage limits"))[0]
    assert not api_responde("x", falla(401, "invalid"))[0]
    assert api_responde("x", falla(529, "overloaded"))[0] and api_responde("x", falla(429, "rate limit"))[0]
    print("ia: 5 pruebas ok (sin saldo en la API vuelve al plan)")


def main():
    ahora = dt.datetime.now(dt.timezone.utc)
    motor, motivo, ia = "plan", "Sin ajuste de Studio: tu plan.", normal(None)
    try:
        ia = normal(leer_issue())
        motor, motivo = elegir(ia, ahora, gastado(ia["desde"], ahora))
        if motor == "api" and not os.environ.get("KRESKO_API_KEY"):
            motor, motivo = "plan", "Falta el secreto ANTHROPIC_API_KEY en este repositorio: tu plan."
        if motor == "api":
            sirve, porque = api_responde(os.environ["KRESKO_API_KEY"])
            if not sirve:
                motor, motivo = "plan", porque
    except Exception as e:  # un fallo nunca enciende la API
        motor, motivo = "plan", f"No pude leer el ajuste de Studio ({type(e).__name__}): tu plan."
    modelo = (os.environ.get("MODELO_MANUAL") or "").strip() or ia["modelo"]["cuidado"]   # lo pedido a mano al lanzar manda sobre Studio
    lineas = [f"FABRICA_CLAUDE_BIN={os.environ.get('GITHUB_WORKSPACE', '.')}/canal/claude-motor.sh", f"FABRICA_MOTOR={motor}", f"FABRICA_MODELO={modelo}", f"FABRICA_MODELO_RUTINA={ia['modelo']['rutina']}"]
    destino = os.environ.get("GITHUB_ENV")
    if destino:
        with open(destino, "a", encoding="utf-8") as f:
            f.write("\n".join(x for x in lineas if x) + "\n")
    resumen = os.environ.get("GITHUB_STEP_SUMMARY")
    texto = f"**Motor de IA de esta vuelta: {motor.upper()}** · {motivo} Modelo: {modelo}.\n"
    if resumen:
        with open(resumen, "a", encoding="utf-8") as f:
            f.write(texto)
    print(texto.replace("**", ""))


if __name__ == "__main__":
    sys.exit(probar() if sys.argv[1:] == ["probar"] else main())
