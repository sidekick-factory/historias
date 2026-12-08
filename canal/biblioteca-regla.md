

## Biblioteca de piezas (Kresko): buscar antes de crear

**OBLIGATORIO (7-dic): la lista de platós la arma un programa, no tú.**
- Al terminar la puerta 4 (planos.md), y siempre antes de lanzar constructores, ejecuta
  `python3 ../canal/preparar_platos.py videos/<este video>` (si el video es retomado ya está hecho: lee
  `V/biblioteca-preasignada.md`).
- Sigue ese archivo al pie de la letra: **TERMINAR** = trabajar sobre el archivo que ya existe, sin reescribirlo;
  **COPIAR** = copiar la pieza indicada y adaptarla; **NUEVO** = crearlo. Pásale a cada constructor su línea.
- Reutilizar no es reescribir: para TERMINAR o COPIAR, lee del manual del motor (`motor/API.md`) solo las secciones de
  lo que vas a cambiar, no el archivo entero.
- La calidad manda: si al ver la foto la pieza no sirve, se usa el respaldo o se termina el borrador; nunca se entrega
  un plató peor para ahorrar.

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
