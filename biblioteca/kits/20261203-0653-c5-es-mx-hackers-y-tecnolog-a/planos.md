# Plan de planos · 25 planos · 58,28 s · 5 platós

Guion de 18 frases (F1…F18, ver `guion.md`). Tiempos = inicio de las palabras de `voz/palabras.json` (`pN` = palabra N).
Laboratorio = «lab», la oficina de la agencia = «fbi», el cuarto del intruso = «guarida», la oficina trampa = «sdinet», la fachada
con medidor de luz = «casa». Luces con nombre del motor. Las expresiones/poses/objetos/efectos son nombres del § 14 del API.

## La tabla

| # | Palabras (i→i) | Seg. | Lo que dice | Plató · luz | Lo que se ve (literal) | Personajes · cara · pose | Cámara y transición | Efecto en pantalla | Sonido (pista) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | p0→p8 | 0–1,94 (1,9) | Un astrónomo atrapó a un espía de la KGB | lab · `dia` | El astrónomo (lupa en alto) agarra al espía encapuchado, que levanta las manos junto al rack. Primer fotograma ya es esto | astronomo `orgulloso`, pose `sostener`, objeto `lupa`; intruso `miedo`, pose `alto` | `a:['astronomo','intruso']` americano, lado 10, focal 35, empuje 0.06 · inicio (sin transición) | `exclamacion` sobre intruso p5 («espía»); `sudor` p6; sacudida p8 («KGB») | golpe de presentación p0; «ding» p5; sting p8 |
| 2 | p9→p15 | 1,94–3,87 (1,9) | por culpa de setenta y cinco centavos | lab · `dia` | Primerísimo plano: la lupa enorme sobre una moneda dorada con «¢» (`moneda` en la mesa), brillando; el astrónomo mira a través | astronomo `codicia`→`pensativo`, pose `sostener`, objeto `lupa` | `a:'moneda'` primer, lado -12 → ráfaga a `a:'astronomo'` primer en p13 · transición `destello` | `brillos` sobre moneda p12; `monedas` pequeñas p15 | brillo/ping p12; caída de monedita p15 |
| 3 | p16→p20 | 3,87–5,57 (1,7) | Verás, él cuida las computadoras | lab · `dia` | Plano general del lab: el astrónomo pasea entre racks y mesas con ordenadores, revisando con la lupa | astronomo `contento`, pose `abajo`→ anda a marca `astro`; intruso no sale | `a:'astronomo'` conjunto, lado -8, luego `sigue` · corte | `brillos` en pilotos del rack p18 | murmullo de oficina/ventiladores |
| 4 | p21→p28 | 5,57–7,73 (2,2) | de un laboratorio donde cada segundo se cobra | lab · `dia` | El reloj de pared (`reloj`, anda rápido) y, bajo él, el rack del que caen monedas por cada tic; el astrónomo señala | astronomo `serio`, pose `senalar`→`frotar` | `a:'reloj'` medio → ráfaga a `a:'rack2'` en p24 · barrido | `monedas` desde rack p25; `onda` p27 | tic-tac; cajita registradora p26 («cobra») |
| 5 | p29→p34 | 7,73–9,42 (1,7) | Y este mes faltan esos centavos | lab · transición de luz `{de:'dia',a:'atardecer',desde:'p31',hasta:'p33'}` (algo se tuerce) | La hoja larga de la impresora (`recibo`) con la columna de cifras y una línea en rojo «–0,75», el astrónomo la sujeta con cara de duda | astronomo `triste`→`sorpresa`, pose `sostener` | `a:'recibo'` medio, balanceo 4, empuje 0.08 · corte | `interrogacion` sobre astronomo p33; `sudor` | tecleo de impresora; golpe seco p34 |
| 6 | p35→p45 | 9,42–12,42 (3,0) | nueve segundos que usó alguien que no existe. Llama al FBI. | lab · `atardecer` | La silla vacía frente al ordenador: el teclado se hunde solo (teclas pulsadas) y la pantalla se llena de texto. En p43 el astrónomo coge el teléfono y marca | astronomo `miedo` (p35) → `serio` (p43), pose `llamar`, objeto `telefono`; silla vacía | `a:'silla_vacia'` medio, empuje 0.07 → ráfaga a `a:'astronomo'` medio en p43 · corte | `interrogacion` sobre silla p40; `exclamacion` sobre astronomo p43 | tecleo fantasma p36; escalofrío p40; timbre/marcado p44 |
| 7 | p46→p53 | 12,42–14,96 (2,5) | ¿Centavos? Llámenos cuando le roben algo de verdad. | fbi · `interior_calido` | El agente tras su escritorio, con el teléfono pegado a la oreja, se burla; sobre el escritorio un cartel «FBI» | agente `risa`→`aburrido`, pose `jarras`, habla p46→p53f | `a:'agente'` medio, lado 6, empuje 0.05 · transición `barrido` | `onda` sobre el teléfono p46; `enfado` junto a agente p49 | risotada corta p46; teléfono colgado p53 |
| 8 | p54→p62 | 14,96–17,60 (2,6) | Así que toma cincuenta terminales prestadas y las conecta | lab · `noche` (interior frío) | De noche: el astrónomo cargado con una torre de terminales y portátiles apilados hasta la cara, andando hacia la mesa de terminales | astronomo `nervioso`, pose `sostener`; anda de `pila` a `mesa_terminales`, vel 1.4 | `a:'astronomo'` entero, `sigue:true`, lado -15 · fundido | `sudor` p58; `polvo` pasos p60 | pasos pesados; cacharros p58 |
| 9 | p63→p69 | 17,60–19,55 (1,9) | a cada línea. Cuando el intruso entra | lab · `noche` | La mesa de terminales (diez pantallas en fila, cada una con su cable a la pared); una se enciende en verde «LOGIN» y el intruso encapuchado asoma por la derecha | astronomo `sospecha`, pose `cruzados`; intruso `pillo` entra por la derecha | `a:'mesa_terminales'` conjunto, desplaza [0,-0.05], empuje 0.06 · corte | `destello` sobre pantalla p67; `exclamacion` astronomo p69 | bip de conexión p67; sting tensión |
| 10 | p70→p75 | 19,55–21,17 (1,6) | una impresora escupe lo que teclea. | lab · `noche` | La impresora (`impresora`) escupe un chorro de papel con garabatos hacia el astrónomo, que sonríe; papeles volando | astronomo `contento`, pose `celebrar`; | `a:'impresora'` medio, lado 15 · corte | `polvo` (papel) p71; `brillos` p73 | matraca de impresora p71–p75 |
| 11 | p76→p82 | 21,17–23,39 (2,2) | Y da miedo: salta a computadoras militares | guarida · `interior_frio` | El intruso en su cuarto oscuro con tres monitores; en la pared, el monitor grande con mapas y siglas militares; el intruso salta de silla en silla con las manos en el teclado | intruso `pillo`, pose `teclear` | `a:'monitor_mil'` medio → `a:'intruso'` en p79 · transición `fundido` | `chispas` en teclado p79; `exclamacion` p81 | zumbido electrónico, sting de miedo p77 |
| 12 | p83→p86 | 23,39–24,97 (1,6) | buscando la palabra «nuclear». | guarida · `interior_frio` | Primerísimo plano de la pantalla `monitor_busca` con la búsqueda «NUCLEAR» y el cursor parpadeando; el intruso mira con codicia | intruso `codicia`, pose `teclear` | `a:'monitor_busca'` detalle, empuje 0.08 · corte | `exclamacion` sobre intruso p86; `onda` p86 | tecleo; tono grave p86 |
| 13 | p87→p94 | 24,97–27,20 (2,2) | Pero nunca se queda lo suficiente para rastrearlo. | lab · `noche` | La pantalla de la terminal pasa a «DESCONECTADO» y el astrónomo, con el cable de rastreo en la mano, mira el reloj que corre; el intruso se desvanece en una nube de humo | astronomo `enfado`, pose `rascar`; intruso `visible:false` en p92 | `a:'astronomo'` medio, balanceo -5 → `a:'reloj'` en p92 · corte | `humo` en terminal p92; `enfado` junto astronomo p94 | pitido de desconexión p92; tic-tac |
| 14 | p95→p104 | 27,20–30,98 (3,8) | Entonces inventa un proyecto militar secreto, lleno de papeleo aburridísimo. | sdinet · `interior_calido` | El astrónomo con bombilla sobre la cabeza cuelga el cartel «SDInet»; detrás, las pilas de carpetas «TOP SECRET» crecen hasta el techo | astronomo `pillo`, pose `senalar`→`celebrar`; | `a:'cartel_sdinet'` medio → `a:['astronomo','pilas']` conjunto en p101 · transición `fundido` | `bombilla` p96; `polvo` p102 | «ding» de idea p96; papeleo/batir de hojas p101–p104 |
| 15 | p105→p114 | 30,98–33,46 (2,5) | Se lo traga durante horas, y por fin lo ubican: | guarida · `interior_frio` | El intruso descargando carpetas en su monitor mientras el reloj de pared corre a toda velocidad; al final, el reloj se frena y una luz de foco lo señala | intruso `aburrido`→`miedo`, pose `teclear`→`taparse` | `a:'intruso'` medio, lado -10, empuje 0.05 · corte | `zetas` p106; `exclamacion` p114; `onda` p114 | reloj acelerado; golpe + alarma p114 |
| 16 | p115→p120 | 33,46–35,14 (1,7) | vendía lo robado a los soviéticos. | guarida · `interior_frio` | El intruso entrega un maletín al soviético con gorro, que le da una bolsa de dinero | intruso `pillo`, objeto `maletin`, pose `ofrecer`; sovietico `contento`, objeto `saco` | `a:['intruso','sovietico']` americano, lado 8 · corte | `monedas` p119 | música sospechosa; monedas p119 |
| 17 | p121→p126 | 35,14–36,95 (1,8) | ¿Pero cómo lo delataron nueve segundos? | lab · `atardecer` | El astrónomo rascándose la cabeza frente a la pantalla con un «9» enorme y un reloj de arena | astronomo `pensativo`, pose `pensar`→`rascar` | `a:'astronomo'` primer, empuje 0.07 · corte | `interrogacion` p122; `sudor` p124 | sting de pregunta p121 |
| 18 | p127→p137 | 36,95–39,86 (2,9) | Resulta que usaban dos programas: uno medía todo el uso, | lab · `atardecer` | Pared con dos televisores: el izquierdo, «USO TOTAL», con una gráfica que sube y un contador; el astrónomo lo señala | astronomo `contento`, pose `senalar` (mira `izq`) | `a:'tele_uso'` medio, empuje 0.05 → panorámica suave · barrido | `brillos` en gráfica p133 | sting explicativo p127; ping p133 |
| 19 | p138→p144 | 39,86–41,59 (1,7) | y otro se lo cobraba a cada usuario. | lab · `atardecer` | La cámara barre al televisor derecho, «COBRO», con una lista de cuentas y monedas cayendo en cada renglón | astronomo `contento`, pose `senalar` (mira `der`) | `a:'tele_cobro'` medio, ráfaga desde la izquierda · corte | `monedas` junto a tele p141 | caja registradora p141 |
| 20 | p145→p154 | 41,59–44,13 (2,5) | El intruso usaba una cuenta sin nadie a quien cobrarle. | lab · `atardecer` | Primer plano de la lista de cobro: un renglón con la silueta del intruso y el cobro vacío «—»; el astrónomo lo rodea con la lupa | astronomo `sospecha`, pose `senalar`, objeto `lupa` | `a:'tele_cobro'` primer, desplaza [-0.1,0], empuje 0.07 · corte | `interrogacion` p151; `brillos` p154 | tecleo; plin hueco p152 |
| 21 | p155→p170 | 44,13–47,70 (3,6) | Es como un medidor de luz que marca de más: alguien está colgado de tu cable. | casa · `atardecer` | La casa con su medidor de luz girando como loco; en p165 la cámara sube por el cable y encuentra al intruso colgado de él como un mono | astronomo `serio`, pose `senalar`; intruso `miedo`, pose `arriba`, colgado en `cable_medio` | `a:'medidor'` medio → ráfaga a `a:'cable_medio'` en p165 · fundido | `sudor` p167; `chispas` en cable p168 | zumbido eléctrico; sting cómico p166 |
| 22 | p171→p183 | 47,70–50,83 (3,1) | Esos centavos eran la huella de un espía, no un error de cuentas. | lab · `amanecer` | El astrónomo sostiene la moneda y la lupa; en la pared, un cartel «BUSCADO» con la silueta del intruso encapuchado; la moneda proyecta su sombra | astronomo `orgulloso`, pose `sostener`, objeto `moneda` | `a:'astronomo'` medio, lado 8, empuje 0.05 · fundido (amanecer) | `brillos` p175; `exclamacion` p178 | música sube; ping p178 |
| 23 | p184→p194 | 50,83–53,81 (3,0) | El FBI se burló de ellos, y el astrónomo tenía razón. | fbi · `interior_calido` | El agente de pie, con la cara roja y gota de sudor, mientras el astrónomo en la puerta saluda con los brazos en jarras, triunfante | agente `dolor`→`nervioso`, pose `taparse`; astronomo `orgulloso`, pose `jarras` | `a:['agente','astronomo']` conjunto, lado -8 · corte | `sudor` sobre agente p186; `brillos` sobre astronomo p193 | golpe humorístico p187; fanfarria corta p193 |
| 24 | p195→p201 | 53,81–55,79 (2,0) | El espía que entró en computadoras militares | guarida · `interior_frio` | El intruso con orgullo en su cuarto frente a los tres monitores militares, con los brazos tras la cabeza | intruso `orgulloso`, pose `cruzados` | `a:'intruso'` medio, lado 6 · corte | `brillos` p197 | zumbido electrónico |
| 25 | p202→p209 | 55,79–58,28 (2,5) | cayó por no pagar setenta y cinco centavos. | guarida · `interior_frio` | Una moneda gigante («¢») cae del techo y aplasta al intruso, que queda estampado; estrellitas y moneda rodando | intruso `grito`→`mareado`, pose `abajo`, `cae:true` en p205 | `a:'intruso'` entero, `sacudidas` p206 · corte | `estrellas` p206; `polvo` p206; `monedas` p208 | golpe de moneda p206; remate de trombón p208 |

