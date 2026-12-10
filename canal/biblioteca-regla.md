## Almacén de decorados (Kresko): usar antes de crear

**OBLIGATORIO: la lista de platós la arma un programa, no tú.**
- Al terminar la puerta 4 (planos.md), y siempre antes de lanzar constructores, ejecuta
  `python3 ../canal/preparar_platos.py videos/<este video>` (si el video es retomado ya está hecho: lee
  `V/biblioteca-preasignada.md`). Síguelo al pie de la letra y pásale a cada constructor su línea.
- **Escribe el título de cada plató en planos.md con su lugar y su año**, así:
  `### taller — el taller del pintor (Ámsterdam, 1945)`. Con eso el programa busca en el almacén un decorado de la
  misma época, el mismo país y la misma institución. Sin lugar ni año no puede buscar y todo sale NUEVO (más caro).

Lo que puede decir ese archivo:
- **USAR TAL CUAL**: el decorado ya está copiado en `escena/platos/<plato>.js` con sus piezas, y carga. **No lo
  reescribas ni lo «adaptes»**: reescribirlo cuesta lo mismo que hacerlo nuevo, y eso es justo lo que el almacén evita.
  - Arma tus planos con **sus** marcas (el archivo dice cuáles son).
  - Pon en su `banco.camaras` las cámaras de **tus planos reales** y fotografíalo (`node banco.mjs platos/<plato>.js`).
    Si una foto deja ver el borde del decorado, algo flotando o un sitio que no se reconoce, corrige **solo tu cámara**.
  - Puedes cambiar el **texto** de un cartel si no va con esta historia. Nada más.
  - Si aun así no sirve para tus planos, constrúyelo NUEVO y explica por qué en el informe.
- **TERMINAR**: el video retomado ya trae el archivo; trabaja sobre él, sin reescribirlo.
- **NUEVO**: lo construye el constructor de platós como siempre (manual entero, banco de pruebas con las cámaras de
  los planos reales, mirar las fotos y corregir). Al publicar el video entra al almacén para los que vengan.

La calidad manda: nunca se entrega un plató peor para ahorrar.

Para personajes y escenas sigue valiendo el catálogo `formato/referencias/biblioteca.md` (una línea por pieza: lee
solo la que te sirva, no la biblioteca entera).

Al terminar cada plató, apúntalo en `V/biblioteca-uso/<plato>.json` (un archivo por plató, para no pisarse con los
otros constructores):
`{"plato": "<plato>", "pieza": "<decorado del almacén o vacío>", "como": "usada|nueva|descartada", "motivo": "<una frase>"}`.
En el `INFORME.md`, una sección «Biblioteca» con lo mismo en una tabla corta.
