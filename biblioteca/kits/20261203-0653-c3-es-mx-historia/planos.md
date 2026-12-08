# Plan de planos · 20261203-0653-c3-es-mx-historia (Frederic Tudor y el hielo al trópico)

Voz: 58.85 s, 212 palabras (`voz/palabras.json`, `escena/palabras.json`). `data-duration` = 58.85 + 0.1 = **58.95**.
Todo se ata a índices `pN` (nunca a segundos). Piezas compartidas ya hechas en `escena/piezas/hielo.js` (no se registran de
nuevo): `hielo` (bloque 0,6 m), `pila_hielo` (`n`), `barco_hielo` (9 m, proa a +X, `filas`), `aserrin` (`hielo` = bloques que
asoman), `cobija` (bulto con retazos; envuelve un bloque o a un personaje), `calor` (3 ondas rojas hacia +X; partes.onda0..2),
`corona_hielo` (0,36 m, se pone con `lleva()` sobre la coronilla de Tudor).

## Tabla de planos (24 planos, 7 platós)

| # | Palabras | Seg (de–a) | Lo que dice | Plató y luz | Lo que se ve (literal) | Personajes y cara | Cámara y transición | Efecto en pantalla | Sonido |
|---|---|---|---|---|---|---|---|---|---|
| 1 | p0–p8 | 0.00–2.20 | «Él llenó un barco con ochenta toneladas de hielo» | caribe · dia | **Primer fotograma:** el bergantín `barco_hielo` (azul, cargado hasta arriba de bloques de hielo) navega por el mar turquesa hacia una isla con palmeras; ola, sol fuerte. El barco avanza despacio de izq. a der. (alFotograma) | — (sin personajes) | General baja, a la altura del agua, `empuje` suave hacia el barco; corte seco de entrada | `salpicadura` en la proa en p5 | swoosh de entrada (p0), olas de fondo, golpe de bloque en p5 («ochenta») |
| 2 | p9–p15 | 2.20–3.69 | «y lo mandó a vender al Caribe» | muelle · dia | Tudor en el muelle de Boston saluda con el sombrero/brazo a un barco_hielo que se aleja hacia el mar (alFotograma: el barco sale de cuadro por la derecha); gaviotas no, sí cajas y barriles | **tudor** `saludar`, `contento`, `mira: der` | Americano de Tudor de espaldas-3/4 (`lado -20`) y ráfaga a general siguiendo el barco en p13; transición `destello` al final del plano siguiente | `brillos` junto al hielo del barco en p12 | silbato de barco (p11), olas |
| 3 | p16–p21 | 3.69–6.22 | «Verás, es Boston, mil ochocientos seis,» | finca · dia (invierno) | Plano muy general del estanque helado de la familia Tudor entre pinos nevados, casa de campo al fondo; un cartel de poste «BOSTON 1806» (cartel del mundo) en primer término a la izquierda; humo de la chimenea | **tudor** pequeño en el hielo `pensar`, `pillo` | Gran general con `empuje` lento y baja a americano en p19; transición `destello` | `humo` en la chimenea | golpe seco en el destello; viento suave, campanilla (p16) |
| 4 | p22–p28 | 6.22–8.27 | «y su familia tiene un estanque congelado» | finca · dia | Tudor en medio del estanque helado golpea el hielo con la `pose: senalar` hacia las pilas de bloques cortados (`pila_hielo`) y los bloques alineados; todo azul celeste y blanco bajo sol bajo | **tudor** `senalar`, `orgulloso` | Medio a ras, `lado 14` y ráfaga a plano de las pilas en p26 (`a: 'pilas'`) | `brillos` sobre las pilas en p27 | crujido de hielo (p26), «ting» brillante (p27 «congelado») |
| 5 | p29–p38 | 8.27–11.28 | «Ningún capitán quiere cargarlo, así que se compra un barco» | muelle · dia | En el muelle, el capitán se da la vuelta cruzado de brazos y con asco ante los bloques; Tudor le ofrece una bolsa; en p33 Tudor, solo, saca una bolsa de monedas, la agita y sonríe delante de su barco recién comprado (`barco_amarre`) | **capitan** `cruzados`→`atras`, `asco`; **tudor** `ofrecer` `nervioso`→`contento` (p36) | Medio de los dos (`a: ['capitan','tudor']`), ráfaga a Tudor con el barco detrás en p33 | `monedas` desde su mano en p36; `enfado` junto al capitán en p30 | golpe de rechazo (p30), tintineo de monedas (p36), «ding» de compra (p37) |
| 6 | p39–p45 | 11.28–13.38 | «El periódico se burla: "No es broma."» | muelle · dia | Frente al quiosco `PRENSA` el periodista levanta un periódico (`pergamino`) y lee riendo (habla desde p43); detrás Tudor y el barco, pequeños, cabizbajos | **periodista** `senalar`, `risa`, `habla: ['p43','p45f']` | Primer plano del periodista, `empuje` leve; barrido corto de entrada | `exclamacion` sobre él en p43 | pasar de página (p39), risa corta |
| 7 | p46–p52 | 13.38–15.73 | «Esperamos que no resulte un negocio resbaloso.» | muelle · dia | El periodista sigue leyendo; delante, un bloque de hielo en el muelle: el capitán pasa, lo pisa y **resbala** en p52 (cae de espaldas, estrellas). Tudor aprieta los dientes. | **periodista** `habla` hasta p52f; **capitan** `cae: 'atras'` en p52, `dolor`; **tudor** `enfado` | Americano de los tres, la cámara baja con `balanceo` en p52; `sacudidas: ['p52']` | `estrellas` sobre el capitán en p52 | patinazo (p52), golpe seco, risas |
| 8 | p53–p63 | 15.73–18.88 | «El hielo llega, y casi nadie lo compra: no saben usarlo.» | caribe · dia | El barco ya atracado en el embarcadero de la isla; Tudor, junto a una pila de bloques descargada, sonríe esperanzado; un comprador con sombrero de paja se acerca, coge un bloque con las dos manos, lo da vuelta sin saber qué hacer y lo mira con sospecha | **tudor** `ofrecer` `pillo`→`nervioso` (p61); **comprador** `sostener` `sospecha`→`sorpresa` | Americano de Tudor y la pila (`lado -10`), ráfaga a primer del comprador con el bloque en p59 | `interrogacion` sobre el comprador en p61 | bloque de hielo dejado (p55), «hm?» de duda; trópico: grillos/olas |
| 9 | p64–p68 | 18.88–20.77 | «Sin dónde guardarlo, se derrite.» | caribe · dia | La pila de hielo bajo el sol se encoge (alFotograma: escala decreciente) y un charco azul crece a su alrededor; ondas de calor sobre ella; Tudor con sudor y la boca abierta | **tudor** `encoger`/`taparse`, `miedo`, `acciones: p67 → dolor` | Plano a ras inclinado (`balanceo -6`), empuje hacia la pila; sol casi cenital | `sudor` en Tudor en p65; `onda`/calor en la pila | siseo de derretirse (p67), goteo, tuba triste |
| 10 | p69–p76 | 20.77–23.13 | «Pierde una fortuna y acaba preso por deudas.» | carcel · noche (interior_frio) | Tudor tras los barrotes de la celda, con el bolsillo del revés y una bolsa de monedas vacía; una única ventana con luna; un cartel «DEUDAS» (parte del mundo) en la pared | **tudor** `encoger`, `triste` → `llorando` en p75 | Fundido de entrada (luz de día → noche, corte de ánimo); medio frontal con los barrotes en primer término, `empuje` | `monedas` que se van volando en p71 (efecto en su mano); `sudor` en p74 | cerrojo de celda (p74), moneda que cae, silencio |
| 11 | p77–p88 | 23.13–26.34 | «Pero se pone más raro: empieza a regalar hielo a los cantineros» | taberna · interior_calido | Tudor, ya fuera, entra en la taberna cargando un bloque de hielo y se lo ofrece al cantinero detrás del mostrador; el cantinero lo mira sorprendido. Barriles, jarras, luz de lámparas | **tudor** `ofrecer` `pillo`; **cantinero** `sorpresa` | Americano en la puerta (marca `puerta`), ráfaga a primer del cantinero en p84; transición `destello` | `brillos` sobre el hielo en p84 | puerta/campanilla (p77), «ding» de hielo (p84) |
| 12 | p89–p99 | 26.34–29.45 | «con una condición. La bebida fría, al precio de la tibia.» | taberna · interior_calido | Primero primer plano de Tudor con un dedo en alto (`alto`); en p92 la cámara baja al mostrador: dos copas, una con hielo azul y otra tibia, con el mismo cartel de precio «1» entre las dos | **tudor** `alto`, `pillo`; **cantinero** `pensativo` | Primer de Tudor → ráfaga a detalle del mostrador (`a: 'copas'`) en p92 | `monedas` pequeñas sobre el mostrador en p98 | golpe en mostrador (p89), tintineo de copas, moneda (p98) |
| 13 | p100–p109 | 29.45–31.50 | «Y quien la prueba fría ya no la quiere tibia.» | taberna · interior_calido | El cantinero bebe la copa fría y se queda feliz; en p105 aparta la tibia con asco; Tudor sonríe de oreja a oreja | **cantinero** `taza`, `contento`→`asco` (p105); **tudor** `contento`, `celebrar` p108 | Medio de los dos, `empuje`; corte | `corazones` sobre el cantinero en p103; `brillos` en p108 | trago/aaah (p103), ruido de copa apartada (p106) |
| 14 | p110–p114 | 31.50–33.44 | «Entonces manda ciento ochenta toneladas a la India,» | muelle · atardecer | Tudor señala (`senalar`) desde el muelle una montaña de bloques mucho mayor que la primera, que los estibadores cargan en un barco_hielo con `filas: 4`; cielo naranja | **tudor** `senalar`, `orgulloso` | Americano de Tudor con la pila, ráfaga a general del barco enorme en p112; transición `fundido` | `brillos` en el hielo en p113 | olas, cabestrante, «ding» (p113 «ochenta») |
| 15 | p115–p121 | 33.44–35.24 | «a la India, cuatro meses de viaje.» | muelle · atardecer→noche | El barco cargado de hielo se aleja hacia el horizonte; el cielo pasa de atardecer a noche con estrellas (tiempo que pasa) mientras el barco se hace pequeño | — | General con cámara quieta, `luz: { de: 'atardecer', a: 'noche', desde: 'p115', hasta: 'p121f' }` | `onda` en la estela en p118 | silbato lejano (p115), olas, «tic-tac» del tiempo (p118) |
| 16 | p122–p130 | 35.24–37.08 | «"¡Le va a llegar un barco de agua tibia!"» | calcuta · atardecer | En el puerto, el mercader del turbante se ríe a carcajadas señalando al barco; a su lado la multitud se parte de risa | **mercader** `senalar`, `risa`, `habla: true`; multitud `vitorea` | Primer plano del mercader (`lado -12`) + multitud al fondo, ráfaga a general en p128 | `exclamacion` en p126 | carcajadas de la multitud, mercado indio de fondo |
| 17 | p131–p135 | 37.08–39.22 | «Pero llegan cien toneladas, enteras.» | calcuta · atardecer | El barco atraca con una pila de bloques de hielo intacta y brillante; el mercader se queda con la boca abierta, la multitud enmudece | **mercader** `sorpresa`→`miedo` (p134); multitud `quieto` | Ráfaga desde el barco al mercader, `destello` de entrada | `exclamacion` en p133; `brillos` sobre los bloques | golpe seco (p131), silencio de multitud, «ting» de hielo (p134) |
| 18 | p136–p143 | 39.22–41.13 | «¿Cómo aguanta el hielo cuatro meses de calor?» | bodega · noche | En la bodega del barco, un bloque de hielo solo en medio del cuarto; las ondas de calor se acercan por la izquierda hacia él; Tudor, de brazos cruzados, mira con una ceja | **tudor** `pensar`, `pensativo` | Detalle del bloque, `empuje`; entra con `fundido` | `interrogacion` sobre Tudor en p136; `sudor` en p140 | tono de pregunta (p136), calor zumbando |
| 19 | p144–p151 | 41.13–43.14 | «Resulta que lo entierra en aserrín y paja.» | bodega · noche | Tudor con un cubo echa aserrín (y paja) sobre el bloque; el montón de aserrín crece (alFotograma) hasta cubrirlo casi del todo, con la paja alrededor | **tudor** `sostener`+`cubo`, `contento` | Medio a ras, ráfaga a plano detalle del montón en p148; | `polvo` al caer el aserrín en p147 | pala/aserrín que cae (p147), «shhh» |
| 20 | p152–p164 | 43.14–46.62 | «El aserrín atrapa aire, y el aire casi no deja pasar el calor.» | bodega · noche | Primer plano muy cercano del aserrín (`aserrin` gigante con bloque asomando): chispitas de aire (brillos) quedan atrapadas entre los granos; las 3 ondas de `calor` llegan por la izquierda y **se detienen y se apagan** (alFotograma: escala a 0) contra el montón | — | Detalle, `empuje` suave y balanceo lento; corte | `brillos` dentro del aserrín en p154; `chispas` pequeñas donde chocan las ondas en p161 | burbujeo suave (p154), «fff» del calor al chocar (p161) |
| 21 | p165–p179 | 46.62–50.56 | «Es como una cobija: no da calor, solo lo frena, también el que quiere entrar.» | bodega · noche | Tudor, envuelto en una `cobija` con la cabeza fuera, tiritando de gusto junto al bloque; las ondas de calor que vienen de fuera chocan y se frenan contra la cobija en p175–p179. En p170 Tudor abre los brazos mostrando que la cobija no calienta (no hay llama) | **tudor** `contento`, `pose: cruzados`, `tiembla` en p166 | Medio, ráfaga a primer de la cara en p171 y de nuevo a medio en p176 | `corazones` p168 (cariño de cobija); `brillos` en p178 | roce de tela (p168), «fff» del calor frenado (p176) |
| 22 | p180–p189 | 50.56–53.39 | «El aserrín se lo regalan los aserraderos: es su basura.» | finca · dia (mañana limpia) | En el aserradero de la finca, el aserrador (con gorra) tira a paladas un montón enorme de aserrín por la ventana hacia un `tronco`; Tudor abajo lo coge con un cubo y dice gracias con las dos manos; un cartel «GRATIS» en el montón | **aserrador** `ofrecer`, `contento`→`serio` (p187 «basura»); **tudor** `celebrar` | Americano de ambos con el montón, ráfaga a detalle del cartel «GRATIS» en p186 | `polvo` en p182 | risas, pala (p182), monedas no: «plop» (p188 «basura») |
| 23 | p190–p201 | 53.39–56.16 | «Los que se rieron se equivocaron: lo llaman el Rey del Hielo.» | muelle · amanecer | Amanecer dorado en el muelle de Boston. El periodista y el capitán, con cara de haberse tragado un limón, ven pasar a Tudor sobre una montaña de bloques; a partir de p196, `corona_hielo` aparece sobre la cabeza de Tudor (lleva sobre `coronilla`) y la multitud lo vitorea | **periodista** `triste`/`dolor`, **capitan** `sudor`, **tudor** `orgulloso` `celebrar` p199, multitud `vitorea` | Medio de los dos burlones (`a:['periodista','capitan']`), ráfaga a Tudor con la corona en p196; transición `fundido` (luz → amanecer) | `sudor` sobre el periodista p191; `brillos` en la corona p199 | ¡ouch! de trombón (p193 «equivocaron»), fanfarria corta (p199), vítores |
| 24 | p202–p211 | 56.16–58.85 | «Se hizo rico vendiendo agua de estanque envuelta en basura.» | muelle · amanecer | Tudor coronado, de pie sobre la pila de hielo, bajo una lluvia de billetes (`billetes`); en p207 la cámara baja al remate gráfico: un solo bloque de hielo envuelto en un montón de aserrín dentro de un `contenedor` de basura, con un cartel_precio de «$$$» | **tudor** `celebrar`, `risa` | Medio (`a: 'tudor'`) → ráfaga a detalle del contenedor (`a: 'contenedor'`) en p207, y se queda; corte | `billetes` en p202; `brillos` en el hielo del contenedor p209 | caja registradora «ka-ching» (p203), «plop» de basura (p211) |