## Los platós

Todos los platós son interiores con `sala` salvo `casa`. En cada uno, las marcas con nombre y los `id` que la historia mueve.
Constructores: busca antes en `formato/referencias/biblioteca.md` (hay platós «laboratorio», «lab», «fbi», «oficina» con `cartel_sdinet`,
«guarida» de esta misma historia); adapta una si encaja; apunta en `V/biblioteca-uso/<plato>.json`.

### lab (laboratorio de computadoras, Berkeley) — planos 1-6, 8-10, 13, 17-20, 22
- Sala 9 × 7 m, alto 3,4, pared fondo teal-grisáceo, suelo baldosa, zócalo, ventana grande (hueco) que muestre el cielo (para que
  los cambios de luz se noten). Luces posibles por plano: `dia`, `atardecer`, `noche`, `amanecer`, `interior_frio`.
- Piezas: 3 `rack` (ids `rack1`, `rack2`, `rack3`, pegados al fondo derecho, x 1,2–2,8); mesa con `ordenador` (id `pc_astro`) y
  `silla_oficina` (id `silla_vacia`, a la izquierda del ordenador, mirando al ordenador) en `mesa_astro`; `impresora` (id
  `impresora`, sobre mesa a la derecha) con **pieza nueva `recibo`** (id `recibo`, hoja larga con cifras y una línea en rojo
  «–0,75», colgando de la impresora); `reloj_pared` (id `reloj`, `anda: true`, `velocidad` alta); `moneda_gigante` (id `moneda`,
  de pie sobre `mesa_astro`, símbolo «¢»); dos `televisor` de pared (ids `tele_uso`: gráfica sube y texto «USO TOTAL»;
  `tele_cobro`: tabla de cuentas con monedas, texto «COBRO», una fila con interrogación o «—»); `mesa_terminales` (mesa larga con
  diez `ordenador` en fila, ids `terminales`, cada uno con cable a pared; uno con pantalla verde «LOGIN» disponible; otro con
  «DESCONECTADO» — se alternan con `alFotograma` o con piezas gemelas `terminal_login`, `terminal_off` ocultas por defecto);
  `pila` (pila de cajas/portátiles de 1,3 m), `cartel` pared «BUSCADO» con silueta (id `cartel_buscado`, **pieza nueva**), cables
  (`cable_rastreo`), `archivador`, `planta`, `lampara_flexo`, `papelera`.
