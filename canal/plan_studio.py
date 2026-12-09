"""Plan del día que deja Kresko Studio (issue «studio», campo `plan`). Misma regla que Studio (KS.planNormal):
- producir: historias nuevas por día (1-6).
- activa: si la fábrica produce sola. Sin dato = apagada (no gasta sin que lo digas).
- seguir: true = «Seguir produciendo»: una historia tras otra, sin tope por día (solo frena «Produce sola» apagada u «Hoy no producir»).
- youtube: «publico» (sale por Buffer, que está verificado: queda público) o «privado» (API propia: YouTube la deja privada). Sin dato = publico.
- motorVideo: «perillas» (motor nuevo: guion + ficha, decorados del catálogo) o «actual» (historia.yml). Sin dato = perillas (9-dic).
- sinProducir / sinPublicar: día (AAAA-MM-DD, hora Argentina) en que NO se produce / NO se publica. Al día siguiente vuelve sola.
Si no se puede leer, devuelve None y cada quien usa lo suyo de siempre (canal/fila.json, tope de subidas)."""
import json
import re
import subprocess
from datetime import datetime, timedelta, timezone

REPO = "sidekick-factory/historias"
OPCIONES = range(1, 7)
DEF = 4


def hoy():
    return (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")


def normal(x):
    x = x if isinstance(x, dict) else {}
    try:
        n = int(float(x.get("producir")))
    except (TypeError, ValueError):
        n = DEF
    dia = lambda v: v if isinstance(v, str) and re.fullmatch(r"\d{4}-\d\d-\d\d", v) else ""
    return {"producir": n if n in OPCIONES else DEF, "activa": x.get("activa") is True,
            "sinProducir": dia(x.get("sinProducir")), "sinPublicar": dia(x.get("sinPublicar")), "redes": x.get("redes") is True,
            "youtube": "privado" if x.get("youtube") == "privado" else "publico", "seguir": x.get("seguir") is True,
            "motorVideo": "actual" if x.get("motorVideo") == "actual" else "perillas"}


def leer():
    try:
        r = subprocess.run(["gh", "issue", "list", "-R", REPO, "--label", "studio", "--state", "open", "--limit", "1", "--json", "body"],
                           capture_output=True, text=True, timeout=60)
        lista = json.loads(r.stdout or "[]")
        m = re.search(r"```json\s*(\{[\s\S]*?\})\s*```", (lista[0]["body"] if lista else "") or "")
        plan = json.loads(m.group(1)).get("plan") if m else None
        return normal(plan) if plan is not None else None
    except Exception:
        return None


def produce_hoy(p, dia=None):
    return bool(p and p["activa"] and p["sinProducir"] != (dia or hoy()))


def publica_hoy(p, dia=None):
    return not (p and p["sinPublicar"] == (dia or hoy()))


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "probar":
        assert normal(None) == {"producir": 4, "activa": False, "sinProducir": "", "sinPublicar": "", "redes": False, "youtube": "publico", "seguir": False, "motorVideo": "perillas"}
        assert normal({"seguir": True})["seguir"] is True and normal({"seguir": "si"})["seguir"] is False
        assert normal({"producir": 9, "activa": "si"})["producir"] == 4 and normal({"activa": "si"})["activa"] is False
        p = normal({"producir": 2, "activa": True, "sinProducir": "2026-12-08"})
        assert not produce_hoy(p, "2026-12-08") and produce_hoy(p, "2026-12-09")
        assert publica_hoy(None) and not publica_hoy(normal({"sinPublicar": "2026-12-08"}), "2026-12-08")
        assert not produce_hoy(None)
        assert normal({"motorVideo": "actual"})["motorVideo"] == "actual" and normal({"motorVideo": "x"})["motorVideo"] == "perillas"
        print("plan_studio: pruebas ok")
    else:
        print(json.dumps(leer(), ensure_ascii=False))
