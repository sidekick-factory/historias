// Plató «cadena»: la boca del puerto de Constantinopla (Cuerno de Oro). Planos 4, 5 (día), 12 (noche), 24, 25 (amanecer).
// El agua está a y = 0 (`mar`, su plano a y = 0,03): las galeras con calado 0,35 flotan y su cubierta queda a y ≈ 1,02.
// La cadena (id `cadena`) cruza de x = −17 a 17 en z = −2, entre `torre_izq` y `torre_der` sobre sus islotes.
// Junto a la torre izquierda, el muelle (arriba a y = 0,9) con la antorcha de pie del guardia.
// Detrás de la cadena, el puerto: la ciudad amurallada a la izquierda (x < −24) y la colina de Gálata a la derecha (x > 26).
// `galera_d1`…`galera_d6` (dentro del puerto) están OCULTAS en reposo: las enseña el plano 25.
import '../piezas/galera.js';
import '../piezas/cadena.js';
import '../piezas/cadena-islote.js';
import '../piezas/cadena-muelle.js';
import '../piezas/cadena-orilla.js';
import '../piezas/cadena-iglesia.js';

const PRUEBA_DENTRO = false;   // solo para el banco: true enseña las galeras de dentro (dejar en false)

const MUELLE = 0.9;            // altura del piso del muelle

const DENTRO = [
  ['galera_d1', [3, 0, -9], -8, '#c0392b'],
  ['galera_d2', [-7, 0, -12.5], 12, '#1f8a4c'],
  ['galera_d3', [11.5, 0, -14.5], -18, '#c0392b'],
  ['galera_d4', [-1.5, 0, -18.5], 6, '#c0392b'],
  ['galera_d5', [-11, 0, -23], 16, '#1f8a4c'],
  ['galera_d6', [8, 0, -24], -10, '#c0392b'],
];