- Marcas: `astro` [-1.0,0,0.6]; `intruso` [1.5,0,-0.5]; `mesa_astro` [-2.8,0,-2.2]; `mesa_terminales` [0.2,0,-1.5]; `pila` [-3.2,0,1.0];
  `impresora_m` [3.2,0,-1.2]; `pizarra_tv` [0,0,-3.2] (bajo las teles).
- Cámaras: desde +Z, a 5–7 m para generales; planos medios sobre cada `id` anterior.

### fbi (oficina de la agencia) — planos 7 y 23
- Sala 7 × 6, pared gris azulada, suelo moqueta, alto 3; luz `interior_calido` con zonas más frías. Piezas: `escritorio` (id
  `escritorio_fbi`), `silla_oficina` (id `silla_agente`), `archivador` ×2, `cartel` pared «FBI» (id `cartel_fbi`), bandera con asta, `reloj_pared`,
  `planta`, `telefono` sobre el escritorio, `ventana`.
- Marcas: `agente` [0,0,-2.5] (detrás del escritorio, de pie); `visitante` [-1.6,0,0.4]; `puerta` [2.4,0,0.2].

### guarida (el cuarto del intruso, Hannover) — planos 11, 12, 15, 16, 24, 25
- Sala 6 × 5, pared violeta oscuro, suelo alfombra, ventana noche con ciudad al fondo; luz `interior_frio` con neón. Piezas: mesa
  con tres `ordenador` (ids `pc1`, `pc2`, `pc3`, pantalla código verde), `monitor_pared` (id `monitor_mil`, texto «ACCESO MILITAR»,
  mapas), pantalla `monitor_busca` (id, texto «BUSCAR: NUCLEAR_»), `lampara_flexo`, `silla_oficina` (id `silla_intruso`), latas
  y cajas de pizza (**pieza nueva `pizza`** opcional), `reloj_pared` (id `reloj_g`, `anda`, `velocidad: 1800`), `sofa`, cables.
