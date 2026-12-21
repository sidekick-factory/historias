"""Estado de la fábrica en lenguaje simple (8): una página para entender qué pasó, por qué falló y qué se reutilizó.

    python canal/estado.py <carpeta de salida>      # escribe index.html (el workflow la deja en gh-pages/estado/)
"""
import html
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REPO = "sidekick-factory/historias"


def lee(p, d):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return d


def por_que(r):
    """La razón, en palabras de todos los días."""
    if r.get("ok"):
        if r.get("render") == "kaggle" and r.get("render_real") != "kaggle":
            return "Terminó bien, pero el armado se pidió en Kaggle y se hizo en " + str(r.get("render_real")) + "."
        return "Terminó bien."
    ke = r.get("kaggle_estado") or {}
    if ke.get("estado") in ("falló", "no disponible"):
        return "Kaggle no pudo (" + str(ke.get("detalle", ""))[:90] + "); no llegó al video final."
    return "Se cortó por tiempo antes de terminar el armado final: la fábrica agota las horas que GitHub da por corrida. Se guarda lo hecho para retomarlo."


def main(salida):
    regs = []
    for l in (RAIZ / "canal" / "registro.jsonl").read_text(encoding="utf-8").splitlines():
        try:
            regs.append(json.loads(l))
        except ValueError:
            pass
    hechos = {str(r.get("nombre")) for r in regs if r.get("ok")}
    from datetime import date, timedelta
    hace7, con_boton = (date.today() - timedelta(days=6)).isoformat(), set()
    regs = regs[::-1][:40]
    piezas = lee(RAIZ / "biblioteca" / "indice.json", {}).get("piezas", {})
    activas = [p for p in piezas.values() if p.get("estado") != "retirada" and not p.get("plantilla")]
    usadas = sum(1 for p in activas if p.get("usos"))
    total = len(regs)
    ok = sum(1 for r in regs if r.get("ok"))
    kag = sum(1 for r in regs if r.get("render_real") == "kaggle")
    fila = lee(RAIZ / "canal" / "fila.json", {})
    pesos = lee(RAIZ / "canal" / "pesos-nichos.json", {})
    filas = []
    for r in regs:
        color = "#2e7d32" if r.get("ok") else "#c62828"
        run = r.get("run")
        enlace = f'<a href="https://github.com/{REPO}/actions/runs/{run}">ver corrida</a>' if run else ""
        if not r.get("ok") and str(r.get("nombre", "")) not in hechos and str(r.get("fecha", "")) >= hace7 \
                and r.get("nombre") not in con_boton:   # 21-dic: botón de retomar (el paquete dura 7 días), una vez por historia
            con_boton.add(r.get("nombre"))
            enlace += f' · <a href="https://github.com/{REPO}/actions/workflows/retomar.yml">retomar</a>'
        filas.append(f'<tr><td>{html.escape(str(r.get("fecha", "")))}</td><td>{html.escape(str(r.get("nombre", ""))[:34])}</td>'
                     f'<td style="color:{color}">{"listo" if r.get("ok") else "no terminó"}</td>'
                     f'<td>{html.escape(str(r.get("render")))} → {html.escape(str(r.get("render_real")))}</td>'
                     f'<td>{html.escape(por_que(r))}</td><td>{enlace}</td></tr>')
    ch = "".join(f"<li>{html.escape(k)}: peso {v.get('peso', 1)}</li>" for k, v in pesos.items()) or "<li>Aún sin datos: todos pesan igual.</li>"
    pagina = f"""<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Estado de la fábrica</title><style>body{{font:15px system-ui;margin:16px;background:#111;color:#eee;max-width:1100px}}
.k{{display:flex;gap:12px;flex-wrap:wrap}}.c{{background:#1c1c1c;border-radius:10px;padding:12px 16px;min-width:140px}}.c b{{font-size:26px;display:block}}
table{{border-collapse:collapse;width:100%;margin-top:12px}}td{{border-bottom:1px solid #333;padding:6px;vertical-align:top;font-size:13px}}a{{color:#8ab4f8}}</style>
<h2>Estado de la fábrica</h2>
<div class="k"><div class="c"><b>{ok}/{total}</b>videos terminados (últimos {total})</div>
<div class="c"><b>{kag}</b>armados en Kaggle</div><div class="c"><b>{usadas}/{len(activas)}</b>piezas de la biblioteca ya usadas</div>
<div class="c"><b>{'en pausa' if fila.get('pausa') else 'activa'}</b>cadena ({fila.get('simultaneas', '?')} a la vez)</div></div>
<p>Biblioteca: <a href="biblioteca/hoja.html">hoja de contacto</a> (solo para mirar; nada espera por ella).</p>
<h3>Qué nicho sale más (lo ajusta el maestro cada lunes)</h3><ul>{ch}</ul>
<h3>Últimos videos</h3><table><tr><td><b>Día</b></td><td><b>Video</b></td><td><b>Resultado</b></td><td><b>Armado pedido → real</b></td><td><b>Por qué</b></td><td></td></tr>{''.join(filas)}</table>"""
    out = Path(salida)
    out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(pagina, encoding="utf-8")
    print(f"estado: {total} videos, {ok} listos")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "estado")
