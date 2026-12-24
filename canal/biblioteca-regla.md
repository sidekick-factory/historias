## Almacén de decorados (Kresko): usar antes de crear

**Mirar antes de crear (21-dic).** Con el guion terminado y ANTES de escribir `planos.md` (puerta 4), pide el menú del
almacén diciendo el año y el lugar de tu historia:
`python3 ../canal/preparar_platos.py menu videos/<este video> <año> <país o ciudad>` (ej.: `… 1925 chicago`,
`… -44 roma`, `… 2016 mexico`). Deja `V/biblioteca-menu.md` con los decorados que ya existen de esa época y ese país,
los **comodín** (interiores corrientes de hoy que sirven en cualquier país) y los de explicación.
- Si una escena puede pasar en uno de ellos **sin cambiar la historia**, elígelo: mira su foto, usa ese tipo de sitio y
  escribe al final del título de tu plató `· almacén: <id>`, así:
  `### oficina — la oficina del banco (Chicago, 1925) · almacén: oficina-1a2b3c4d`. El programa lo copia tal cual.
- Nunca cambies la historia, la época ni el lugar para que encaje un decorado. Si ninguno sirve, créalo como siempre.
- Un decorado elegido así se trata como «USAR» (abajo, con perillas): se fotografía con tus cámaras, se quitan o cambian
  los objetos que no van, y solo si el sitio mismo no sirve se hace nuevo y se explica en el informe.

**OBLIGATORIO: la lista de platós la arma un programa, no tú.**
- Al terminar la puerta 4 (planos.md), y siempre antes de lanzar constructores, ejecuta
  `python3 ../canal/preparar_platos.py videos/<este video>` (si el video es retomado ya está hecho: lee
  `V/biblioteca-preasignada.md`). Síguelo al pie de la letra y pásale a cada constructor su línea.
- **Escribe el título de cada plató en planos.md con su lugar y su año**, así:
  `### taller — el taller del pintor (Ámsterdam, 1945)`. Con eso el programa busca en el almacén un decorado de la
  misma época, el mismo país y la misma institución. Sin lugar ni año no puede buscar y todo sale NUEVO (más caro).
- **El lugar es donde ESTÁ ese sitio, no lo que nombra la historia** (11-dic). Una oficina de Mountain View es de EE. UU.
  aunque la estafa termine en China; un banco de Riga es de Letonia aunque su cartel diga «Hong Kong». Pon la ciudad
  real y el país si la ciudad es poco conocida: `### oficina — la oficina de cuentas (Mountain View, EE. UU., 2014)`.
  Y la **primera línea** de cada `platos/<plato>.js` (el comentario de arriba) dice lo mismo: qué sitio es, ciudad y
  año. Esa línea es la ficha con la que el almacén lo vuelve a usar en otros videos: si dice mal el lugar, ese decorado
  no se reutiliza nunca donde corresponde.

Lo que puede decir ese archivo:
- **USAR (con perillas, 24-dic)**: el decorado calza en época, lugar y tipo de sitio. La base ya está en
  `escena/platos/base/<plato>.js` (**no la toques**: paredes, suelo, medidas y marcas quedan como están, así nada se
  mueve ni tiembla) y tu plató es `escena/platos/<plato>.js` = `perillas(base, { })`.
  - **Nunca lo descartes por traer objetos de otra historia.** Es lo normal: un decorado se hizo para otro video. Lo que
    no va (una pantalla, dinero, papeles, un cartel, una persona de relleno) se quita con `quitar`; un texto se cambia con
    `carteles`; un color con `colores`; lo que falte se pone con `extras` en sus marcas.
  - Arma tus planos con **sus** marcas, pon tus cámaras en su `banco.camaras`, fotografíalo y **mira** las fotos.
  - Solo se hace NUEVO si el **sitio mismo** no es el de tu historia (otro tipo de lugar, paredes o ventanas que no se
    arreglan con perillas). Explica en el informe qué tenía el sitio que no servía.
  - Apúntalo como `"como": "usada"` (o `"adaptada"` si quitaste o pusiste objetos).
- **Crear sigue estando bien** cuando la escena es muy específica y no hay nada parecido: ese decorado entra al almacén y
  el próximo video lo encuentra. Así, cuanto más crece la biblioteca, menos cuesta cada video.
- **USAR TAL CUAL**: el decorado ya está copiado en `escena/platos/<plato>.js` con sus piezas, y carga. **No lo
  reescribas ni lo «adaptes»**: reescribirlo cuesta lo mismo que hacerlo nuevo, y eso es justo lo que el almacén evita.
  - Arma tus planos con **sus** marcas (el archivo dice cuáles son).
  - Pon en su `banco.camaras` las cámaras de **tus planos reales** y fotografíalo (`node banco.mjs platos/<plato>.js`).
    Si una foto deja ver el borde del decorado, algo flotando o un sitio que no se reconoce, corrige **solo tu cámara**.
  - Puedes cambiar el **texto** de un cartel si no va con esta historia. Nada más.
  - Si aun así no sirve para tus planos, constrúyelo NUEVO y explica por qué en el informe.
- **TERMINAR**: el video retomado ya trae el archivo; trabaja sobre él, sin reescribirlo.
- **VARIANTE** (11-dic): no había uno idéntico, pero sí uno del mismo tipo de sitio y de la misma época. La base ya está
  en `escena/platos/base/<plato>.js` (**no la toques**) y tu plató es `escena/platos/<plato>.js` = `perillas(base, { })`.
  - Gira **solo** sus perillas (lista en la cabecera de `escena/perillas.js`): `carteles` en el idioma de tu sitio,
    `colores`, `pared`/`suelo`/`techo`/`zocalo`, `luz`, `sol`, `grado`, `quitar` (todo lo que no sea de tu época o tu
    país) y `extras` (piezas del kit en sus marcas).
  - Arma tus planos con **sus** marcas, pon tus cámaras en su `banco.camaras`, fotografíalo y **mira** las fotos. Si el
    sitio no se reconoce como el de tu historia, constrúyelo NUEVO (reescribe solo tu `platos/<plato>.js`) y explica por qué.
  - Apúntalo como `"como": "adaptada"`.
- **NUEVO**: lo construye el constructor de platós como siempre (manual entero, banco de pruebas con las cámaras de
  los planos reales, mirar las fotos y corregir). Al publicar el video entra al almacén para los que vengan.

La calidad manda: nunca se entrega un plató peor para ahorrar.

Para personajes y escenas sigue valiendo el catálogo `formato/referencias/biblioteca.md` (una línea por pieza: lee
solo la que te sirva, no la biblioteca entera).

Al terminar cada plató, apúntalo en `V/biblioteca-uso/<plato>.json` (un archivo por plató, para no pisarse con los
otros constructores):
`{"plato": "<plato>", "pieza": "<decorado del almacén o vacío>", "como": "usada|nueva|descartada", "motivo": "<una frase>"}`.
En el `INFORME.md`, una sección «Biblioteca» con lo mismo en una tabla corta.
