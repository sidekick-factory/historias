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
sys.exit(1 if fallos else 0)