- Marcas: `intruso` [0.2,0,-1.2]; `sovietico` [1.9,0,0.0]; `caida` [0.2,3.0,-1.2] (de donde cae la moneda); `maletin` [1.0,0,0.3].

### sdinet (la oficina trampa) — plano 14
- Oficina de papeleo: pared turquesa, alfombra roja, `cartel` «SDInet» «PROYECTO SECRETO» (id `cartel_sdinet`), escritorio,
  pilas de carpetas y libros «TOP SECRET» (ids `pilas`, `pila1`, `pila2`, `pila3`, que crecen), cajas, papeleras. Luz `interior_calido`.
- Marcas: `astro` [0.6,0,0.6]; `escritorio_sdi` [-0.8,0,-2.0]; `pilas_m` [-2.5,0,-1.5].

### casa (fachada con medidor de luz) — plano 21
- Calle de barrio al atardecer: fachada de casa (`casa` o `edificio` bajo), suelo acera, poste de luz de madera con un cable tendido
  hasta la casa (**pieza nueva `cable_luz`**, id `cable`), **pieza nueva `medidor_luz`** (id `medidor`, caja con disco giratorio y
  esfera) en la pared; farola y árbol.
- Marcas: `astro` [-1.5,0,1.5]; `cable_medio` [1.0,3.6,0.2] (donde cuelga el intruso); `medidor_m` [1.8,1.4,-0.2].