Franja de subtítulos libre (62–78 % de la altura): caras y objetos clave por encima, o en el 15–60 %.
**Luz**: día (1–9) → noche fría (10, celda) → interior cálido (11–13) → atardecer (14–17) → noche (15 transición; 18–21 bodega) → día limpio (22) → amanecer (23–24): seis estados.
**Pieza nueva**: solo `corona_hielo` (hecha) y las que cada plató pida para entenderse (carcel_*, taberna_*, calcuta_*, etc., siempre con prefijo del plató).

## Los platós

Todos: `import '../piezas/hielo.js'` donde use piezas de hielo. Prefijo del plató delante de cada pieza nueva que registre
(`carcel-barrotes`, `taberna-copas`…). Marcas = posiciones con nombre en el propio plató.

1. **caribe** · isla de Martinica (trópico), luz `dia` con sol alto y brillante. Mar turquesa (`mar`), orilla de arena (suelo
   `{ textura:'tierra', color:'#f0d9a0' }` o dunas), 6–8 palmeras (`arbol` tipo palmera), un embarcadero de tablones, chozas
   (`choza`), un `puesto` de fruta, arbustos con flores; fondos montañas/colinas verdes. Planos: 1, 8, 9.
   Marcas: `embarcadero` [3,0,-1] (donde atraca el barco), `pila` [-1.5,0,1] (la pila de hielo, id `pila_caribe`),
   `tudor` [-0.2,0,2], `comprador` [1.6,0,1.8]. Ids: `barco` (barco_hielo en el mar, se mueve a mano en el plano 1; proa a +X; en
   el plano 8 atracado en `embarcadero`), `pila_caribe` (pila_hielo n≈9, se encoge en el 9), `charco` (charco azul que
   crece en el 9). Cámaras: 1 general baja desde z+ (ve el mar y las palmeras al fondo), 8 americano, 9 a ras.
