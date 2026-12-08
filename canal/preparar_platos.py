"""La biblioteca primero, sin que el agente tenga que buscar (7-dic-2026).

Antes de producir, este programa (sin IA) mira qué platós pide el video y le deja al agente, para cada uno, qué
hacer y con qué pieza:
  - «terminar»: el video retomado ya trae ese plató escrito -> se termina sobre ese archivo, no se reescribe.
  - «biblioteca»: hay una pieza con el mismo sitio en la biblioteca -> se copia y se adapta (marcas, cámaras, luz).
  - «nuevo»: no hay nada parecido -> se crea, y al publicar entra a la biblioteca para el próximo video.

Prioridad de las piezas: las que ya salieron en un video publicado («usada N») primero; nunca una pieza que vino de
este mismo video. Deja V/biblioteca-preasignada.json y .md (el .md es el que lee el agente).

    python canal/preparar_platos.py <carpeta del video>
    python canal/preparar_platos.py probar
"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CATALOGO = AQUI.parent / "biblioteca" / "CATALOGO.md"
INDICE = AQUI.parent / "biblioteca" / "indice.json"
LINEA = re.compile(r"^- `(?P<archivo>biblioteca/platos/[^`]+)` · plato · (?P<sitio>[^·]+?) · (?P<estado>[^·]+?) · "
                   r"(?:usada (?P<usos>\d+) · )?(?P<etiquetas>[^·]*)")


def catalogo(texto):
    out = []
    for ln in texto.splitlines():
        m = LINEA.match(ln.strip())
        if m:
            out.append({"archivo": m["archivo"], "sitio": m["sitio"].strip().lower(), "estado": m["estado"].strip(),
                        "usos": int(m["usos"] or 0),
                        "etiquetas": [e.strip() for e in m["etiquetas"].split(",") if e.strip()]})
    return out


def platos_pedidos(v):
    """Los platós del video: los archivos que ya trae (retomado) + los que nombra planos.md en «Los platós»."""
    nombres = []
    d = v / "escena" / "platos"
    if d.is_dir():
        nombres += [p.stem for p in sorted(d.glob("*.js"))]
    pl = v / "planos.md"
    if pl.exists():
        t = pl.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"\d+\s+platós?\s*\(([^)]+)\)", t)            # «6 platós (salon, juzgado, …)» en ESTADO/planos
        if m:
            nombres += [x.strip().lower() for x in m.group(1).split(",")]
    es = v / "ESTADO.md"
    if es.exists():
        m = re.search(r"\d+\s+platós?\s*\(([^)]+)\)", es.read_text(encoding="utf-8", errors="replace"))
        if m:
            nombres += [x.strip().lower() for x in m.group(1).split(",")]
    vistos = []
    for n in nombres:
        n = re.sub(r"[^a-z0-9_-]", "", n)
        if n and n not in vistos:
            vistos.append(n)
    return vistos


def origenes():
    """{archivo: [videos de donde salió]} desde biblioteca/indice.json (para no ofrecerle a un video su propio borrador)."""
    try:
        d = json.loads(INDICE.read_text(encoding="utf-8")).get("piezas", {})
        return {x.get("archivo"): x.get("origen") or [] for x in d.values()}
    except (OSError, ValueError):
        return {}


def asignar(v, piezas, nombre_video, orig=None):
    orig = orig or {}
    plan = {}
    for p in platos_pedidos(v):
        actual = v / "escena" / "platos" / f"{p}.js"
        lineas = len(actual.read_text(encoding="utf-8", errors="replace").splitlines()) if actual.exists() else 0
        cand = [x for x in piezas if x["sitio"] == p and nombre_video not in orig.get(x["archivo"], [])]
        cand.sort(key=lambda x: (-x["usos"], x["archivo"]))
        if lineas >= 40:
            plan[p] = {"hacer": "terminar", "archivo": f"escena/platos/{p}.js", "lineas": lineas,
                       "respaldo": [c["archivo"] for c in cand[:1]]}
        elif cand:
            plan[p] = {"hacer": "biblioteca", "pieza": cand[0]["archivo"], "usos": cand[0]["usos"],
                       "respaldo": [c["archivo"] for c in cand[1:2]], "borrador": lineas}
        elif lineas:
            plan[p] = {"hacer": "terminar", "archivo": f"escena/platos/{p}.js", "lineas": lineas, "respaldo": []}
        else:
            plan[p] = {"hacer": "nuevo"}
    return plan


def escribir(v, plan):
    (v / "biblioteca-preasignada.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    t = ["# Platós de este video: qué hacer con cada uno (lo decidió el programa, no se discute)", ""]
    for p, x in plan.items():
        if x["hacer"] == "terminar":
            t.append(f"- **{p}**: TERMINAR sobre `escena/platos/{p}.js` (ya trae {x['lineas']} líneas). No lo reescribas: "
                     f"solo completa lo que falte y corrige lo que la foto muestre mal.")
        elif x["hacer"] == "biblioteca":
            t.append(f"- **{p}**: COPIAR `../{x['pieza']}` (usada en {x['usos']} videos) a `escena/platos/{p}.js` y adaptar "
                     f"marcas, cámaras y luz a la ficha." + (f" Si no encaja, respaldo: `../{x['respaldo'][0]}`." if x["respaldo"] else "")
                     + (f" Si ninguna encaja con la época y el lugar, termina el borrador que ya trae el video ({x['borrador']} líneas)."
                        if x.get("borrador") else ""))
        else:
            t.append(f"- **{p}**: NUEVO (no hay nada parecido en la biblioteca).")
    (v / "biblioteca-preasignada.md").write_text("\n".join(t) + "\n", encoding="utf-8")
    return "\n".join(t)


def probar():
    import tempfile
    cat = catalogo("""- `biblioteca/platos/plato-calle-7459.js` · plato · calle · en prueba · usada 2 · arbol, calle · foto