## El reparto

| nombre | color | sombrero / pelo | lo que lo distingue |
|---|---|---|---|
| `astronomo` (protagonista) | chaleco naranja `#ff8a1f` (patrón `chaleco`), camisa blanca | pelo `rizado` castaño, barba corta, gafas redondas | siempre con `lupa` o `moneda`; el único naranja del vídeo |
| `agente` | traje azul grisáceo `#4a5a78` (patrón `traje`), corbata roja | pelo `corto`, gafas de sol cuadradas | el FBI; tono sobrio |
| `intruso` | sudadera morada `#6a3dbf`, pantalón negro | `capucha` morada oscura, gafas de sol redondas | nunca se le ve bien la cara |
| `sovietico` | abrigo rojo oscuro `#8e1f2c` | `gorro` (ushanka) | solo en el plano 16 |

## Los actos

- **acto1**: planos 1–6 (0 – 12,42 s): gancho, situación y llamada. Plató: lab.
- **acto2**: planos 7–12 (12,42 – 24,97 s): burla, escalada 1–3. Platós: fbi, lab, guarida.
- **acto3**: planos 13–17 (24,97 – 36,95 s): escalada 4–5 y pregunta. Platós: lab, sdinet, guarida, lab.
- **acto4**: planos 18–21 (36,95 – 47,70 s): mecanismo. Platós: lab, casa.
- **acto5**: planos 22–25 (47,70 – 58,28 s): cierre y remate. Platós: lab, fbi, guarida.

Cambios de luz: `dia` (1–4) → `atardecer` (5–6) → `interior_calido` FBI (7) → `noche` (8–10, 13) → `interior_frio` guarida (11–12, 15–16) →
`interior_calido` sdinet (14) → `atardecer` (17–21) → `amanecer` (22) → FBI cálido (23) → guarida fría (24–25): cinco ánimos de luz.