2. **muelle** · Boston, puerto de madera con almacenes, luces `dia` (planos 2, 5–7), `atardecer` (14, 15) y `amanecer` (23, 24).
   Muelle de tablones largo hacia el mar (`mar` a la izquierda/derecha), bolardos (`tocon`/`barril`), `caja`, `barril`, un
   `kiosco` «PRENSA», casas de entramado (`casa`) de fondo, otro barco amarrado. Planos 2, 5, 6, 7, 14, 15, 23, 24.
   Marcas: `muelle_pie` [0,0,1], `kiosco` [-3,0,-1] (id `kiosco`), `tudor` [0.8,0,2], `capitan` [-1.2,0,2], `bolsa` [0.8,0,2],
   `barco_amarre` [4,0,-4], `montana` [0,0.0,-0.5] (donde se apila el hielo de los planos 14/23/24, id `montana_hielo`:
   `pila_hielo` n≈16, grande), `trono_basura` [3.5,0,1.5] (el `contenedor` de basura del plano 24, id `contenedor`, con un `hielo` envuelto en
   `aserrin` encima o dentro), `bloque_resbala` [-0.4,0,3] (el `hielo` suelto que pisa el capitán en el 7, id `hielo_suelto`).
   Ids móviles: `barco_sale` (barco_hielo que se aleja en 2 y 15), `barco_carga` (barco_hielo grande `filas: 4` en 14).
   Cámaras: general desde z+ ligeramente a la izquierda; primeros planos con fondo desenfocado de casas.
