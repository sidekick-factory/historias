"""La fábrica en cadena (5): varias filas («carriles») que trabajan a la vez; cada una, al terminar una historia,
pide la siguiente al instante. Un vigía revisa cada rato que cada carril tenga una corrida viva.

    python canal/cadena.py siguiente 3   # al final de una corrida del carril 3: pide la siguiente si corresponde
    python canal/cadena.py vigia         # arranca los carriles que no tienen ninguna corrida viva
    python canal/cadena.py traducir <nombre> <idioma>   # 4-dic: al terminar un video, lanza su traducción al otro idioma

Se controla con canal/fila.json: {"simultaneas": 6, "max_por_dia": 40, "pausa": false}.
Carriles impares = español, pares = inglés (lo decide canal/plan.py).
"""
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = os.environ.get("GITHUB_REPOSITORY", "sidekick-factory/historias")
AQUI = Path(__file__).resolve().parent


def gh(*a, ok=False):
    r = subprocess.run(["gh", *a], capture_output=True, text=True)
    if r.returncode and not ok:
        raise RuntimeError((r.stderr or r.stdout).strip()[:300])
    return r.stdout


def fila():
    try:
        f = json.loads((AQUI / "fila.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        f = {}
    out = {"simultaneas": max(0, min(int(f.get("simultaneas", 6)), 12)), "max_por_dia": int(f.get("max_por_dia", 40)),
           "pausa": bool(f.get("pausa", False)), "freno": 0, "fuente": "canal/fila.json"}
    # 8-dic: si Studio dejó su «Plan del día», manda él: cuántas por día, si produce sola y si hoy no se produce.
    import plan_studio
    p = plan_studio.leer()
    if p is not None:
        out.update({"max_por_dia": 10 ** 6 if p.get("seguir") else p["producir"], "freno": p["freno"], "pausa": not plan_studio.produce_hoy(p),
                    "fuente": "Plan del día de Studio" + (" · seguir produciendo" if p.get("seguir") else "")})
    return out


def registro():
    """El registro más nuevo de main (una línea por corrida)."""
    txt = gh("api", f"repos/{REPO}/contents/canal/registro.jsonl", "-H", "Accept: application/vnd.github.raw", ok=True)
    out = []
    for l in txt.splitlines():
        try:
            out.append(json.loads(l))
        except ValueError:
            pass
    return out


def dia_de(x, inicios):
    """15-dic: el día de una historia es el día en que ARRANCÓ (Argentina), no en el que terminó. Antes, una que empezaba a las
    23:06 y terminaba a las 2:16 gastaba el cupo del día siguiente y Studio parecía no obedecer. Sin la corrida: lo del registro."""
    c = inicios.get(str(x.get("run")))
    if c:
        return (datetime.strptime(c, "%Y-%m-%dT%H:%M:%SZ") - timedelta(hours=3)).strftime("%Y-%m-%d")
    return x.get("dia") or x.get("fecha")


def por_aprobar(listas):
    """Historias que esperan el «sí»: listas abiertas sin la casilla marcada. Pura. Misma cuenta que Studio (KS.porAprobar)."""
    return sum(1 for i in listas or [] if re.match(r"Aprobar historia ", i.get("title") or "")
               and not re.search(r"^- \[[xX]\] Aprobar para publicar", i.get("body") or "", re.M))


def frenada(freno):
    """Freno por reserva. Si no se puede contar, no frena (la fábrica nunca se queda parada por un fallo de lectura)."""
    if not freno:
        return False
    try:
        n = por_aprobar(json.loads(gh("issue", "list", "-R", REPO, "--label", "aprobacion-historias", "--state", "open",
                                      "--limit", "100", "--json", "title,body")))
    except Exception as e:  # noqa: BLE001
        print(f"no pude contar las historias por aprobar: {e}")
        return False
    if n >= freno:
        print(f"en espera: hay {n} historias por aprobar (freno por reserva: {freno})")
        return True
    return False


# ---- 15-dic · pedidos de Studio: «Hacer un video». No miran el tope, el freno ni si la producción está apagada.
VIVAS = ("queued", "in_progress", "waiting", "requested", "pending")


def id_pedido(run):
    m = re.search(r"pedido (p-[a-z0-9]{4,24})", run.get("display_title") or "")
    return m.group(1) if m else None


# ---- 21-dic-2026 · Retomar sola lo cortado por tiempo (lo pidió Stephano: «Que las retome sola») ----
# historia.yml corta a los 345 min. Una corrida cancelada que duró al menos esto fue el tope de GitHub (o un límite del plan
# que la dejó esperando), no «Parar este video». Esas se retoman solas DESDE SU PAQUETE (retomar=<nombre>): no empiezan de cero.
TOPE_CORRIDA_MIN = 330
RETOMA_SOLA_DESDE = "2026-12-21T23:00:00Z"   # las cortadas de antes siguen como estaban (algunas ya se terminaron a mano)
MAX_INTENTOS_RETOMA = 3                      # desde lo guardado: un intento más que lo normal (2), porque no se gasta de más


def cortada_por_tiempo(run, parar=frozenset()):
    """21-dic: la corrida terminó cancelada por el tope de horas, no porque Studio la mandó parar. Pura."""
    if run.get("conclusion") != "cancelled" or str(run.get("id")) in parar or (run.get("updated_at") or "") < RETOMA_SOLA_DESDE:
        return False
    try:
        ini = datetime.strptime(run.get("run_started_at") or run["created_at"], "%Y-%m-%dT%H:%M:%SZ")
        fin = datetime.strptime(run["updated_at"], "%Y-%m-%dT%H:%M:%SZ")
    except (KeyError, TypeError, ValueError):
        return False
    return fin - ini >= timedelta(minutes=TOPE_CORRIDA_MIN)


def estado_pedido(pid, runs, reg, ahora, parar=frozenset()):
    """(estado, intentos, última corrida). Estados: nuevo, haciendo, listo, parado, esperar (acaba de terminar mal) , repetir, fallo.
    Pura: no hay nada que anotar en ningún lado; el id va en el nombre de la corrida y de ahí se sabe todo.
    21-dic: una cortada por tiempo (no por «Parar») se repite desde su paquete; parar = ids que Studio mandó parar."""
    mias = sorted((r for r in runs if id_pedido(r) == pid), key=lambda r: r.get("created_at") or "")
    if not mias:
        return "nuevo", 0, None
    ult = mias[-1]
    if any(r.get("status") in VIVAS for r in mias):
        return "haciendo", len(mias), ult
    por_run = {str(x.get("run")): x for x in reg}
    if any((por_run.get(str(r.get("id"))) or {}).get("ok") for r in mias):
        return "listo", len(mias), ult
    # 21-dic: su historia ya salió bien en otra corrida (por ejemplo, retomada con el botón): no se vuelve a hacer
    salieron = {x.get("nombre") for x in reg if x.get("ok") and x.get("nombre")}
    if any((por_run.get(str(r.get("id"))) or {}).get("nombre") in salieron for r in mias):
        return "listo", len(mias), ult
    # una corrida que termina bien y no deja línea en el registro solo descartó un paquete repetido: no cuenta como intento
    intentos = sum(1 for r in mias if str(r.get("id")) in por_run or r.get("conclusion") != "success")
    guardada = bool((por_run.get(str(ult.get("id"))) or {}).get("nombre"))   # dejó registro y paquete: se puede seguir desde ahí
    if ult.get("conclusion") == "cancelled" and not (guardada and cortada_por_tiempo(ult, parar)):
        return "parado", intentos, ult
    fin = datetime.strptime(ult["updated_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    if ahora - fin < timedelta(minutes=5):
        return "esperar", intentos, ult
    tope = MAX_INTENTOS_RETOMA if guardada else 2
    return ("repetir" if intentos < tope and len(mias) < 6 else "fallo"), intentos, ult


def siguiente_pedido(pedidos, runs, reg, ahora, solo_nuevos=False, parar=frozenset()):
    """El primer pedido que toca lanzar: (pedido, intento, registro del intento anterior) o None. Pura.
    16-dic: con solo_nuevos (el vigía se despertó porque Studio guardó algo) no se repite ninguno: el segundo intento espera a la vuelta del reloj o a «Reintentar ahora»."""
    por_run = {str(x.get("run")): x for x in reg}
    hechos = {x.get("pedido") for x in reg if x.get("ok")}
    vista_desde = min((r.get("created_at") or "" for r in runs), default="") if len(runs) >= 100 else ""
    for p in pedidos:
        # nunca dos veces el mismo: ni si el registro ya lo tiene, ni si es más viejo que lo que GitHub deja ver
        if p["id"] in hechos or (vista_desde and p.get("hora") and p["hora"].strftime("%Y-%m-%dT%H:%M:%SZ") < vista_desde):
            continue
        e, n, ult = estado_pedido(p["id"], runs, reg, ahora, parar)
        if e == "nuevo" or (e == "repetir" and not solo_nuevos):
            return p, n + 1, por_run.get(str((ult or {}).get("id")))
    return None


def orden_pedido(p, intento, previo, carril="1", paquete=False):
    """Los datos de la corrida de un pedido. El segundo intento, si el primero dejó su paquete, no empieza de cero: va sin tema
    y con su idioma, y la fábrica retoma ese paquete (canal/retomar.py elige el más nuevo a medias de ese idioma).
    21-dic: con paquete=True (su paquete sigue guardado) se retoma ESE paquete por su nombre exacto: sigue desde donde quedó."""
    retoma = intento > 1 and previo and previo.get("nombre")
    idioma = (previo or {}).get("idioma") or p["idioma"] if retoma else p["idioma"]
    out = [f"carril={carril}", f"pedido={p['id']}", f"traducir={'si' if p['traducir'] else 'no'}"]
    if p.get("retomar"):   # 17-dic: termina ESE paquete a medias (nombre exacto): no elige otro ni empieza de cero
        return out + [f"retomar={p['retomar']}"]
    if retoma and paquete and re.fullmatch(r"\d{8}-\d{4}-c\d-[a-z0-9-]{3,80}", previo["nombre"]):
        return out + [f"retomar={previo['nombre']}"]
    if idioma:
        out.append(f"idioma={idioma}")
    if p["tema"]:   # 16-dic: el tema va SIEMPRE, también en el segundo intento: sin él la fábrica retomaba «el paquete más nuevo» y podía hacer otro tema
        out.append(f"idea={p['tema']}")
    return out


def esperar_visible(ver, veces=12, pausa=4):
    """Tras lanzar, espera a que GitHub muestre la corrida: así la próxima vuelta del vigía no la lanza dos veces."""
    for _ in range(veces):
        if ver(corridas()):
            return True
        time.sleep(pausa)
    print("::warning::GitHub todavía no muestra la corrida recién lanzada")
    return False


def atender_pedidos(carril="1", solo_nuevos=False):
    """Lanza el pedido que toque (uno por vez). Devuelve True si lanzó uno."""
    import plan_studio
    todo = plan_studio.leer_todo() or {}
    pedidos = plan_studio.pedidos_validos(todo.get("pedidos"))
    if not pedidos:
        return False
    # sin leer bien las corridas y el registro no se lanza nada: un fallo de lectura no puede hacer el mismo video dos veces
    runs = json.loads(gh("api", f"repos/{REPO}/actions/workflows/historia.yml/runs?per_page=100"))["workflow_runs"]
    reg = registro()
    if not runs or not reg:
        raise RuntimeError("no pude leer las corridas o el registro")
    parar = {str(i) for i in (todo.get("parar") if isinstance(todo.get("parar"), list) else [])}
    s = siguiente_pedido(pedidos, runs, reg, datetime.now(timezone.utc), solo_nuevos, parar)
    if not s:
        return False
    p, intento, previo = s
    paquete = False
    if intento > 1 and (previo or {}).get("nombre"):
        import retomar   # 21-dic: si su paquete sigue guardado, se termina desde ahí (no se gasta de nuevo lo ya hecho)
        paquete = retomar.artefacto_de(previo["nombre"]) is not None
        ult = estado_pedido(p["id"], runs, reg, datetime.now(timezone.utc), parar)[2]
        if not paquete and ult and ult.get("conclusion") == "cancelled":
            print(f"pedido {p['id']}: se cortó por tiempo pero su paquete ya no está; no empiezo de cero")
            return False
    gh("workflow", "run", "historia.yml", "-R", REPO, *[y for x in orden_pedido(p, intento, previo, carril, paquete) for y in ("-f", x)])
    print(f"pedido {p['id']} (intento {intento}): lanzado{'' if p['traducir'] else ', sin traducción'}")
    antes = sum(1 for r in runs if id_pedido(r) == p["id"])
    esperar_visible(lambda rs: sum(1 for r in rs if id_pedido(r) == p["id"]) > antes)
    return True


def a_parar(ids, runs):
    """Corridas vivas de los videos que Studio pidió parar. Pura. Solo los motores de video: nunca otra cosa."""
    pedidas = {str(i) for i in (ids if isinstance(ids, list) else []) if re.fullmatch(r"\d{6,20}", str(i))}
    return [str(r["id"]) for r in runs if str(r.get("id")) in pedidas and r.get("status") in VIVAS]


def parar_pedidas():
    """«Parar este video»: la llave de Studio no puede cancelar corridas, así que deja sus números en `parar` y las corta el vigía."""
    import plan_studio
    for i in a_parar((plan_studio.leer_todo() or {}).get("parar"), corridas()):
        gh("run", "cancel", i, "-R", REPO, ok=True)
        print(f"corrida {i}: parada (lo pidió Studio)")


def hechas_hoy(reg=None):
    """Historias con video hechas hoy (día de Argentina). 8-dic: una historia = su video + su traducción, así que las
    traducciones (las que traen «conversion_de») no suman aparte: «6 por día» son 6 historias, en los dos idiomas."""
    hoy = (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    inicios = {str(r.get("id")): r.get("created_at") for r in corridas()}
    return sum(1 for x in (registro() if reg is None else reg)
               if dia_de(x, inicios) == hoy and x.get("ok") and not x.get("conversion_de") and not x.get("pedido"))   # 15-dic: lo pedido a mano no gasta el tope


WORKFLOWS = ("historia.yml", "motor-perillas.yml")   # 9-dic: los dos motores cuentan como carril vivo


def corridas():
    """Las corridas de los dos motores (historia.yml y motor-perillas.yml), las más nuevas primero."""
    out = []
    for w in WORKFLOWS:
        r = json.loads(gh("api", f"repos/{REPO}/actions/workflows/{w}/runs?per_page=40", ok=True) or "{}")
        out += r.get("workflow_runs", [])
    return sorted(out, key=lambda r: r.get("created_at") or "", reverse=True)


def carril_de(run):
    t = run.get("display_title") or ""
    return t.rsplit("carril ", 1)[1].split()[0] if "carril " in t else None


def motor_video():
    """9-dic: qué motor hace los videos (Studio, Plan del día → «Motor»). Sin dato o sin plan = perillas."""
    try:
        import plan_studio
        p = plan_studio.leer()
        return (p or {}).get("motorVideo", "perillas")
    except Exception:  # noqa: BLE001
        return "perillas"


def idioma_siguiente(reg):
    """Alterna idiomas: el contrario del último original con video (las traducciones no cuentan). Pura."""
    for x in reversed(reg):
        if x.get("ok") and not x.get("conversion_de") and x.get("idioma"):
            return otro_idioma(x["idioma"])
    return "es-MX"


def lanzar(carril):
    if motor_video() == "actual":
        gh("workflow", "run", "historia.yml", "-R", REPO, "-f", f"carril={carril}")
        print(f"carril {carril}: arrancado (motor actual)")
        return
    idioma = idioma_siguiente(registro())
    # el motor con perillas vive en su rama: Kaggle con GPU (si no responde, GitHub), IA plan o API según Studio,
    # y al terminar su traducción y la siguiente del carril
    gh("workflow", "run", "motor-perillas.yml", "-R", REPO, "--ref", "motor-perillas", "-f", "tarea=piloto",
       "-f", f"idioma={idioma}", "-f", "render=kaggle", "-f", "traducir=si", "-f", "motor=studio", "-f", f"carril={carril}")
    print(f"carril {carril}: arrancado (motor con perillas, {idioma})")


def puede(f):
    if f["pausa"]:
        print(f"la fila está en pausa ({f.get('fuente', 'canal/fila.json')})")
        return False
    n = hechas_hoy()
    if n >= f["max_por_dia"]:
        print(f"ya hay {n} historias hoy (tope {f['max_por_dia']})")
        return False
    return not frenada(f.get("freno"))


def siguiente(carril):
    if str(carril) == "1":          # 15-dic: lo pedido a mano pasa primero, aunque la producción automática esté apagada
        try:
            if atender_pedidos(carril):
                return
        except Exception as e:  # noqa: BLE001  (un pedido que no arranca no frena la cadena: el vigía lo vuelve a intentar)
            print(f"no pude lanzar el pedido: {e}")
    f = fila()
    if int(carril) > f["simultaneas"]:
        print(f"carril {carril} apagado (simultaneas={f['simultaneas']})")
        return
    if puede(f):
        lanzar(carril)


def traducciones_pendientes(reg, vivos, ahora=None):
    """8-dic: originales de los últimos 3 días con video y sin su traducción terminada. Cada historia sale siempre en
    los dos idiomas: si la traducción falló o no arrancó, el vigía la vuelve a lanzar (máximo 2 fallos por historia).
    No se lanza si ya corre una conversión de ese video (vivos = nombres de origen con corrida viva). Pura: se prueba sin red."""
    ahora = ahora or datetime.now(timezone.utc)
    desde = (ahora - timedelta(days=3, hours=3)).strftime("%Y-%m-%d")
    hechas, fallos = set(), {}
    for x in reg:
        o = x.get("conversion_de")
        if o and x.get("ok"):
            hechas.add(o)
        elif o:
            fallos[o] = fallos.get(o, 0) + 1
    out = []
    for x in reg:
        n = x.get("nombre") or ""
        if x.get("sin_traduccion"):
            continue        # 15-dic: Stephano la pidió en un solo idioma: nadie la traduce después
        if (not x.get("ok") or x.get("conversion_de") or re.match(r"^\d{8}-v[0-9a-f]{4}-", n)
                or (x.get("dia") or x.get("fecha") or "") < desde or n in hechas or n in vivos or fallos.get(n, 0) >= 2):
            continue
        if ya_en_el_otro_idioma(n, x.get("idioma")):
            continue        # 8-dic: esa historia ya existe en el otro idioma (registro único): no se repite
        if (n, x.get("idioma")) not in out:
            out.append((n, x.get("idioma")))
    return out


def ya_en_el_otro_idioma(nombre, idioma, temas_d=None):
    try:
        import temas
        h = temas.historia_de_video(nombre, temas_d)
        return bool(h) and otro_idioma(idioma)[:2].lower() in h.get("idiomas", [])
    except Exception:  # noqa: BLE001
        return False


def conversiones_vivas():
    r = json.loads(gh("api", f"repos/{REPO}/actions/workflows/convertir.yml/runs?per_page=30", ok=True) or "{}")
    vivos = set()
    for x in r.get("workflow_runs", []):
        if x.get("status") in ("queued", "in_progress", "waiting", "requested", "pending"):
            m = re.match(r"Convertir (\S+) a ", x.get("display_title") or "")
            if m:
                vivos.add(m.group(1))
    return vivos


# ---- 16-dic · guardar un ajuste no lanza videos, y la fábrica no insiste sin fin
RACHA_MAX = 3   # corridas seguidas sin video tras las cuales lo automático deja de insistir hasta que un pedido o «Reintentar ahora» lo logre


def racha_sin_video(runs, reg):
    """Cuántas corridas seguidas, de las más nuevas, terminaron sin dejar video. Pura.
    Cuenta la que falló o la que terminó «bien» pero el registro dice ok: false; se corta en la primera que sí dejó video.
    No cuentan las vivas, las paradas a mano, las que no son de un carril (cosechar) ni la que solo descartó un paquete repetido."""
    por_run = {str(x.get("run")): x for x in reg}
    n = 0
    for r in sorted(runs, key=lambda r: r.get("created_at") or "", reverse=True):
        if carril_de(r) is None or r.get("status") != "completed" or r.get("conclusion") == "cancelled":
            continue
        fila = por_run.get(str(r.get("id")))
        if fila and fila.get("ok"):
            break
        if fila or r.get("conclusion") != "success":
            n += 1
    return n


def modo_vigia(evento, antes, ahora):
    """Por qué se despertó el vigía. Pura.
    «manual»: alguien tocó «Reintentar ahora» (no espera ni se frena por la racha). «ajustes»: Studio solo guardó algo (un botón, un pedido):
    se atienden «parar» y los pedidos nuevos y nada más. «reloj»: la vuelta normal. Un fallo de lectura nunca lanza: va a «ajustes»."""
    if evento == "workflow_dispatch":
        return "manual"
    if evento == "issues":
        if not isinstance(antes, dict) or not isinstance(ahora, dict):
            return "ajustes"
        return "manual" if antes.get("revisar") != ahora.get("revisar") else "ajustes"
    return "reloj"


def vigia():
    modo = "reloj"
    evento = os.environ.get("GITHUB_EVENT_NAME", "")
    if evento in ("issues", "workflow_dispatch"):
        import plan_studio
        modo = modo_vigia(evento, plan_studio.desde_cuerpo(os.environ.get("ANTES", "")), plan_studio.leer_todo())
    print(f"vigía: {modo}")
    if modo == "ajustes":
        try:
            parar_pedidas()
        except Exception as e:  # noqa: BLE001
            print(f"no pude parar lo pedido: {e}")
        try:
            if not any(carril_de(r) == "1" and r.get("status") in VIVAS for r in corridas()):
                atender_pedidos(solo_nuevos=True)
        except Exception as e:  # noqa: BLE001
            print(f"no pude atender los pedidos: {e}")
        return
    # 8-dic: primero, que ninguna historia quede sin su traducción (aunque la fábrica esté en pausa o en el tope)
    try:
        for n, idioma in traducciones_pendientes(registro(), conversiones_vivas()):
            print(f"{n}: le falta la traducción; la lanzo")
            traducir(n, idioma)
    except Exception as e:  # noqa: BLE001  (nunca frena la cadena)
        print(f"no pude revisar traducciones pendientes: {e}")
    try:
        parar_pedidas()
    except Exception as e:  # noqa: BLE001
        print(f"no pude parar lo pedido: {e}")
    runs = corridas()
    if not any(carril_de(r) == "1" and r.get("status") in VIVAS for r in runs):
        try:
            if atender_pedidos():
                return
        except Exception as e:  # noqa: BLE001
            print(f"no pude atender los pedidos: {e}")
    f = fila()
    if not puede(f):
        return
    reg = registro()
    if modo != "manual" and racha_sin_video(runs, reg) >= RACHA_MAX:
        print(f"el carril lleva {racha_sin_video(runs, reg)} corridas seguidas sin dejar video: no insisto. Un pedido o «Reintentar ahora» lo vuelve a intentar")
        return
    sin_video = {str(x.get("run")): True for x in reg if not x.get("ok")}
    vivos = {carril_de(r) for r in runs if r.get("status") in ("queued", "in_progress", "waiting", "requested", "pending")}
    ahora = datetime.now(timezone.utc)
    for c in range(1, f["simultaneas"] + 1):
        c = str(c)
        if c in vivos:
            continue
        ult = next((r for r in runs if carril_de(r) == c and r.get("status") == "completed"), None)
        # «falló» = la corrida falló o terminó sin video (el registro dice ok: false)
        if ult and (ult.get("conclusion") != "success" or sin_video.get(str(ult.get("id")))):
            fin = datetime.strptime(ult["updated_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
            if modo != "manual" and ahora - fin < timedelta(minutes=40):
                print(f"carril {c}: la última falló hace poco; espero antes de reintentar")
                continue
        lanzar(c)
        esperar_visible(lambda rs, c=c: any(carril_de(r) == c and r.get("status") in VIVAS for r in rs))


def otro_idioma(idioma):
    return "en" if (idioma or "").lower().startswith("es") else "es-MX"


def traducir(nombre, idioma):
    """Lanza «Convertir idioma» (GitHub, en paralelo; no usa el agente caro) con el video recién hecho como origen.
    No se frena por el cierre: sea «claro», «dudoso» o «sin_revisar», la traducción corre (decide Stephano al aprobar).
    Salvo que fila.json diga «traducir»: false, que el video ya sea una traducción, o que ya exista su traducción."""
    if fila_extra().get("traducir", True) is False:
        print("traducción automática apagada (canal/fila.json: traducir=false)")
        return
    if re.match(r"^\d{8}-v[0-9a-f]{4}-", nombre):
        print("este video ya es una traducción: no se vuelve a traducir")
        return
    destino = otro_idioma(idioma)
    hechas = [x for x in registro() if x.get("conversion_de") == nombre and x.get("ok") and (x.get("idioma") or "").lower()[:2] == destino.lower()[:2]]
    if hechas:
        print(f"{nombre} ya tiene su traducción ({hechas[-1].get('nombre')})")
        return
    # 7-dic: si esa historia ya existe en el otro idioma (otra tanda la hizo), no se traduce (canal/temas.py)
    # 8-dic: se mira por el NOMBRE del video (anotado al producir), no por su carpeta: en el vigía la carpeta no existe
    # y por eso se relanzó la KGB. Si el video no está anotado, se mira el texto de su carpeta (si la hay).
    try:
        import temas
        v = AQUI.parent / "base" / "videos" / nombre
        h = temas.historia_de_video(nombre) or (temas.buscar(temas.texto_de(v)) if v.is_dir() else None)
        if h and destino.lower()[:2] in h.get("idiomas", []):
            print(f"«{h.get('titulo') or h['id']}» ya existe en {destino}: no se traduce")
            return
    except Exception as e:  # noqa: BLE001  (el registro nunca frena la cadena)
        print(f"no pude mirar temas.json: {e}")
    gh("workflow", "run", "convertir.yml", "-R", REPO, "-f", f"origen={nombre}", "-f", f"idioma={destino}")
    print(f"traducción lanzada: {nombre} → {destino}")


def fila_extra():
    try:
        return json.loads((AQUI / "fila.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "siguiente":
        siguiente(sys.argv[2])
    elif len(sys.argv) > 3 and sys.argv[1] == "traducir":
        try:
            traducir(sys.argv[2], sys.argv[3])
        except Exception as e:                       # una traducción que no arranca nunca frena la cadena
            print(f"no pude lanzar la traducción: {e}")
    elif len(sys.argv) > 1 and sys.argv[1] == "vigia":
        vigia()
    elif len(sys.argv) > 1 and sys.argv[1] == "probar":
        # 8-dic: con el registro real, el vigía no relanza ninguna traducción de una historia que ya existe en el otro idioma
        import temas
        reg = [json.loads(l) for l in (AQUI / "registro.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
        for dia in ("2026-12-08T20:00:00", "2026-12-09T02:00:00"):
            pend = traducciones_pendientes(reg, set(), datetime.fromisoformat(dia).replace(tzinfo=timezone.utc))
            for n, idioma in pend:
                h = temas.historia_de_video(n)
                assert not (h and otro_idioma(idioma)[:2] in h.get("idiomas", [])), f"relanzaría una repetida: {n}"
        assert ya_en_el_otro_idioma("20261202-2347-c2-en-hackers-y-tecnolog-a", "en")       # la KGB ya está en español
        assert ya_en_el_otro_idioma("20261208-p18b0-es-mx-estafas-timos-y-tram", "es-MX")   # el aceite ya está en inglés
        assert not ya_en_el_otro_idioma("video-que-no-existe", "en")
        assert idioma_siguiente([{"ok": True, "idioma": "en"}, {"ok": True, "idioma": "es-MX", "conversion_de": "x"}]) == "es-MX"
        assert idioma_siguiente([{"ok": True, "idioma": "es-MX"}]) == "en" and idioma_siguiente([]) == "es-MX"
        assert carril_de({"display_title": "Perillas piloto en carril 1"}) == "1" and carril_de({"display_title": "Historia carril 2"}) == "2"
        # 15-dic: pedidos de Studio, el día en que arrancó, freno, parar y «sin traducción»
        ya = datetime(2026, 12, 15, 15, tzinfo=timezone.utc)
        R = lambda i, pid, st, c=None, fin="2026-12-15T12:00:00Z", cr="2026-12-15T09:00:00Z": {"id": i, "display_title": f"Historia carril 1 · pedido {pid}", "status": st, "conclusion": c, "created_at": cr, "updated_at": fin}
        P = [{"id": "p-aaaa", "tema": "un tema", "idioma": "", "traducir": False}, {"id": "p-bbbb", "tema": "", "idioma": "en", "traducir": True}]
        assert carril_de(R(1, "p-aaaa", "queued")) == "1" and id_pedido(R(1, "p-aaaa", "queued")) == "p-aaaa"
        assert siguiente_pedido(P, [], [], ya)[0]["id"] == "p-aaaa"
        assert siguiente_pedido(P, [R(1, "p-aaaa", "in_progress")], [], ya)[0]["id"] == "p-bbbb"
        assert siguiente_pedido(P, [R(1, "p-aaaa", "completed", "success")], [{"run": "1", "ok": True}], ya)[0]["id"] == "p-bbbb"
        assert estado_pedido("p-aaaa", [R(1, "p-aaaa", "completed", "cancelled")], [], ya)[0] == "parado"
        assert estado_pedido("p-aaaa", [R(1, "p-aaaa", "completed", "failure", "2026-12-15T14:58:00Z")], [], ya)[0] == "esperar"
        p, n, previo = siguiente_pedido(P, [R(1, "p-aaaa", "completed", "success")], [{"run": "1", "ok": False, "nombre": "x", "idioma": "es-MX"}], ya)
        assert n == 2 and orden_pedido(p, n, previo) == ["carril=1", "pedido=p-aaaa", "traducir=no", "idioma=es-MX", "idea=un tema"]   # 16-dic: el tema va también en el 2.º intento
        assert orden_pedido(P[1], 2, {"nombre": "x", "idioma": "en"}) == ["carril=1", "pedido=p-bbbb", "traducir=si", "idioma=en"]   # sin tema: retoma el paquete
        assert orden_pedido(dict(P[0], retomar="20261216-0557-c1-es-mx-estafas"), 1, None) == ["carril=1", "pedido=p-aaaa", "traducir=no", "retomar=20261216-0557-c1-es-mx-estafas"]   # 17-dic: retomar por nombre, sin idea ni idioma
        assert orden_pedido(P[0], 1, None)[-1] == "idea=un tema" and orden_pedido(P[1], 1, None) == ["carril=1", "pedido=p-bbbb", "traducir=si", "idioma=en"]
        dos = [R(1, "p-aaaa", "completed", "failure"), R(2, "p-aaaa", "completed", "failure", cr="2026-12-15T10:00:00Z")]
        assert estado_pedido("p-aaaa", dos, [], ya)[0] == "fallo"
        assert estado_pedido("p-aaaa", [R(1, "p-aaaa", "completed", "success")], [], ya)[:2] == ("repetir", 0)      # solo descartó un repetido
        assert siguiente_pedido(P, [], [{"ok": True, "pedido": "p-aaaa"}], ya)[0]["id"] == "p-bbbb"
        assert dia_de({"run": "9", "dia": "2026-12-15"}, {"9": "2026-12-15T02:06:15Z"}) == "2026-12-14" and dia_de({"run": "8", "dia": "2026-12-15"}, {}) == "2026-12-15"
        assert por_aprobar([{"title": "Aprobar historia x", "body": "- [ ] Aprobar para publicar"}, {"title": "Aprobar historia y", "body": "z\n- [x] Aprobar para publicar"}, {"title": "otra", "body": ""}]) == 1
        assert a_parar([1234567, "x; rm", "7654321"], [{"id": 1234567, "status": "in_progress"}, {"id": 7654321, "status": "completed"}]) == ["1234567"]
        una = {"nombre": "20261215-1200-c1-en-x", "idioma": "en", "ok": True, "dia": "2026-12-15"}
        assert traducciones_pendientes([una], set(), ya) and not traducciones_pendientes([{**una, "sin_traduccion": True}], set(), ya)
        # 16-dic: guardar un ajuste no lanza videos; la racha frena lo automático
        fallo1 = [R(1, "p-aaaa", "completed", "failure")]
        assert siguiente_pedido(P, fallo1, [], datetime(2026, 12, 15, 15, tzinfo=timezone.utc), solo_nuevos=True)[0]["id"] == "p-bbbb"   # el reintento espera; el nuevo sale
        assert siguiente_pedido(P[:1], fallo1, [], datetime(2026, 12, 15, 15, tzinfo=timezone.utc), solo_nuevos=True) is None
        assert siguiente_pedido(P[:1], fallo1, [], datetime(2026, 12, 15, 15, tzinfo=timezone.utc))[1] == 2
        C = lambda i, c, st="completed", cr=None: {"id": i, "display_title": "Historia carril 1", "status": st, "conclusion": c, "created_at": cr or f"2026-12-15T{i:02d}:00:00Z", "updated_at": f"2026-12-15T{i:02d}:30:00Z"}
        assert racha_sin_video([C(5, "failure"), C(4, "success"), C(3, "success")], [{"run": "4", "ok": False}, {"run": "3", "ok": False}]) == 3        # verdes sin video también cuentan
        assert racha_sin_video([C(5, "success"), C(4, "failure")], [{"run": "5", "ok": True}]) == 0                                              # un video lo corta
        assert racha_sin_video([C(7, None, "in_progress"), C(6, "cancelled"), C(5, "success"), {**C(4, "failure"), "display_title": "Perillas cosechar"}], []) == 0   # vivas, paradas, cosechas y repetidos no cuentan
        assert racha_sin_video([C(i, "failure") for i in range(1, 6)], []) >= RACHA_MAX
        assert modo_vigia("schedule", None, None) == "reloj" and modo_vigia("workflow_dispatch", None, None) == "manual"
        assert modo_vigia("issues", {"plan": {}, "revisar": "a"}, {"plan": {"x": 1}, "revisar": "a"}) == "ajustes"      # solo cambió un botón
        assert modo_vigia("issues", {"revisar": "a"}, {"revisar": "b"}) == "manual" and modo_vigia("issues", None, {"revisar": "b"}) == "ajustes"
        # 21-dic: retomar sola lo cortado por tiempo, desde su paquete, sin rehacer ni lanzar dos veces
        T = lambda i, pid, fin, ini, c="cancelled", st="completed": {"id": i, "display_title": f"Historia carril 1 · pedido {pid}", "status": st, "conclusion": c, "created_at": ini, "run_started_at": ini, "updated_at": fin}
        tarde = datetime(2026, 12, 22, 12, tzinfo=timezone.utc)
        corte = T(71, "p-aaaa", "2026-12-22T06:00:00Z", "2026-12-22T00:13:00Z")             # 5 h 47: el tope
        reg71 = [{"run": "71", "ok": False, "nombre": "20261222-0013-c1-en-estafas", "idioma": "en"}]
        assert cortada_por_tiempo(corte) and not cortada_por_tiempo(corte, {"71"})          # «Parar este video» manda
        assert not cortada_por_tiempo(T(70, "p-aaaa", "2026-12-22T01:00:00Z", "2026-12-22T00:13:00Z"))   # parada corta: la paró alguien
        assert not cortada_por_tiempo(T(69, "p-aaaa", "2026-12-20T06:00:00Z", "2026-12-20T00:13:00Z"))   # las de antes del 21-dic no cambian
        assert estado_pedido("p-aaaa", [corte], reg71, tarde)[0] == "repetir"
        assert estado_pedido("p-aaaa", [corte], reg71, tarde, {"71"})[0] == "parado"
        assert estado_pedido("p-aaaa", [corte], [], tarde)[0] == "parado"                   # sin registro no hay paquete: no empieza de cero
        assert estado_pedido("p-aaaa", [corte], reg71, datetime(2026, 12, 22, 6, 2, tzinfo=timezone.utc))[0] == "esperar"
        p, n, previo = siguiente_pedido(P[:1], [corte], reg71, tarde)
        assert orden_pedido(p, n, previo, "1", paquete=True) == ["carril=1", "pedido=p-aaaa", "traducir=no", "retomar=20261222-0013-c1-en-estafas"]
        assert orden_pedido(p, n, previo)[-1] == "idea=un tema"                               # sin paquete, como antes
        corte2 = T(72, "p-aaaa", "2026-12-22T11:50:00Z", "2026-12-22T06:05:00Z")
        reg72 = reg71 + [{"run": "72", "ok": False, "nombre": "20261222-0013-c1-en-estafas", "idioma": "en"}]
        assert estado_pedido("p-aaaa", [corte, corte2], reg72, tarde)[:2] == ("repetir", 2)   # desde lo guardado: un intento más
        corte3 = T(73, "p-aaaa", "2026-12-22T17:50:00Z", "2026-12-22T12:05:00Z")
        assert estado_pedido("p-aaaa", [corte, corte2, corte3], reg72 + [{"run": "73", "ok": False, "nombre": "20261222-0013-c1-en-estafas"}],
                             datetime(2026, 12, 22, 18, 30, tzinfo=timezone.utc))[0] == "fallo"   # tres intentos y no insiste más
        assert estado_pedido("p-aaaa", [corte, T(74, "p-aaaa", "", "2026-12-22T06:05:00Z", None, "in_progress")], reg71, tarde)[0] == "haciendo"   # nunca dos a la vez
        hecha = reg71 + [{"run": "99", "ok": True, "nombre": "20261222-0013-c1-en-estafas", "pedido": "p-otro"}]
        assert estado_pedido("p-aaaa", [corte], hecha, tarde)[0] == "listo"                   # ya terminada con el botón: no se rehace
        print("cadena: 47 pruebas ok (retoma sola lo cortado por tiempo; pedidos, freno, parar, sin traducción; no relanza traducciones repetidas; alterna idiomas; ve los dos motores)")
    else:
        print(__doc__)