export default {
  luz: 'dia',
  cielo: { nubes: 8 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 90, base: -6, color: '#8a9fd0', semilla: 3, bruma: 0.6 },
    { tipo: 'colinas', distancia: 330, alto: 46, base: -3, color: '#6f9f58', semilla: 7, bruma: 0.45 },
    { tipo: 'pueblo', distancia: 250, alto: 22, base: -1, semilla: 5, bruma: 0.35, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    guardia: [-13.2, MUELLE, -0.45],
    proa: [0, 1.02, 4.7],
    sultan_cubierta: [4.4, 1.02, -8.25],
    choque: [0, 0.4, -1.6],
    antorcha: [-14.6, MUELLE, -0.45],
    puerto: [0, 0, -16],
  },
  piezas: [
    // el agua
    ['mar', { en: [0, 0, -60], ancho: 640, fondo: 560, color: '#1f8fd8', velocidad: 0.35 }],

    // la cadena y sus dos torres sobre islotes
    ['cadena', { en: [0, 0, -2], largo: 34, id: 'cadena' }],
    ['cadena_islote', { en: [-19.5, 0, -2], radio: 4, lado: 1, semilla: 3 }],
    ['cadena_islote', { en: [19.5, 0, -2], radio: 4, lado: -1, semilla: 7 }],
    ['torre', { en: [-19.5, 0.7, -2], radio: 2.6, alto: 13, tejado: '#c23b2e', ventanas: 3, bandera: '#7b2d8e', id: 'torre_izq' }],
    ['torre', { en: [19.5, 0.7, -2], radio: 2.6, alto: 13, tejado: '#c23b2e', ventanas: 3, bandera: '#7b2d8e', id: 'torre_der' }],
    ['estandarte', { en: [-19.5, 10.2, 0.62], ancho: 1.3, alto: 3, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['estandarte', { en: [19.5, 10.2, 0.62], ancho: 1.3, alto: 3, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['antorcha', { en: [-19.5, 3.6, 0.62], fuerza: 1.8, alcance: 7 }],
    ['antorcha', { en: [19.5, 3.6, 0.62], fuerza: 1.8, alcance: 7 }],
    ['roca', { en: [-23.2, -0.2, 1.5], tam: 1.6, semilla: 4, color: '#8f8794', musgo: true }],
    ['roca', { en: [23.4, -0.2, 0.8], tam: 1.8, semilla: 9, color: '#8f8794', musgo: true }],
    ['juncos', { en: [22.2, 0.74, -0.2], alto: 1.1, color: '#5aa046', semilla: 2 }],

    // el muelle del guardia, junto a la torre izquierda
    ['cadena_muelle', { en: [-14.2, 0, 1.8], ancho: 5, fondo: 5.2, alto: MUELLE }],
    ['antorcha', { en: [-14.6, MUELLE, -0.45], pie: true, fuerza: 2.4, alcance: 8 }],
    ['barril', { en: [-16.0, MUELLE, 1.1] }],
    ['barril', { en: [-15.9, MUELLE, 2.0], alto: 0.85, gira: 30 }],
    ['caja', { en: [-16.1, MUELLE, 4.0], tam: 0.7, gira: 20 }],
    ['caja', { en: [-16.1, MUELLE + 0.7, 4.0], tam: 0.5, gira: 45 }],
    ['estandarte', { en: [-15.7, MUELLE, 3.5], mastil: true, color: '#b3202c', color2: '#f2c230', emblema: 'corona' }],
    ['saco', { en: [-16.1, MUELLE, 3.0], gira: 20 }],

    // primer término sobre el agua
    ['barril', { en: [7.5, -0.45, 3.2], gira: [90, 30, 0], alto: 0.9 }],
    ['tronco', { en: [-4.5, -0.15, 5.5], gira: 25, largo: 2.8 }],

    // ── la orilla izquierda: Constantinopla, con su muralla de mar
    ['cadena_orilla', { en: [-66, 0, -70], ancho: 84, fondo: 240, alto: 0.9, suelo: 'adoquin' }],
    ['muralla', { en: [-25.4, 0.9, 12], gira: 90, largo: 26, alto: 5.5, grosor: 1.6 }],
    ['torre', { en: [-25.4, 0.9, -2.5], radio: 2.4, alto: 10, cuadrada: true, conTejado: false, ventanas: 2 }],
    ['muralla', { en: [-25.4, 0.9, -17], gira: 90, largo: 26, alto: 5.5, grosor: 1.6 }],
    ['torre', { en: [-25.4, 0.9, -31.5], radio: 2.4, alto: 10, cuadrada: true, conTejado: false, ventanas: 2 }],
    ['muralla', { en: [-25.4, 0.9, -46], gira: 90, largo: 26, alto: 5.5, grosor: 1.6 }],
    ['torre', { en: [-25.4, 0.9, -60.5], radio: 2.4, alto: 10, cuadrada: true, conTejado: false, ventanas: 2 }],
    ['cadena_iglesia', { en: [-52, 0.9, -72], ancho: 16, gira: 50 }],
    ['cadena_iglesia', { en: [-38, 0.9, -30], ancho: 8, gira: 70, color: '#f0c49a' }],
    ['casa', { dispersa: { n: 16, zona: [-70, -110, -30, -6], semilla: 4, separa: 8, y: 0.9, escala: [1.3, 1.7], libre: [[-52, -72, 13], [-38, -30, 7]] }, pisos: 2, gira: 70, color: '#f4e2c2', tejado: '#c8573a' }],
    ['casa', { dispersa: { n: 6, zona: [-48, -60, -30, -40], semilla: 9, separa: 8, y: 0.9, escala: [1.3, 1.5] }, pisos: 2, gira: 80, color: '#f2d6b0', tejado: '#b5473a', luces: true }],
    ['arbol', { dispersa: { n: 7, zona: [-60, -100, -32, -10], semilla: 12, separa: 9, y: 0.9, escala: [1.2, 1.6], libre: [[-52, -72, 13]] }, tipo: 'pino', color: '#2f7a3a' }],
    // barcos bizantinos amarrados junto a la muralla, dentro del puerto
    ['barco', { en: [-21.5, 0, -14], gira: 90, color: '#8a5a33', vela: '#f6eedb', color2: '#7b2d8e' }],
    ['barco', { en: [-21.5, 0, -27], gira: 96, color: '#9a6535', vela: '#f6eedb', color2: '#2456c8' }],

    // ── la orilla derecha: la colina de Gálata
    ['cadena_orilla', { en: [70, 0, -70], ancho: 88, fondo: 240, alto: 0.9, suelo: 'hierba', color: '#bfae8c', colorSuelo: '#62b046' }],
    ['colina', { en: [74, 0.9, -78], radio: 46, alto: 24, fondo: 1.4, color: '#5fa843' }],
    ['colina', { en: [44, 0.9, -28], radio: 16, alto: 6, color: '#69b24a' }],
    ['torre', { en: [74, 23.4, -78], radio: 3.2, alto: 16, tejado: '#5a6fb0', ventanas: 3, id: 'galata' }],
    ['arbol', { dispersa: { n: 10, zona: [29, -70, 42, 18], semilla: 6, separa: 6, y: 0.9, escala: [1.1, 1.6] }, tipo: 'pino', color: '#2f7a3a' }],
    ['casa', { dispersa: { n: 6, zona: [30, -48, 40, -14], semilla: 17, separa: 8, y: 0.9, escala: [1.1, 1.3] }, gira: -80, color: '#f6ead0', tejado: '#bf4a38' }],
    ['roca', { en: [26.5, -0.2, 6], tam: 2.2, semilla: 11, color: '#8f8794' }],
  ],
  montar(plato) {
    // las galeras otomanas, dentro del puerto: ocultas en reposo (el motor apunta el reposo de cada id con su `visible`
    // de este momento, así que se ocultan aquí además de marcar su reposo)
    for (const [id, en, gira, color2] of DENTRO) {
      const g = plato.pon(['galera', { en, gira, calado: 0.35, color2, id }]);
      g.visible = PRUEBA_DENTRO;
      plato.reposo(g, { visible: PRUEBA_DENTRO });
    }
    // la galera que ataca, por fuera, con la proa hacia la cadena (visible en reposo)
    plato.pon(['galera', { en: [0, 0, 7], gira: 90, calado: 0.35, rema: true, id: 'galera_ataque' }]);
  },
  banco: {
    centro: [0, 1, -2],
    amplitud: 18,
    figurantes: PRUEBA_DENTRO ? [[-13.2, MUELLE, -0.45], [4.4, 1.02, -8.25]] : [[-13.2, MUELLE, -0.45], [0, 1.02, 4.7]],
    camaras: [
      // plano 4 (arranque del barrido): baja, junto al agua; el guardia en su muelle, la torre izquierda y la cadena
      { pos: [-9.8, 1.6, 4.4], mira: [-13.4, 1.7, -0.8], focal: 30 },
      // plano 12 / 4 (final del barrido): general a lo largo de la cadena hacia la torre derecha
      { pos: [-15.5, 2.4, 6.5], mira: [3, 0.8, -3], focal: 22 },
      // plano 5: tres cuartos al punto del choque, la galera con la proa en la cadena
      { pos: [5.5, 2.8, 7.5], mira: [-0.3, 1.1, 1.2], focal: 24 },
      // plano 24: medio del guardia junto a la cadena
      { pos: [-15.5, 2.8, 3.2], mira: [-11.5, 1.0, -1.8], focal: 30 },
      // plano 25: arriba y atrás, el puerto detrás de la cadena
      { pos: [0, 16, 22], mira: [-3, 0, -16], focal: 20 },
      // plano 25 (p201): medio del figurante 2 (el sultán en galera_d1 con PRUEBA_DENTRO)
      { a: 'figurante2', plano: 'medio', lado: PRUEBA_DENTRO ? 10 : 60, focal: 45 },
    ],
  },
};