3. **finca** · estanque helado de la familia Tudor, invierno (luz `dia` fría) y aserradero. Suelo nieve (`'#eef4ff'`/hierba
   blanca), estanque ovalado de hielo (un `plano` azul o `charco` grande), pinos (`arbol` tipo pino), una casa de campo
   (`casa`) con `humo`, valla; **al otro lado** un cobertizo de aserradero con troncos (`tronco`), un gran montón de `aserrin`
   (`radio` 3) y un cartel `GRATIS`. Planos 3, 4, 22. Marcas: `estanque` [0,0,-3], `tudor_hielo` [0,0,-1], `pilas` [3,0,-2] (id
   `pilas`: dos `pila_hielo`), `cartel_bienvenida` [-4,0,3] (el `cartel` «BOSTON 1806», id `cartel_boston`), `aserradero` [-3,0,-6]
   (cobertizo y ventana), `aserrin` [-2,0,-3] (id `montana_aserrin`), `tudor_aserrin` [0.5,0,0.5], `aserrador` [-2.4,0,-1.5].
   Cámaras: 3 gran general en picado suave; 4 medio a ras con las pilas; 22 americano con el montón.
4. **carcel** · celda de deudores, luz `interior_frio` (azulada) con un haz de luna por la ventana. Sala pequeña de piedra
   (`sala` con pared `'#5a5f7a'`, suelo `adoquin`), barrotes (`valla` tipo metal o piezas propias) delante de la cámara, un
   catre, una ventana alta con luna, cartel de pared «DEUDAS». Plano 10. Marcas: `celda` [0,0,0.5] (Tudor), `barrotes` [0,0,2]
   (la reja, delante). Cámara: medio frontal con la reja en primer término, sin tapar la cara (la reja a los lados/bajo).
