

## El cierre manda (Kresko, 4-dic-2026): guion maestro en español, versión en inglés derivada

Lo que más se había perdido hasta ahora es el final: el espectador llega a la última frase y no entiende **qué acaba de
pasar** ni **por qué era gracioso o importante**. Esta regla manda sobre cualquier otra que hable de cuántas palabras o
segundos tiene el vídeo.

### 1. El mensaje del cierre (una frase)
Antes de escribir el guion, escribe en `V/mensaje-cierre.txt` **una sola frase** con lo que el espectador debe llevarse al
terminar (en el idioma del encargo). Ejemplo bueno: «Los 75 centavos eran dinero de verdad: el FBI se burló y el
astrónomo tenía razón.» Ejemplo malo: «Fue una historia curiosa.»
Si no cabe en una frase, la historia tiene dos ideas: quédate con una.

### 2. Frases numeradas, cada una con su escena
En `V/guion.md` cada frase de `guion.txt` va numerada (F1, F2…) con **la escena, el lugar y quién habla**. Un personaje o
un lugar que aparece en el cierre tiene que haber aparecido (con su nombre claro) antes. El cierre no puede usar «ese
departamento», «aquel tipo» ni «el plan» si el espectador no los conoció con ese nombre.

### 3. Las últimas tres frases
- **F(n-2): el cambio.** Lo que ocurre al final (la prueba, el giro, la consecuencia).
- **F(n-1): quién queda mal o quién tenía razón.** Se nombra a la persona o al grupo (el FBI, el jefe, la banda).
- **F(n): el remate.** Devuelve la idea del gancho con otra luz (irónica). **Termina en la idea, no en un detalle suelto.**
  Si la última frase es un dato («…a un departamento que no existía»), falta la frase que dice qué significa.

### 4. Reparto y lugares fijos
Escribe en `V/guion.md`, antes del guion, la lista de **personajes y lugares** (nombre corto + una línea de cómo se ve).
Ese reparto no cambia entre escenas ni entre idiomas: el mismo astrónomo, la misma oficina.

### 5. Duración: manda la claridad, no el reloj
El tope blando es de **65 s** (`duracion_max` ya viene así en el encargo). El objetivo sigue siendo 58–62 s, pero **si el cierre
necesita 3–6 s más para entenderse bien, se los das**. Un cierre claro de 64 s vale más que uno confuso de 58 s. Sin
embargo: no alargues la parte del medio; solo el cierre. Máximo unas 235 palabras en total.

### 6. Revisión del cierre (con topes, para que nunca haya bucles)
Cuando `guion.txt` esté escrito (Puerta 2), ejecuta **una vez**:

    python3 ../canal/revisar_cierre.py videos/<nombre>

- Si dice `claro`, sigue.
- Si dice `dudoso`, **reescribe solo las últimas 3–4 frases** siguiendo su sugerencia y ejecuta la orden **una vez más**.
- El programa lleva la cuenta: **máximo 1 revisión + 1 reescritura**. Después de eso responde `SIGUE` y tú **continúas con
  lo que haya**: el vídeo se marca «cierre dudoso» para que lo mire Stephano. **Nunca** repitas la revisión por tu cuenta.
- Si el programa dice `sin_revisar` (el servicio falló o tardó), sigue igual. La revisión **nunca frena** el vídeo.
