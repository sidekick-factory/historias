"""El maestro semanal (8): aprende de las vistas y ajusta la fábrica, sin borrar ni retirar nada por su cuenta.

    python canal/maestro.py <carpeta con medidas/>      # en el workflow: la rama gh-pages

Qué hace cada semana:
  1. Junta cada historia publicada con sus vistas (medidas/youtube.json; TikTok por video si algún día existe
     medidas/tiktok-videos.json). Los videos privados o de menos de 2 días no cuentan: aún no dicen nada.
  2. Pesos de nichos (canal/pesos-nichos.json): el nicho que rinde sale más seguido. Se mueve despacio (mín. 3 videos
     medidos por nicho, entre 0,5 y 2) para no casarse con una racha.
  3. Notas de piezas (biblioteca/indice.json): cada pieza guarda las vistas medias de los videos que la usaron.
     Las vistas bajas solo bajan la prioridad, y recién con 3 semanas o más de datos. Nunca retira.
  4. Propuestas para Stephano (canal/maestro.md): piezas con 2 fallos o más quedan «propuesta: retirar» hasta su sí;
     piezas usadas en un video aprobado no se proponen sin que él lo vea.
"""
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CANAL = RAIZ / "canal"
HOY = datetime.now(timezone.utc) - timedelta(hours=3)


def lee(p, defecto):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return defecto


def lineas(p):
    out = []
    for l in (Path(p).read_text(encoding="utf-8").splitlines() if Path(p).exists() else []):
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def nicho_de(corto, nichos):
    return next((n["nicho"] for n in nichos if corto and n["nicho"].startswith(corto[:40])), corto or "")


def main(medidas_dir):
    md = Path(medidas_dir) / "medidas"
    yt = lee(md / "youtube.json", {}).get("videos", {})
    tt = lee(md / "tiktok-videos.json", {}).get("videos", {})          # {nombre: vistas} si algún día se mide por video
    nichos = lee(CANAL / "nichos.json", [])
    reg = {x.get("nombre"): x for x in lineas(CANAL / "registro.jsonl")}
    subidas = lineas(CANAL / "subidas.jsonl")

    # 1. cada historia publicada con sus vistas
    medidos = {}                                   # nombre -> {vistas, nicho, dias}
    for s in subidas:
        v = yt.get(s.get("video") or "")
        if not s.get("ok") or not v or v.get("estado") not in ("public", "unlisted"):
            continue
        dias = (HOY.date() - datetime.strptime(s.get("dia", HOY.strftime("%Y-%m-%d")), "%Y-%m-%d").date()).days
        if dias < 2:
            continue
        n = s["nombre"]
        vistas = v["vistas"] + int(tt.get(n, 0) or 0)
        medidos[n] = {"vistas": vistas, "nicho": nicho_de((reg.get(n) or {}).get("nicho", ""), nichos), "dias": dias,
                      "idioma": s.get("idioma")}

    # 2. pesos de nichos
    pesos_f = CANAL / "pesos-nichos.json"
    pesos = lee(pesos_f, {})
    media_total = (sum(m["vistas"] for m in medidos.values()) / len(medidos)) if medidos else 0
    for n in nichos:
        vs = [m["vistas"] for m in medidos.values() if m["nicho"] == n["nicho"]]
        clave = n["nicho"].split(":")[0]
        viejo = float(pesos.get(clave, {}).get("peso", 1.0))
        if len(vs) >= 3 and media_total > 0:
            objetivo = max(0.5, min(2.0, (sum(vs) / len(vs)) / media_total))
            nuevo = round(viejo * 0.6 + objetivo * 0.4, 2)          # despacio: 40 % hacia lo medido por semana
        else:
            nuevo = viejo
        pesos[clave] = {"peso": nuevo, "videos_medidos": len(vs), "vistas_medias": round(sum(vs) / len(vs)) if vs else None}
    pesos_f.write_text(json.dumps(pesos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    # 3. notas de piezas
    idx_f = RAIZ / "biblioteca" / "indice.json"
    indice = lee(idx_f, {"piezas": {}})
    aprobados = {s["nombre"] for s in subidas if s.get("ok")}
    propuestas, subieron, bajaron = [], [], []
    for pid, f in indice.get("piezas", {}).items():
        usados = [medidos[u] for u in f.get("usos", []) if u in medidos]
        if usados:
            nota = round(sum(m["vistas"] for m in usados) / len(usados))
            antes = f.get("nota")
            f["nota"] = nota
            semanas = max(m["dias"] for m in usados) // 7
            if media_total and nota >= 1.5 * media_total and f.get("prioridad") != "alta":
                f["prioridad"] = "alta"; subieron.append(pid)
            elif media_total and nota < 0.5 * media_total and semanas >= 3 and f.get("prioridad") != "baja":
                f["prioridad"] = "baja"; bajaron.append(pid)
            elif antes is None:
                f.setdefault("prioridad", "normal")
        if len(f.get("fallos", [])) >= 2 and f.get("estado") != "retirada" and not f.get("propuesta"):
            en_aprobado = any(o in aprobados for o in f.get("origen", []) + f.get("usos", []))
            f["propuesta"] = "retirar (ver con Stephano)" if en_aprobado else "retirar"
            propuestas.append(pid)
    idx_f.write_text(json.dumps(indice, ensure_ascii=False, indent=1), encoding="utf-8")

    # 4. informe corto para Stephano (Studio lo puede mostrar)
    hace7 = (HOY - timedelta(days=7)).strftime("%Y-%m-%d")
    nuevas = [p for p, f in indice.get("piezas", {}).items() if f.get("entro", "") >= hace7 and not f.get("plantilla")]
    txt = [f"# Maestro semanal · {HOY:%Y-%m-%d}", "",
           f"- Videos con datos: {len(medidos)} (los privados no cuentan)." if medidos else
           "- Todavía no hay videos públicos con datos: el maestro no movió nada.",
           f"- Piezas nuevas esta semana: {len(nuevas)}. Subieron de prioridad: {len(subieron)}. Bajaron: {len(bajaron)}.",
           f"- Propuestas de retirar (esperan tu sí): {len(propuestas)}.", "", "## Nichos", ""]
    for k, p in pesos.items():
        txt.append(f"- {k}: peso {p['peso']} · {p['videos_medidos']} videos · vistas medias {p['vistas_medias'] or '—'}")
    if propuestas:
        txt += ["", "## Propuestas de retirar", ""] + [f"- `{p}`: {'; '.join(indice['piezas'][p]['fallos'][:2])}" for p in propuestas]
    (CANAL / "maestro.md").write_text("\n".join(txt) + "\n", encoding="utf-8")
    print("\n".join(txt))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
