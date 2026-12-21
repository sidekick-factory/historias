"""Deja el vídeo terminado para aprobar: el máster y su miniatura en la rama gh-pages, y una lista de aprobación
(issue con la etiqueta `aprobacion-historias`). Si no hubo máster, lo apunta como fallo. Siempre apunta la corrida en
canal/registro.jsonl (lo lee Studio).

    python canal/publicar.py <carpeta del vídeo> <idioma> <nicho> <render>
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timedelta
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
RAIZ = Path(__file__).resolve().parent.parent


def sh(*c, check=True, cwd=None):
    r = subprocess.run(c, cwd=cwd, capture_output=True, text=True)
    if check and r.returncode:
        print(f"$ {' '.join(c)}\n{r.stdout}{r.stderr}")
        raise SystemExit(1)
    return r.stdout.strip()


def git_id(cwd):
    sh("git", "config", "user.name", "fabrica-bot", cwd=cwd)
    sh("git", "config", "user.email", "fabrica-bot", cwd=cwd)  # git no exige que sea un correo


LIMITE_MB = 95        # GitHub rechaza archivos de más de 100 MB: se publica con margen


def _duracion(mp4):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
                       capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def comprimir_para_publicar(master, ligero, limite_mb=LIMITE_MB):
    """Baja el peso del master lo MÍNIMO para entrar en el límite: reparte limite_mb entre los segundos del video
    (menos el sonido, que se copia igual) y deja que el compresor use todo ese peso con calidad alta (crf 14 con techo).
    Si aun así se pasa, sube el crf de a poco. Devuelve la ruta del archivo ligero o None si no pudo."""
    limite = limite_mb * 1024 * 1024
    dur = _duracion(master)
    if dur <= 0:
        return None
    audio_bps = 192_000
    video_bps = int(limite * 0.96 * 8 / dur - audio_bps)         # 4 % de margen para el contenedor y los desvíos
    if video_bps < 1_000_000:
        video_bps = 1_000_000
    for crf, factor in (("14", 1.0), ("16", 0.94), ("18", 0.88), ("21", 0.8), ("24", 0.7)):
        techo = int(video_bps * factor)
        rr = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(master), "-c:v", "libx264", "-preset", "medium",
                             "-crf", crf, "-maxrate", str(techo), "-bufsize", str(techo * 2), "-pix_fmt", "yuv420p",
                             "-c:a", "copy", "-movflags", "+faststart", str(ligero)])
        if rr.returncode == 0 and Path(ligero).is_file() and Path(ligero).stat().st_size <= limite:
            print(f"el master pesaba {Path(master).stat().st_size / 1048576:.1f} MB: se publica recomprimido "
                  f"({Path(ligero).stat().st_size / 1048576:.1f} MB, ~{techo / 1e6:.1f} Mbps, crf {crf})")
            return ligero
    return None


def titulos(desc: str) -> list[str]:
    # 9: los créditos de sonido («Sound: ...») nunca son un título (el 3-dic uno salió así); la regla vive en titulos.py
    from titulos import titulos_reales
    return titulos_reales(desc)


def main():
    v = Path(sys.argv[1])
    idioma, nicho, render = sys.argv[2], sys.argv[3], sys.argv[4]
    nombre = v.name
    fecha = (datetime.utcnow() - timedelta(hours=3)).strftime("%Y-%m-%d")
    master = v / "renders" / f"{nombre}.mp4"
    # 9: si el agente no dejó los títulos, se escriben aquí (Gemini gratis o la primera frase del guion); nunca frena
    subprocess.run([sys.executable, str(Path(__file__).resolve().parent / "titulos.py"), str(v)], check=False)
    desc = (v / "renders" / "descripcion.txt").read_text(encoding="utf-8") if (v / "renders" / "descripcion.txt").exists() else ""
    guion = (v / "guion.txt").read_text(encoding="utf-8").strip() if (v / "guion.txt").exists() else ""
    voz = json.loads((v / "voz" / "voz.json").read_text(encoding="utf-8")) if (v / "voz" / "voz.json").exists() else {}
    tiempos = ""
    for f in ("kaggle-tiempos.txt",):
        if (v / "renders" / f).exists():
            tiempos = (v / "renders" / f).read_text().strip()
    # cuánto costó: lo que dice cada sesión de Claude (equivalente API; con el plan no se paga aparte) y si Gemini hizo el guion
    coste = 0.0
    if (v / "sesiones.jsonl").exists():
        for l in (v / "sesiones.jsonl").read_text(encoding="utf-8").splitlines():
            try:
                coste += float(json.loads(l).get("coste_api_usd") or 0)
            except ValueError:
                pass
    # 4-dic: horas de Kaggle que gastó este video (para el tope semanal). Se leen de kaggle-tiempos.txt (minutos u horas);
    # si el archivo no se entiende pero el render fue en Kaggle, se cuentan 3 h por prudencia.
    kaggle_horas = 0.0
    if tiempos:
        import re as _re
        _m = _re.findall(r"(\d+(?:[.,]\d+)?)\s*(h|min|m|s)\b", tiempos.lower())
        _seg = sum(float(n.replace(",", ".")) * {"h": 3600, "min": 60, "m": 60, "s": 1}[u] for n, u in _m)
        kaggle_horas = round(_seg / 3600, 2) if _seg else 3.0
    gem = json.loads((v / "gemini.json").read_text(encoding="utf-8")) if (v / "gemini.json").exists() else None
    ke = v / "renders" / "kaggle-estado.json"
    kaggle_estado = json.loads(ke.read_text(encoding="utf-8")) if ke.exists() else None
    # 4-dic: estado del cierre (lo deja revisar_cierre.py) y contador de la biblioteca para la pantalla «Biblioteca» de Studio
    ce = v / "cierre-estado.json"
    try:
        cierre_e = json.loads(ce.read_text(encoding="utf-8")) if ce.exists() else {}
    except ValueError:
        cierre_e = {}
    uso = {"platos": 0, "reutilizada": 0, "adaptada": 0, "nueva": 0, "descartada": 0}
    ficheros = list((v / "biblioteca-uso").glob("*.json")) if (v / "biblioteca-uso").is_dir() else []
    if (v / "biblioteca-uso.json").exists():
        ficheros.append(v / "biblioteca-uso.json")
    for f in ficheros:
        try:
            d = json.loads(f.read_text(encoding="utf-8"))
        except ValueError:
            continue
        for u in (d if isinstance(d, list) else [d]):
            c = (u or {}).get("como", "")
            if c in uso:
                uso[c] += 1
                if c != "descartada":
                    uso["platos"] += 1
    # 8-dic: si el agente no anotó nada, se cuenta desde el reparto del programa (biblioteca-preasignada.json)
    pre = v / "biblioteca-preasignada.json"
    if uso["platos"] == 0 and pre.is_file():
        try:
            for x in json.loads(pre.read_text(encoding="utf-8")).values():
                c = {"terminar": "adaptada", "biblioteca": "reutilizada", "usar": "reutilizada", "variante": "adaptada",
                     "nuevo": "nueva"}.get(x.get("hacer"), "")   # 11-dic: «usar» y «variante» también cuentan
                if c:
                    uso[c] += 1
                    uso["platos"] += 1
            uso["fuente"] = "reparto"
        except (OSError, ValueError, AttributeError):
            pass
    try:
        uso["piezas_en_biblioteca"] = len(json.loads((RAIZ / "biblioteca" / "indice.json").read_text(encoding="utf-8")).get("piezas", {}))
    except (OSError, ValueError):
        pass
    # 4-dic: una conversión de idioma no usa el agente caro, pero sí gasta (adaptar el guion con Sonnet): se anota
    conv_de, conv_coste = "", 0.0
    cc = v / "conversion-coste.txt"
    if cc.is_file():
        try:
            conv_coste = float(cc.read_text(encoding="utf-8").strip() or 0)
        except ValueError:
            conv_coste = 0.0
        try:
            conv_de = str((json.loads((v / "encargo.json").read_text(encoding="utf-8")).get("conversion") or {}).get("de", ""))
        except (OSError, ValueError, AttributeError):
            conv_de = ""
        coste += conv_coste
    # 21-dic: una traducción usa los mismos decorados que su original (solo cambian los carteles). Antes se contaban como
    # «nuevos» y la pantalla Biblioteca de Studio parecía peor de lo que era.
    if conv_de:
        n_pl = len([p for p in (v / "escena" / "platos").glob("*.js")]) if (v / "escena" / "platos").is_dir() else 0
        uso = {"platos": n_pl, "reutilizada": n_pl, "adaptada": 0, "nueva": 0, "descartada": 0, "fuente": "traduccion",
               **({"piezas_en_biblioteca": uso["piezas_en_biblioteca"]} if "piezas_en_biblioteca" in uso else {})}
    registro = {"turno": os.environ.get("TURNO", ""), "dia": fecha, "fecha": fecha, "nombre": nombre, "idioma": idioma, "nicho": nicho[:60], "render": render,
                "run": os.environ.get("GITHUB_RUN_ID"), "ok": master.is_file(), "duracion": voz.get("duracion"),
                "palabras": voz.get("palabras"), "kaggle": tiempos,
                "render_real": "pc" if (v / "renders" / "pc-tiempos.txt").exists() else "kaggle" if (v / "renders" / "kaggle-tiempos.txt").exists() else "github",
                "motor": os.environ.get("FABRICA_MOTOR") or "plan", "modelo": os.environ.get("FABRICA_MODELO") or "",
                "coste_claude_usd": round(coste, 2), "guion_por": (gem or {}).get("modelo") or "claude",
                "kaggle_estado": kaggle_estado,
                "cierre": cierre_e.get("estado") or "sin_revisar", "cierre_revisiones": cierre_e.get("revisiones", 0),
                "cierre_coste_usd": cierre_e.get("coste_usd", 0), "biblioteca_uso": uso}
    registro["kaggle_horas"] = kaggle_horas if (registro.get("render_real") == "kaggle" or kaggle_horas) else 0
    try:                                       # 4-dic: gasto real por escenas (canal/gasto.py; no rompe nada si falla)
        import gasto
        g = gasto.medir(v)
        if g.get("medido"):
            (v / "gasto.json").write_text(json.dumps(g, ensure_ascii=False, indent=1), encoding="utf-8")
            registro["gasto"] = {"total_usd": g["total_usd"], "principal_usd": g["principal_usd"], "por_etapa": g["por_etapa"],
                                 "escenas": g["escenas"][:24], "n_ayudantes": g["n_ayudantes"]}
    except Exception as e:
        print(f"no pude medir el gasto por escenas: {e}")
    pj = v / "perillas.json"           # 9-dic: el motor con perillas se marca para que Studio lo compare con el actual
    if pj.is_file() or "perillas" in (os.environ.get("FABRICA_MODELO") or ""):
        registro["motor_tipo"] = "perillas"
        try:
            pr = json.loads(pj.read_text(encoding="utf-8"))
            registro["perillas"] = {k: pr.get(k) for k in ("total_usd", "por_etapa", "platos_reutilizados", "platos_nuevos", "planos",
                                                            "catalogo", "motor", "tokens", "tokens_por_etapa")}
        except (OSError, ValueError):
            pass
    if os.environ.get("TRADUCIR") == "no":
        registro["sin_traduccion"] = True      # 15-dic: pedida en un solo idioma; el vigía no la traduce después
    if os.environ.get("PEDIDO"):
        registro["pedido"] = os.environ["PEDIDO"]
    if conv_de:
        registro["conversion_de"] = conv_de
        registro["conversion_coste_usd"] = round(conv_coste, 4)
    url = ""
    if master.is_file():
        tmp = Path(tempfile.mkdtemp())
        pages = tmp / "pages"
        # el permiso del trabajo se reutiliza tal como lo dejo actions/checkout (nunca va escrito en la direccion)
        clave = "http.https://github.com/.extraheader"
        hdr = sh("git", "config", "--get", clave, cwd=RAIZ, check=False)
        if not hdr:
            sh("gh", "auth", "setup-git", check=False)
        con = ["-c", f"{clave}={hdr}"] if hdr else []
        r = subprocess.run(["git", *con, "clone", "-q", "--depth", "1", "-b", "gh-pages",
                            f"https://github.com/{REPO}.git", str(pages)],
                           capture_output=True, text=True)
        if r.returncode:
            pages.mkdir(parents=True)
            sh("git", "init", "-q", "-b", "gh-pages", cwd=pages)
            sh("git", "remote", "add", "origin", f"https://github.com/{REPO}.git", cwd=pages)
        if hdr:
            sh("git", "config", clave, hdr, cwd=pages)
        git_id(pages)
        dest = pages / "historias" / fecha
        base = f"https://github.com/{REPO}/raw/gh-pages/historias/{fecha}/{nombre}"
        jpg = tmp / f"{nombre}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.2", "-i", str(master), "-frames:v", "1", "-vf", "scale=540:-1", str(jpg)])
        # 4-dic: GitHub rechaza archivos de más de 100 MB (el render de Kaggle salió de 104,7 MB y no se pudo publicar).
        # 5-dic: si el master pasa de 95 MB se recomprime solo para publicar, pero SIN bajar de más: el peso se reparte
        # según la duración para quedar justo bajo 95 MB (antes bajaba a la mitad y se perdía calidad)
        fuente = master
        if master.stat().st_size > LIMITE_MB * 1024 * 1024:
            ligero = comprimir_para_publicar(master, tmp / f"{nombre}-ligero.mp4")
            if ligero:
                fuente = ligero
        # 4-dic: el índice muestra dónde se renderizó DE VERDAD (render_real), no solo dónde se pidió (render_pedido)
        entrada = {**registro, "render": registro.get("render_real") or render, "render_pedido": render,
                   "mp4": base + ".mp4", "jpg": base + ".jpg", "titulos": titulos(desc)}
        # 5: varias fábricas a la vez publican en la misma rama: si el envío choca, se trae lo último y se rehace
        subido, fallo_galeria = False, False
        for intento in range(8):
            dest.mkdir(parents=True, exist_ok=True)
            shutil.copy(fuente, dest / f"{nombre}.mp4")
            if jpg.exists():
                shutil.copy(jpg, dest / f"{nombre}.jpg")
            (dest / f"{nombre}.txt").write_text(desc + "\n\n---\n" + guion, encoding="utf-8")
            # índice para Studio: todas las historias publicadas
            indice = pages / "historias" / "indice.json"
            lista = json.loads(indice.read_text()) if indice.exists() else []
            lista = [x for x in lista if x.get("nombre") != nombre]
            lista.insert(0, entrada)
            indice.write_text(json.dumps(lista[:300], ensure_ascii=False, indent=1))
            sh("git", "add", "-A", cwd=pages)
            sh("git", "commit", "-q", "-m", f"Historia {nombre}", cwd=pages, check=False)
            if subprocess.run(["git", "push", "-q", "origin", "gh-pages"], cwd=pages).returncode == 0:
                subido = True
                break
            subprocess.run(["git", "fetch", "-q", "origin", "gh-pages"], cwd=pages)
            subprocess.run(["git", "reset", "-q", "--hard", "origin/gh-pages"], cwd=pages)
            time.sleep(3 + 4 * intento)
        if not subido:
            # 5-dic: antes seguía como si nada y dejaba una lista de aprobación con enlaces muertos (el video de 112 MB, #18)
            registro["ok"] = False
            registro["error"] = "no se pudo subir el video a la galería (GitHub rechazó el envío)"
            print("✗ no se pudo subir a la galería: no se crea la lista de aprobación; el paquete queda guardado para republicar")
            fallo_galeria = True
        url = base + ".mp4"
        registro["mp4"] = url
        if not fallo_galeria:
            sh("gh", "label", "create", "aprobacion-historias", "-R", REPO, "--color", "0E8A16",
               "--description", "Historias animadas para aprobar", check=False)
            tt = titulos(desc)
            cuerpo = [f"**{('Español' if idioma.startswith('es') else 'Inglés')}** · {nicho[:80]} · render en {render}",
                      "", f"▶️ Video: {url}", f"🖼️ Miniatura: {base}.jpg", "",
                      "- [ ] Aprobar para publicar", "",
                      "Títulos propuestos:"] + [f"- {t}" for t in tt] + ["", "<details><summary>Guion y descripción</summary>", "",
                      guion, "", "---", desc, "</details>"]
            titulo = f"Aprobar historia {fecha} {idioma}: {(tt[0] if tt else nombre)[:70]}"
            out = sh("gh", "issue", "create", "-R", REPO, "--label", "aprobacion-historias", "--title", titulo, "--body", "\n".join(cuerpo))
            registro["issue"] = out.rsplit("/", 1)[-1]
            print("lista de aprobación:", out)
    else:
        print("✗ no hubo máster: se apunta como fallo (los registros del vídeo quedan en el artefacto de la corrida)")
    # registro en main (y quitar la idea usada de la cola)
    git_id(RAIZ)
    reg = RAIZ / "canal" / "registro.jsonl"
    linea = json.dumps(registro, ensure_ascii=False)
    enc = json.loads((v / "encargo.json").read_text(encoding="utf-8")) if (v / "encargo.json").exists() else {}
    # 5: varias corridas a la vez agregan al mismo registro: se trae lo último de main, se agrega la línea y se reintenta
    for intento in range(8):
        # 7-dic: la huella de la historia queda en canal/temas.json (para no repetirla ni traducirla dos veces)
        if master.is_file():
            try:
                sys.path.insert(0, str(RAIZ / "canal"))
                import temas
                temas.registrar(str(v), idioma, nombre, conv_de or "")   # 8-dic: también traducciones (van a la historia del original)
                # 8-dic: una historia repetida en un idioma que ya tenía no se borra: queda como «otro ángulo», al final de la fila
                if intento == 0 and temas.es_otro_angulo(nombre) and registro.get("issue"):
                    sh("gh", "label", "create", "otro-angulo", "-R", REPO, "--color", "c9a227",
                       "--description", "Historia ya hecha en este idioma: se publica al final de la fila", check=False)
                    sh("gh", "issue", "edit", registro["issue"], "-R", REPO, "--add-label", "otro-angulo", check=False)
            except Exception as e:  # noqa: BLE001  (nunca frena la publicación)
                print(f"temas: no se pudo anotar ({e})")
        hay = reg.read_text(encoding="utf-8") if reg.exists() else ""
        if linea not in hay:
            with reg.open("a", encoding="utf-8") as f:
                f.write(("" if not hay or hay.endswith("\n") else "\n") + linea + "\n")
        ideas_f = RAIZ / "canal" / "ideas.json"
        if master.is_file() and enc.get("idea") and ideas_f.exists():
            ideas = [i for i in json.loads(ideas_f.read_text(encoding="utf-8")) if i.get("idea") != enc["idea"]]
            ideas_f.write_text(json.dumps(ideas, ensure_ascii=False, indent=1), encoding="utf-8")
        sh("git", "add", "canal", cwd=RAIZ)
        sh("git", "commit", "-q", "-m", f"Registro {nombre}", cwd=RAIZ, check=False)
        if subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=RAIZ).returncode == 0:
            break
        subprocess.run(["git", "fetch", "-q", "origin", "main"], cwd=RAIZ)
        subprocess.run(["git", "reset", "-q", "--hard", "origin/main"], cwd=RAIZ)
        time.sleep(3 + 4 * intento)
    if registro.get("error"):
        sys.exit(1)           # 5-dic: la corrida se ve en rojo (el paquete igual se guarda: esos pasos corren siempre)


if __name__ == "__main__":
    main()
