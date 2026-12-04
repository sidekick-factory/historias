"""Medidor de gasto por escenas (4-dic-2026): cuánto costó de verdad cada parte de un video.

    python canal/gasto.py <carpeta-del-video>        # escribe <carpeta>/gasto.json y lo imprime

De dónde sale: cada sesión de Claude deja su flujo en `sesion-N.jsonl` (stream-json). Cada mensaje trae sus tokens; los de un
ayudante (decorado, animación, sonido, crítico…) vienen marcados con `parent_tool_use_id` = la orden «Agent/Task» que lo puso a
trabajar. Se suman por ayudante y se pasan a dólares con una tabla de precios; después se ESCALA para que el total coincida con
lo que dijo Claude al cerrar cada sesión (`sesiones.jsonl`, coste_api_usd), que es la cifra buena. Es el equivalente a precio de
API (con el plan no se paga aparte): sirve para comparar videos, escenas y modelos entre sí.

Nunca rompe nada: si falta un archivo o algo no se entiende, deja lo que pudo (o nada) y sale con código 0.
"""
import json
import sys
from pathlib import Path

# $/millón: (entrada, salida). La caché leída vale 0,1× la entrada y la escrita 1,25× (solo se usa para repartir)
PRECIOS = {"opus": (4.0, 20.0), "sonnet": (2.0, 10.0), "haiku": (0.8, 4.0), "fable": (5.0, 25.0), "*": (2.0, 10.0)}
ETAPA = {"constructor-plato": "Decorados", "montador-acto": "Animación", "sonidista": "Sonido", "critico": "Crítico",
         "verificador": "Verificación de datos"}


def _precio(modelo):
    m = (modelo or "").lower()
    for k in PRECIOS:
        if k in m:
            return PRECIOS[k]
    return PRECIOS["*"]


def _usd(modelo, u):
    pi, po = _precio(modelo)
    return ((u.get("input_tokens") or 0) * pi + (u.get("output_tokens") or 0) * po
            + (u.get("cache_read_input_tokens") or 0) * pi * 0.1 + (u.get("cache_creation_input_tokens") or 0) * pi * 1.25) / 1e6


def leer_sesion(ruta, partes, agentes):
    """Suma los tokens de una sesión: `partes` = {clave: usd_estimado}; `agentes` = {tool_use_id: {desc, tipo}}."""
    vistos = set()
    try:
        lineas = Path(ruta).read_text(encoding="utf-8", errors="replace").splitlines()
    except OSError:
        return
    for l in lineas:
        try:
            e = json.loads(l)
        except ValueError:
            continue
        if e.get("type") != "assistant":
            continue
        m = e.get("message") or {}
        for c in m.get("content") or []:
            if isinstance(c, dict) and c.get("type") == "tool_use" and c.get("name") in ("Agent", "Task"):
                i = c.get("input") or {}
                agentes[c.get("id")] = {"desc": str(i.get("description") or i.get("subagent_type") or "ayudante")[:80],
                                        "tipo": str(i.get("subagent_type") or "")}
        mid = m.get("id")
        if not mid or mid in vistos:
            continue
        vistos.add(mid)
        clave = e.get("parent_tool_use_id") or "principal"
        partes[clave] = partes.get(clave, 0.0) + _usd(m.get("model"), m.get("usage") or {})


def medir(video):
    v = Path(video)
    partes, agentes = {}, {}
    for f in sorted(v.glob("sesion-*.jsonl")):
        leer_sesion(f, partes, agentes)
    estimado = sum(partes.values())
    real = 0.0
    if (v / "sesiones.jsonl").exists():
        for l in (v / "sesiones.jsonl").read_text(encoding="utf-8", errors="replace").splitlines():
            try:
                real += float(json.loads(l).get("coste_api_usd") or 0)
            except (ValueError, TypeError):
                pass
    escala = (real / estimado) if (estimado > 0 and real > 0) else 1.0
    por_etapa, escenas, principal = {}, [], 0.0
    for clave, usd in partes.items():
        usd *= escala
        if clave == "principal" or clave not in agentes:
            principal += usd
            continue
        a = agentes[clave]
        etapa = ETAPA.get(a["tipo"], "Otros ayudantes")
        por_etapa[etapa] = por_etapa.get(etapa, 0.0) + usd
        escenas.append({"etapa": etapa, "que": a["desc"], "usd": round(usd, 4)})
    escenas.sort(key=lambda x: -x["usd"])
    total = principal + sum(por_etapa.values())
    return {"total_usd": round(total, 4), "principal_usd": round(principal, 4),
            "por_etapa": {k: round(x, 4) for k, x in sorted(por_etapa.items(), key=lambda kv: -kv[1])},
            "escenas": escenas[:40], "n_ayudantes": len(escenas), "escala": round(escala, 3),
            "oficial_usd": round(real, 4), "medido": estimado > 0}


def probar():
    import tempfile
    d = Path(tempfile.mkdtemp())
    def msg(i, modelo, ent, sal, padre=None, uso=None):
        e = {"type": "assistant", "message": {"id": i, "model": modelo, "usage": {"input_tokens": ent, "output_tokens": sal},
             "content": uso or []}}
        if padre:
            e["parent_tool_use_id"] = padre
        return json.dumps(e)
    lineas = [
        msg("m1", "claude-sonnet-5-5", 1000, 2000, uso=[{"type": "tool_use", "id": "t1", "name": "Agent",
                    "input": {"description": "Decorado: la caja mágica", "subagent_type": "constructor-plato"}},
                    {"type": "tool_use", "id": "t2", "name": "Task", "input": {"description": "Animar acto 3", "subagent_type": "montador-acto"}}]),
        msg("m2", "claude-sonnet-5-5", 500, 8000, padre="t1"),
        msg("m2", "claude-sonnet-5-5", 500, 8000, padre="t1"),             # repetido: no cuenta dos veces
        msg("m3", "claude-sonnet-5-5", 500, 3000, padre="t2"),
        "esto no es json",
    ]
    (d / "sesion-1.jsonl").write_text("\n".join(lineas), encoding="utf-8")
    r = medir(d)
    assert r["n_ayudantes"] == 2 and r["escenas"][0]["que"].startswith("Decorado"), r
    assert abs(r["total_usd"] - (1000 * 2 + 2000 * 10 + 500 * 2 + 8000 * 10 + 500 * 2 + 3000 * 10) / 1e6) < 1e-6, r
    (d / "sesiones.jsonl").write_text(json.dumps({"coste_api_usd": 1.0}) + "\n", encoding="utf-8")
    r2 = medir(d)
    assert abs(r2["total_usd"] - 1.0) < 1e-3 and r2["oficial_usd"] == 1.0, r2                  # se escala a la cifra oficial
    assert medir(Path(tempfile.mkdtemp()))["medido"] is False                                  # sin archivos: no rompe
    print("prueba ok")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "probar":
        probar()
    elif len(sys.argv) > 1:
        try:
            r = medir(sys.argv[1])
            (Path(sys.argv[1]) / "gasto.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
            print(json.dumps(r, ensure_ascii=False))
        except Exception as e:
            print(f"no pude medir el gasto: {e}")
    else:
        print(__doc__)