- `biblioteca/platos/plato-calle-bec6.js` · plato · calle · en prueba · adoquin, calle · foto
- `biblioteca/platos/plato-patio-9243.js` · plato · patio · en prueba · usada 2 · arbol · foto
- `biblioteca/escenas/escena-x.js` · escena · x · en prueba · nada""")
    assert len(cat) == 3 and cat[0]["usos"] == 2
    with tempfile.TemporaryDirectory() as d:
        v = Path(d) / "20261202-2347-c1-es"
        (v / "escena" / "platos").mkdir(parents=True)
        (v / "escena" / "platos" / "salon.js").write_text("x\n" * 50)
        (v / "ESTADO.md").write_text("- [x] Puerta 4 · planos.md: 22 planos, 3 platós (salon, calle, juzgado), 5 actos.")
        plan = asignar(v, cat, v.name)
        assert plan["salon"]["hacer"] == "terminar"
        assert plan["calle"] == {"hacer": "biblioteca", "pieza": "biblioteca/platos/plato-calle-7459.js", "usos": 2,
                                 "respaldo": ["biblioteca/platos/plato-calle-bec6.js"], "borrador": 0}, plan["calle"]
        assert plan["juzgado"]["hacer"] == "nuevo"
        assert "TERMINAR" in escribir(v, plan)
    print("preparar_platos: 5 pruebas ok")


if __name__ == "__main__":
    if sys.argv[1:2] == ["probar"]:
        probar()
    elif len(sys.argv) > 1:
        v = Path(sys.argv[1])
        if not v.is_dir():
            print("sin carpeta de video todavía: nada que preparar")
            sys.exit(0)
        piezas = catalogo(CATALOGO.read_text(encoding="utf-8")) if CATALOGO.exists() else []
        plan = asignar(v, piezas, v.name, origenes())
        if not plan:
            print("el video todavía no tiene planos: el agente sigue la regla de la biblioteca de siempre")
            sys.exit(0)
        print(escribir(v, plan))
    else:
        print(__doc__)
