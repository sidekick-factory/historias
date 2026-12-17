"""Plan del día que deja Kresko Studio (issue «studio», campo `plan`). Misma regla que Studio (KS.planNormal):
- producir: historias nuevas por día (1-6).
- activa: si la fábrica produce sola. Sin dato = apagada (no gasta sin que lo digas).
- seguir: true = «Seguir produciendo»: una historia tras otra, sin tope por día (solo frena «Produce sola» apagada u «Hoy no producir»).
- youtube: «publico» (sale por Buffer, que está verificado: queda público) o «privado» (API propia: YouTube la deja privada). Sin dato = publico.
- motorVideo: «perillas» (motor nuevo: guion + ficha, decorados del catálogo) o «actual» (historia.yml). Sin dato = perillas (9-dic).
- freno: 15-dic, «Freno por reserva»: con esta cantidad de historias por aprobar, la producción AUTOMÁTICA espera y sigue sola
  cuando se aprueba alguna (0 = sin freno; sin dato = 10). Los videos pedidos a mano no lo miran.
- sinProducir / sinPublicar: día (AAAA-MM-DD, hora Argentina) en que NO se produce / NO se publica. Al día siguiente vuelve sola.
Si no se puede leer, devuelve None y cada quien usa lo suyo de siempre (canal/fila.json, tope de subidas)."""
import json
import re
import subprocess
from datetime import datetime, timedelta, timezone

REPO = "sidekick-factory/historias"
OPCIONES = range(1, 7)
DEF = 4
FRENO_DEF = 10

# 15-dic: pedidos de Studio («Hacer un video»): lista `pedidos` del mismo issue; cada uno {id, hora, tema, idioma, traducir}
ID_PEDIDO = re.compile(r"p-[a-z0-9]{4,24}")
DIAS_PEDIDO = 7


def hoy():
    return (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")


def normal(x):
    x = x if isinstance(x, dict) else {}
    try:
        n = int(float(x.get("producir")))
    except (TypeError, ValueError):
        n = DEF
    dia = lambda v: v if isinstance(v, str) and re.fullmatch(r"\d{4}-\d\d-\d\d", v) else ""
    try:
        fr = int(float(x.get("freno")))
    except (TypeError, ValueError):
        fr = FRENO_DEF
    return {"freno": fr if 0 <= fr <= 50 else FRENO_DEF, "producir": n if n in OPCIONES else DEF, "activa": x.get("activa") is True,
            "sinProducir": dia(x.get("sinProducir")), "sinPublicar": dia(x.get("sinPublicar")), "redes": x.get("redes") is True,
            "youtube": "privado" if x.get("youtube") == "privado" else "publico", "seguir": x.get("seguir") is True,
            "motorVideo": "actual" if x.get("motorVideo") == "actual" else "perillas"}


def pedidos_validos(lista, ahora=None):
    """Los pedidos bien formados y de los últimos 7 días, del más viejo al más nuevo, sin ids repetidos. Pura.
    El tema es texto suelto: una línea, sin comillas raras y corto (viaja como dato, nunca como orden)."""
    ahora = ahora or datetime.now(timezone.utc)
    out, vistos = [], set()
    for x in lista if isinstance(lista, list) else []:
        if not isinstance(x, dict) or not ID_PEDIDO.fullmatch(str(x.get("id") or "")) or x["id"] in vistos:
            continue
        try:
            hora = datetime.fromisoformat(str(x.get("hora")).replace("Z", "+00:00"))
            if hora.tzinfo is None or not (timedelta(minutes=-10) <= ahora - hora <= timedelta(days=DIAS_PEDIDO)):
                continue
        except ValueError:
            continue
        vistos.add(x["id"])
        out.append({"id": x["id"], "hora": hora, "tema": re.sub(r"[\s`\x00-\x1f]+", " ", str(x.get("tema") or "")).strip()[:300],
                    "idioma": x.get("idioma") if x.get("idioma") in ("es-MX", "en") else "", "traducir": x.get("traducir") is not False,
                    # 17-dic: «retomar» = el nombre EXACTO de un paquete a medias que este pedido debe terminar (sí o sí, sin gastar desde cero)
                    "retomar": str(x.get("retomar")) if re.fullmatch(r"\d{8}-\d{4}-c\d-[a-z0-9-]{3,80}", str(x.get("retomar") or "")) else ""})
    return sorted(out, key=lambda p: p["hora"])


def desde_cuerpo(texto):
    """El bloque json de un texto cualquiera (por ejemplo, cómo era la hoja de Studio ANTES de editarla). {} si no hay. Pura."""
    try:
        m = re.search(r"```json\s*(\{[\s\S]*?\})\s*```", texto or "")
        d = json.loads(m.group(1)) if m else {}
        return d if isinstance(d, dict) else {}
    except ValueError:
        return {}


def leer_todo():
    """El bloque json completo del issue «studio» (o None si no se pudo leer)."""
    try:
        r = subprocess.run(["gh", "issue", "list", "-R", REPO, "--label", "studio", "--state", "open", "--limit", "1", "--json", "body"],
                           capture_output=True, text=True, timeout=60)
        lista = json.loads(r.stdout or "[]")
        m = re.search(r"```json\s*(\{[\s\S]*?\})\s*```", (lista[0]["body"] if lista else "") or "")
        d = json.loads(m.group(1)) if m else None
        return d if isinstance(d, dict) else None
    except Exception:  # noqa: BLE001
        return None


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
        assert normal({"freno": 0})["freno"] == 0 and normal({"freno": "x"})["freno"] == 10
        ya = datetime(2026, 12, 15, 15, tzinfo=timezone.utc)
        ped = pedidos_validos([{"id": "p-bbbb", "hora": "2026-12-15T14:00:00Z", "tema": "a\n`b`  c", "idioma": "fr", "traducir": False},
                               {"id": "p-aaaa", "hora": "2026-12-15T13:00:00.000Z", "idioma": "en"}, {"id": "p-aaaa", "hora": "2026-12-15T13:30:00Z"},
                               {"id": "$(x)", "hora": "2026-12-15T13:00:00Z"}, {"id": "p-viejo", "hora": "2026-12-01T13:00:00Z"}, {"id": "p-mal1", "hora": "x"}, 7], ya)
        assert [p["id"] for p in ped] == ["p-aaaa", "p-bbbb"] and ped[0]["traducir"] and ped[0]["idioma"] == "en"
        assert ped[1]["tema"] == "a b c" and ped[1]["idioma"] == "" and not ped[1]["traducir"] and pedidos_validos(None) == []
        assert normal(None) == {"freno": 10, "producir": 4, "activa": False, "sinProducir": "", "sinPublicar": "", "redes": False, "youtube": "publico", "seguir": False, "motorVideo": "perillas"}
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
