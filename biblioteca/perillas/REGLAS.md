# Reglas aprendidas de los platós

Memoria de los fallos que ya se cometieron una vez. El constructor de decorados lee este archivo cada vez.
Cada vez que aparezca un defecto nuevo, se escribe aquí como regla. No se borra nada: solo se añade o se afina.

## Forma de las cosas (10-dic-2026, del video de Poyais)

- **Un barco tiene que parecer un barco.** Salió un barco que era una caja con un palo. Si el kit tiene una pieza de
  barco o de vela, úsala; si la haces a mano, el casco lleva proa (se estrecha hacia delante), costados curvados y
  cubierta a una altura en la que un figurante quepa de pie. Mírala de perfil en la foto antes de darla por buena.
- **El agua abierta no es un plano azul.** Un mar o un pantano hechos con una superficie plana y unas islitas encima
  se ven como un error, no como un sitio. Usa la textura de agua del kit (se mueve), rompe la superficie con orilla,
  juncos, troncos, bancos de barro o niebla baja, y que la línea del horizonte tenga algo (costa, barcos, árboles).
- **Un pantano se reconoce por lo que sale del agua**, no por el agua: árboles medio hundidos, raíces, vegetación
  pegada, pasarelas de tablas. Si solo hay agua y manchas de tierra, no es un pantano.
- **Escala contra los figurantes.** El banco pone dos figurantes justo para esto: si una puerta, una barca o una mesa
  no están a su medida, el sitio se ve de juguete.

## Del manual del motor (capítulo «Trampas»), lo que más se olvida

- Lo pegado al suelo (alfombras, caminos, charcos) va 1-2 cm por encima; lo colgado de una pared, 1 cm por delante.
  Si se deja a ras, las dos superficies pelean y la imagen vibra.
- Solo 10 luces puntuales por plató; en lo pequeño, `luz: false`.
- `dia` apaga las lámparas: una antorcha de día casi no se ve. De noche y en interiores cuentan enteras.
- El cilindro abierto y la media esfera no tienen cara interior: por dentro se ven huecos.
- Un nombre de pieza repetido en dos `registrar` tumba el kit entero.
- Nada de `Math.random()`, `Date` ni estado acumulado en `alFotograma` y `anima`: los fotogramas se dibujan salteados
  y repartidos entre máquinas, y lo que dependa del azar sale distinto en cada uno (eso es parpadeo).

## Cómo entra un plató al catálogo

- Entra solo si su foto convence. Un plató malo no es el error de un video: es un error que se repite en todos los
  videos que lo reutilicen después.
- Un plató se puede mejorar como mucho **3 veces** en toda su vida. Después queda congelado: si se retoca sin fin,
  deja de ser el sitio que decía ser.
- La versión vieja nunca se borra. Si la mejora sale peor que lo que había, se queda lo que había.