5. **taberna** · taberna cálida, luz `interior_calido`. `sala` con madera, mostrador largo (`mesa` largo 3 + `tarima`), estantes
   con `jarra`s, `barril`es, `lampara` colgante y de pie (luz), cuadro, `puerta_interior` con campanilla. Planos 11, 12, 13.
   Marcas: `puerta` [-3,0,2.5], `mostrador` [0.5,0,-0.5], `cantinero` [0.8,0,-1.2] (detrás del mostrador), `tudor` [-0.6,0,1],
   `copas` [0.9,0.92,-0.3] (sobre el mostrador, dos `jarra` tipo copa: una con hielo azul, otra tibia; id `copas`, con un
   `cartel_precio` pequeño «1» en medio). Cámaras: americano / primer / detalle de las copas.
6. **calcuta** · puerto de Calcuta (India) al atardecer, luz `atardecer`. Muelle de tablones y mar, fondo `ciudad`/`pueblo`
   con luces, palmeras, `puesto`s con `toldo` de rayas, `banderines`, barco amarrado; multitud (`multitudes`: `grupo`/`fila`
   con turbantes y túnicas, `accion: 'quieto'` o `'vitorea'` según el plano). Planos 16, 17. Marcas: `mercader` [-0.6,0,2],
   `multitud` [1.8,0,0], `atraque` [3,0,-3] (donde llega el barco, id `barco_india`, barco_hielo con pila intacta). Cámaras:
   primer plano del mercader con la gente detrás; general al barco.
