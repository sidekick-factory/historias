

## Biblioteca de piezas (Kresko): buscar antes de crear

Antes de escribir un plató, un personaje o una escena, abre `formato/referencias/biblioteca.md` (el catálogo: una línea
por pieza, con sus etiquetas). Es barato: no leas la biblioteca entera.

1. Busca por etiquetas una pieza parecida a la que necesitas (el sitio, los objetos, los personajes).
2. Si hay una, lee **solo ese archivo**, cópialo a `V/escena/platos/<plato>.js` y adáptalo a tu ficha (marcas, cámaras, luz).
3. Una foto del banco de pruebas y compárala con la ficha. Si no encaja, prueba **una** alternativa más. Si tampoco,
   créala nueva. Nunca más de 2 intentos por plató.
4. No repitas el mismo plató de la biblioteca que usó el video anterior del mismo idioma si hay otro que sirva.
5. Al terminar cada plató, apúntalo en `V/biblioteca-uso/<plato>.json` (un archivo por plató, para no pisarse con los
   otros constructores):
   `{"plato": "<plato>", "pieza": "<archivo de la biblioteca o vacío>", "como": "reutilizada|adaptada|descartada|nueva", "motivo": "<una frase>"}`.
   Si probaste una pieza que no encajó, ponla en otro archivo `<plato>-descartada.json` con `"como": "descartada"` y su motivo.
6. En el `INFORME.md`, una sección «Biblioteca» con lo mismo en una tabla corta.
