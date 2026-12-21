"""Prueba de «retomar» (7-dic-2026): se descarta por la historia (descartados.txt), no por el hueco en la fila.
    python3 canal/probar_retomar.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import retomar as r


def art(n, i, t="2026-12-03T12:00:00Z"):
    return {"name": "video-" + n, "id": i, "created_at": t, "expired": False}


def reg(*filas):
    return [{"nombre": n, "ok": ok} for n, ok in filas]


fallos = 0


def prueba(texto, cond):
    global fallos
    print(("ok   " if cond else "FALLA"), texto)
    fallos += not cond


# 7-dic: el hueco ya usado por otra tanda NO alcanza para descartar (así se perdían Mehmed II y el aceite de ensalada)
R = reg(("20261202-2347-c3-es-mx-historia", False), ("20261203-0653-c3-es-mx-historia", True))
prueba("retoma aunque otra tanda haya usado su hueco (la historia puede ser otra)",
       len(r.candidatos_a_retomar(R, [art("20261202-2347-c3-es-mx-historia", 1)], "es-MX")) == 1)
prueba("no retoma un paquete descartado por historia repetida",
       r.candidatos_a_retomar(reg(("20261202-2347-c5-es-mx-hackers", False)), [art("20261202-2347-c5-es-mx-hackers", 7)], "es-MX",
                              {"20261202-2347-c5-es-mx-hackers"}) == [])
prueba("sigue retomando un hueco que nadie terminó",
       len(r.candidatos_a_retomar(reg(("20261203-0652-c1-es-mx-estafas", False)), [art("20261203-0652-c1-es-mx-estafas", 2)], "es-MX")) == 1)
prueba("no retoma lo que ya salió con su mismo nombre",
       r.candidatos_a_retomar(reg(("20261203-0653-c5-es-mx-hackers", False), ("20261203-0653-c5-es-mx-hackers", True)),
                              [art("20261203-0653-c5-es-mx-hackers", 3)], "es-MX") == [])
prueba("un hueco de otro idioma no tapa al de este idioma",
       len(r.candidatos_a_retomar(reg(("20261203-0652-c3-en-historia", True), ("20261202-2347-c3-es-mx-historia", False)),
                                  [art("20261202-2347-c3-es-mx-historia", 4)], "es-MX")) == 1)
prueba("sigue sin retomar paquetes de «Convertir idioma» ni intentados dos veces",
       r.candidatos_a_retomar(reg(("20261204-v4d34-es-mx-historia", False), ("20261203-0653-c9-es-mx-x", False), ("20261203-0653-c9-es-mx-x", False)),
                              [art("20261204-v4d34-es-mx-historia", 5), art("20261203-0653-c9-es-mx-x", 6)], "es-MX") == [])

# 21-dic: el botón «Retomar una historia cortada»
CORT = [{"nombre": "20261221-1133-c1-en-estafas-timos-y-trampas", "ok": False, "pedido": "p-mxxdjcio", "idioma": "en",
         "gasto": {"total_usd": 13.5, "por_etapa": {"Decorados": 6.9, "Animación": 2.6}}},
        {"nombre": "20261219-2217-c1-es-mx-hackers", "ok": False}, {"nombre": "20261219-2217-c1-es-mx-hackers", "ok": True},
        {"nombre": "20261218-0900-c2-en-historia", "ok": False, "sin_traduccion": True},
        {"nombre": "20261221-v0758-en-hackers", "ok": False}]
ARTS = [art("20261221-1133-c1-en-estafas-timos-y-trampas", 11, "2026-12-21T20:19:00Z"),
        art("20261219-2217-c1-es-mx-hackers", 12, "2026-12-20T07:00:00Z"),
        art("20261218-0900-c2-en-historia", 13, "2026-12-18T15:00:00Z"),
        art("20261221-v0758-en-hackers", 14, "2026-12-21T14:00:00Z")]
cs = r.cortadas(CORT, ARTS)
prueba("el botón ve las cortadas con paquete, la más nueva primero",
       [c["nombre"] for c in cs] == ["20261221-1133-c1-en-estafas-timos-y-trampas", "20261218-0900-c2-en-historia"])
prueba("el botón no retoma lo que ya salió bien ni las conversiones de idioma",
       all(c["nombre"] not in ("20261219-2217-c1-es-mx-hackers", "20261221-v0758-en-hackers") for c in cs))
prueba("el botón sí retoma aunque ya se haya intentado dos veces (apretarlo es a propósito)",
       len(r.cortadas([{"nombre": "20261218-0900-c2-en-x", "ok": False}] * 2, [art("20261218-0900-c2-en-x", 1)])) == 1)
prueba("el botón no retoma un paquete vencido",
       r.cortadas(CORT[:1], [dict(ARTS[0], expired=True)]) == [])
prueba("el botón no retoma una historia descartada por repetida",
       r.cortadas(CORT[:1], ARTS[:1], {"20261221-1133-c1-en-estafas-timos-y-trampas"}) == [])
prueba("con dos paquetes del mismo nombre usa el más nuevo (el de la última retoma, con más avance)",
       r.cortadas(CORT[:1], [ARTS[0], dict(ARTS[0], id=99, created_at="2026-12-22T03:00:00Z")])[0]["art"] == 99)
prueba("la orden lleva el nombre exacto, su pedido y su traducción (no empieza de cero)",
       r.orden_boton(cs[0]) == ["carril=1", "retomar=20261221-1133-c1-en-estafas-timos-y-trampas", "traducir=si", "pedido=p-mxxdjcio"])
prueba("una pedida en un solo idioma sigue sin traducción", "traducir=no" in r.orden_boton(cs[1]))
VIVA = [{"status": "in_progress", "display_title": "Historia carril 1 · pedido p-mxxdjcio · retoma 20261221-1133-c1-en-estafas-timos-y-trampas"}]
prueba("no la lanza dos veces si ya está en marcha", r.en_marcha(cs[0]["nombre"], "p-mxxdjcio", VIVA) is not None)
prueba("una corrida terminada no cuenta como en marcha",
       r.en_marcha(cs[0]["nombre"], "p-mxxdjcio", [dict(VIVA[0], status="completed")]) is None)
prueba("otra historia en marcha no la frena",
       r.en_marcha(cs[1]["nombre"], None, VIVA) is None)
prueba("el nombre del botón exige el formato de siempre", not r.NOMBRE_OK.fullmatch("$(rm -rf x)") and r.NOMBRE_OK.fullmatch(cs[0]["nombre"]))
prueba("el resumen dice lo que ya estaba hecho", "Animación, Decorados" in "\n".join(r.resumen(cs[0])))
sys.exit(1 if fallos else 0)