7. **bodega** · bodega de madera de un barco, luz `noche` (azul con una linterna cálida `lampara`/`farol`). `sala` de
   tablones oscuros, vigas, fardos, barriles, escotilla con luz de luna, bloque de hielo en el centro (id `bloque`, `hielo`
   con `tam` 1.0) y el montón `aserrin` (id `monton`, `hielo: 1`), `calor` a la izquierda (id `calor`, partes.onda0..2),
   `cobija` (id `cobija`) a la derecha. Planos 18, 19, 20, 21. Marcas: `centro` [0,0,0], `tudor` [1.4,0,1.2], `calor` [-3,1,0.3],
   `bloque` [0,0,0], `monton` [0,0,0]. Cámaras: detalle del bloque, medio de Tudor, detalle del aserrín.

## El reparto

| Nombre | Color/ropa | Sombrero | Distintivo | Dónde |
|---|---|---|---|---|
| **tudor** (protagonista) | `tubo`, ropa **naranja `#ff5a1f`**, cinturón marrón, pelo corto castaño | `chistera` negra | joven, cejas gruesas, expresivo. El único naranja del vídeo (hielo azul = contraste) | todos menos 1, 16, 17, 23 (aparece como corona) |
| **capitan** | `tubo`, verde `#2f8f5a`, franjas | `gorra` | barba corta | 5, 7, 23 |
| **periodista** | `tubo`, mostaza `#e0b02b`, `chaleco`, corbata | `visera` | gafas redondas, `pergamino` = periódico | 6, 7, 23 |
| **comprador** | `tunica`, turquesa `#1fb5a6`, `liso` | `sombrero` de paja | piel blanca (como todos), bigote fino | 8 |
| **cantinero** | `tubo`, rojo vino `#b3263e`, `delantal` blanco | ninguno (`pelo: calvo`) | bigote grande | 11–13 |
| **mercader** | `tunica`, morado `#8e44ad`, `franjas` doradas | `turbante` | bigote fino, expresivo | 16, 17 |
| **aserrador** | `tubo`, verde oliva `#7a8f2f`, `peto` | `gorra` | barba larga corta (`perilla`) | 22 |

Sólo `tudor` es naranja; ningún plató domina el naranja. Multitudes: Boston (muelle, plano 23) con gente de sombreros variados; India (calcuta) con turbantes.

## Los actos

- **acto1** — gancho, situación y burla: planos 1–7 (0.00–15.73 s).
- **acto2** — escalada: derroche y cárcel + cantineros: planos 8–13 (15.73–31.50 s).
- **acto3** — India: planos 14–17 (31.50–39.22 s).
- **acto4** — pregunta y mecanismo: planos 18–21 (39.22–50.56 s).
- **acto5** — remate: planos 22–24 (50.56–58.95 s).

## Nota de sonido para el sonidista (música y efectos)

Música: pieza ligera y juguetona de aventura marinera/ragtime, con un cambio de color en el mecanismo (más suave/misteriosa)
y vuelta alegre al remate. Efectos (≈ 20): ver la columna «Sonido» de la tabla (palabras `pN`).
