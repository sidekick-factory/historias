// Plató «tiro»: la ciudad-isla vista desde el mar. Murallas de arenisca de 10 m que salen del agua (sin playa), torres
// con banderas púrpura, casas de azotea y un templo asomando detrás; el puerto con tres galeras tirias a la derecha.
// La cámara mira desde el mar (+Z) hacia la ciudad (−Z). El lienzo de muralla va en z = −12 (cara del mar en z = −10,8);
// el adarve, donde se está de pie, en y = 10,35 (las almenas llegan a 11,15: se ve a la gente de cintura para arriba).
//
// Lo que se mueve (ids): `muralla` (la central), `brecha` (tramo a la izquierda que se derrumba: partes.muro con el pivote
// en la base, partes.grieta y partes.escombros ocultas en reposo), `nave1..3` (galeras tirias del puerto), `flota1..3`
// (galeras aliadas de vela naranja, OCULTAS en reposo), `flechas` (haz de flechas, OCULTO en reposo) y `bandera1..4`.
import '../piezas/tiro-casa.js';
import '../piezas/tiro-galera.js';
import '../piezas/tiro-isla.js';
import '../piezas/tiro-tramo.js';
import '../piezas/tiro-frente.js';

const PIEDRA = '#e3c48d', PURPURA = '#8e3fb0', VIOLETA = '#6a3fc0', NARANJA = '#e0703a', ORO = '#f2c230';
const ZW = -12, G = 2.4, H = 10;            // eje de la muralla, grosor y alto
const ZF = ZW + G / 2;                        // cara del mar (−10,8)
const ADARVE = H + 0.35;                      // 10,35

const lienzo = (x, largo, extra = {}) => ['muralla', { en: [x, 0, ZW], largo, alto: H, grosor: G, color: PIEDRA, escudo: null, ...extra }];
const frente = (x, largo, libre = [], semilla = 1) => ['tiro_frente', { en: [x, 0, ZW], largo, alto: H, grosor: G, color: PIEDRA, libre, semilla }];
const torre = (x, extra = {}) => ['torre', { en: [x, 0, ZW], radio: 2.6, alto: 13.5, color: PIEDRA, conTejado: false, bandera: PURPURA, ventanas: 3, ...extra }];

export default {
  luz: { base: 'dia', sol: { az: 58, el: 36 } },
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 26, base: -2, color: '#7fa6c9', bruma: 0.75, semilla: 4 },
  ],

  marcas: {
    almena: [0, ADARVE, -11.5],               // tirio2 de pie en el adarve de la muralla central, tras el hueco de una almena
    proa1: [31.1, 1.07, -5.5],                  // proa de nave1 (cubierta en y = 1,07), para tirio1
    proa_flota: [-17.8, 1.33, 2],             // proa de flota1 (cubierta en y = 1,33), para el rey
    brecha: [-15, 4, -10.4],                  // la cara del tramo que cae, a media altura (polvo, explosión, cámara)
    puerto: [34, 0, -2],                      // el agua del puerto, entre las galeras
    agua_frente: [0, 0, 14],                  // en el agua delante del muro (cámara baja)
    adarve_der: [13.5, ADARVE, -11.5],      // de pie en el adarve de la muralla de la derecha (la de los arqueros)
    centro: [0, 6, ZW],
  },

  piezas: [
    // el mar: llega a la base de las murallas
    ['mar', { en: [0, 0, -120], ancho: 900, fondo: 700, color: '#2b86d6', velocidad: 0.5 }],

    // la isla detrás de las murallas: terrazas de piedra (la ciudad sube hacia la acrópolis)
    ['tiro_isla', { bloques: [
      [-38, -52, 24, -13.4, 5], [-48, -52, -38, -24, 5],   // la ciudad baja
      [24, -40, 44, -20, 1.2], [24, -60, 44, -40, 5],      // el barrio del puerto y detrás
      [-22, -60, 10, -31, 12],                             // la acrópolis del templo
    ] }],

    // murallas y torres (de izquierda a derecha)
    ['muralla', { en: [-43.5, 0, -18], gira: -53, largo: 15.4, alto: H, grosor: G, color: PIEDRA, escudo: null }],
    ['tiro_frente', { en: [-43.5, 0, -18], gira: -53, largo: 15.4, alto: H, grosor: G, color: PIEDRA, semilla: 4 }],
    torre(-36, { cuadrada: true, radio: 3, alto: 15 }),
    lienzo(-28.8, 8.8),
    frente(-28.8, 8.8, [[-1, 1]], 2),
    torre(-22),
    ['tiro_tramo', { en: [-15, 0, ZW], largo: 9, alto: H, grosor: G, color: PIEDRA, id: 'brecha' }],
    torre(-8),
    lienzo(0, 11, { id: 'muralla' }),
    frente(0, 11, [[-4.4, -2.4], [2.4, 4.4]], 1),
    torre(8),
    lienzo(14.9, 8.8),
    frente(14.9, 8.8, [[-1, 1]], 3),
    torre(22, { cuadrada: true, radio: 2.8, alto: 15 }),
    // el puerto: muelle de atraque al fondo, espigón a la derecha y su faro
    ['tiro_muelle', { en: [34, 0, -12], largo: 18, fondo: 8, alto: 1.2, color: '#d6b47c' }],
    ['muralla', { en: [46, 0, -4], gira: -90, largo: 16, alto: 6, grosor: G, color: PIEDRA, escudo: null }],
    ['tiro_frente', { en: [46, 0, -4], gira: -90, largo: 16, alto: 6, grosor: G, color: PIEDRA, semilla: 5 }],
    ['torre', { en: [46, 0, 6], radio: 2.2, alto: 11, color: PIEDRA, conTejado: false, bandera: PURPURA }],
    ['brasero', { en: [46, 11.72, 6], fuerza: 2.4, alcance: 10 }],

    // banderas púrpura colgadas de la cara del mar (el montador puede tirarlas en el 22)
    ['estandarte', { en: [-3.4, 9.3, ZF + 0.02], ancho: 1.8, alto: 3.8, color: PURPURA, color2: ORO, emblema: 'sol', id: 'bandera1' }],
    ['estandarte', { en: [3.4, 9.3, ZF + 0.02], ancho: 1.8, alto: 3.8, color: PURPURA, color2: ORO, emblema: 'sol', id: 'bandera2' }],
    ['estandarte', { en: [14.9, 9.3, ZF + 0.02], ancho: 1.8, alto: 3.8, color: PURPURA, color2: ORO, emblema: 'estrella', id: 'bandera3' }],
    ['estandarte', { en: [-28.8, 9.3, ZF + 0.02], ancho: 1.8, alto: 3.8, color: PURPURA, color2: ORO, emblema: 'estrella', id: 'bandera4' }],
    // antorchas en la cara del mar, bajo las almenas
    ['antorcha', { en: [-1.375, 7.6, ZF + 0.01], fuerza: 2.4 }],
    ['antorcha', { en: [1.375, 7.6, ZF + 0.01], fuerza: 2.4 }],
    ['antorcha', { en: [11.97, 7.6, ZF + 0.01] }],
    ['antorcha', { en: [17.83, 7.6, ZF + 0.01] }],
    ['antorcha', { en: [-25.87, 7.6, ZF + 0.01] }],
    ['antorcha', { en: [-31.73, 7.6, ZF + 0.01] }],
    // estandarte de asta en el adarve, detrás de la almena de tirio2
    ['estandarte', { en: [-1.7, ADARVE, -12.7], mastil: true, ancho: 1.2, alto: 2, color: PURPURA, color2: ORO, emblema: 'estrella' }],

    // la ciudad: casas de azotea, palmeras, el templo con sus dos columnas sagradas
    ['tiro_barrio', { en: [0, 5, 0], zona: [-37, -31, 23, -14], filas: 3, pisos: [2, 4], semilla: 3 }],
    ['tiro_barrio', { en: [0, 5, 0], zona: [-47, -50, -23, -33], filas: 2, pisos: [3, 4], semilla: 7 }],
    ['tiro_barrio', { en: [0, 5, 0], zona: [11, -50, 23, -33], filas: 2, pisos: [3, 4], semilla: 9 }],
    ['tiro_barrio', { en: [0, 1.2, 0], zona: [25, -39, 43, -21], filas: 2, pisos: [1, 3], semilla: 5 }],
    ['tiro_barrio', { en: [0, 12, 0], zona: [-21, -59, 9, -51.2], filas: 1, pisos: [2, 3], semilla: 11 }],
    ['templo', { en: [-6, 12, -42], escala: 1.3, color: '#f6efe2', tejado: '#c8573a' }],
    ['obelisco', { en: [-11.5, 12, -32.2], alto: 6.5, color: ORO }],
    ['obelisco', { en: [-0.5, 12, -32.2], alto: 6.5, color: '#3fbf8f' }],
    ['arbol', { tipo: 'palmera', alto: 8, en: [-29.5, 5, -14.6], semilla: 2 }],
    ['arbol', { tipo: 'palmera', alto: 7.5, en: [-14, 5, -14.6], semilla: 5 }],
    ['arbol', { tipo: 'palmera', alto: 8.5, en: [15.5, 5, -14.6], semilla: 3 }],
    ['arbol', { tipo: 'palmera', alto: 7, en: [30, 1.2, -19.4], semilla: 8 }],
    ['arbol', { tipo: 'palmera', alto: 7, en: [-40, 5, -26], semilla: 6 }],

    // carga en el muelle
    ['fardo', { en: [27.5, 1.2, -14], n: 4, semilla: 2 }],
    ['jarra', { tipo: 'anfora', en: [29.4, 1.2, -13.6], color: '#c9683f' }],
    ['jarra', { tipo: 'anfora', en: [30.1, 1.2, -14.2], color: '#b5562f' }],
    ['barril', { en: [38.5, 1.2, -14] }],
    ['caja', { en: [40, 1.2, -14.4], tam: 0.9 }],

    // las galeras tirias en el puerto (vela púrpura)
    ['tiro_galera', { en: [28, 0, -5.5], largo: 9, vela: PURPURA, color2: ORO, id: 'nave1' }],
    ['tiro_galera', { en: [37.5, 0, -1], largo: 9, vela: PURPURA, color2: '#f6eedb', id: 'nave2' }],
    ['tiro_galera', { en: [31.5, 0, 6.5], largo: 9, vela: VIOLETA, color2: ORO, id: 'nave3' }],

    // la flota aliada del rey (vela naranja, más grandes): ocultas en reposo (ver montar)
    ['tiro_galera', { en: [-22, 0, 2], largo: 12, escala: 1.25, vela: NARANJA, color2: ORO, color: '#8a5a33', id: 'flota1' }],
    ['tiro_galera', { en: [-46, 0, 3], largo: 12, escala: 1.25, vela: NARANJA, color2: ORO, color: '#8a5a33', id: 'flota2' }],
    ['tiro_galera', { en: [-34, 0, 17], largo: 12, escala: 1.25, vela: NARANJA, color2: ORO, color: '#8a5a33', id: 'flota3' }],

    // el haz de flechas de los arqueros: oculto en reposo (ver montar)
    ['tiro_flechas', { en: [12, 12.5, -8], n: 18, id: 'flechas' }],

    // el agua: espuma al pie de los muros, rocas que asoman, una barca y gaviotas
    ['tiro_espuma', { en: [-6, 0, ZF + 0.42], largo: 64, n: 56, semilla: 3 }],
    ['tiro_espuma', { en: [44.75, 0, -4], gira: -90, largo: 16, n: 14, semilla: 8 }],
    ['tiro_espuma', { en: [-43.5, 0, -18], gira: -53, largo: 15, n: 12, semilla: 6 }],
    ['roca', { dispersa: { n: 16, zona: [-40, -10.0, 23, -8.2], semilla: 4, escala: [1.1, 2.2], separa: 2.4, y: -0.45, gira: true } }],
    ['roca', { en: [-9, -0.7, 14], tam: 3, semilla: 3 }],
    ['roca', { en: [-4.5, -0.5, 13], tam: 1.5, semilla: 11 }],
    ['roca', { en: [-6.8, -0.4, 15.6], tam: 1.4, semilla: 7 }],
    ['roca', { en: [13, -0.6, 12], tam: 2.6, semilla: 9, musgo: true }],
    ['roca', { en: [15, -0.4, 10.5], tam: 1.3, semilla: 2 }],
    ['tiro_gaviotas', { en: [4, 17, -6], n: 6, radio: 16, alto: 3, tam: 1.3 }],
  ],

  multitudes: {
    defensores: { tipo: 'fila', en: [-5.4, ADARVE, -12.1], hasta: [5.4, ADARVE, -12.1], n: 8, accion: 'quieto', mira: 'mezcla', semilla: 4, variantes: 6,
      base: { cuerpo: 'tubo', ropa: { color: PURPURA, color2: ORO, patron: 'franjas' }, sombrero: 'gorro', colorSombrero: ORO, colorSombrero2: '#f6eedb', barba: 'corta',
        variantes: { sombreros: ['gorro', 'turbante'], colores: [PURPURA, VIOLETA, '#a052c8'] } },
      estado: { expresion: 'risa' } },
    arqueros: { tipo: 'fila', en: [11, ADARVE, -12.1], hasta: [18.8, ADARVE, -12.1], n: 6, accion: 'quieto', mira: 'izq', semilla: 9, variantes: 4,
      base: { cuerpo: 'tubo', ropa: { color: VIOLETA, patron: 'peto' }, sombrero: 'casco', barba: 'corta',
        variantes: { sombreros: ['casco', 'yelmo'], colores: [VIOLETA, PURPURA, '#5b3aa8'] } },
      estado: { pose: 'senalar', expresion: 'enfado' } },
    vigias: { tipo: 'fila', en: [-32, ADARVE, -12.1], hasta: [-25.6, ADARVE, -12.1], n: 4, accion: 'quieto', mira: 'der', semilla: 12, variantes: 3,
      base: { cuerpo: 'tubo', ropa: { color: PURPURA }, sombrero: 'turbante', colorSombrero: '#f6eedb', colorSombrero2: ORO, variantes: { colores: [PURPURA, VIOLETA] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' } },
  },

  montar(plato) {
    for (const id of ['flota1', 'flota2', 'flota3', 'flechas']) {
      const p = plato.piezas[id];
      if (!p) continue;
      p.visible = false;
      plato.reposo(p, { visible: false });
    }
  },

  banco: {
    centro: [0, 6, ZW],
    figurantes: [[0, ADARVE, -11.5], [31.1, 1.07, -5.5]],     // en `almena` y en `proa1`
    camaras: [
      { a: 'muralla', alto: 44, apunta: 0.35, lado: -14, altura: 3, focal: 28 },               // 3: general bajo desde el agua
      { a: 'muralla', alto: 18, apunta: 0.6, lado: 10, altura: -10, focal: 28 },               // 4: contrapicado del muro
      { a: 'nave1', alto: 14, apunta: 0.35, lado: -30, altura: 5, focal: 35 },                 // 4: lateral a los barcos
      { a: 'figurante1', plano: 'medio', lado: 20, altura: -12, focal: 40 },                   // 9: tirio2 en la almena
      { a: [14.9, 11, -12], alto: 10, apunta: 0.5, lado: -30, altura: -14, focal: 35 },        // 10: arqueros en el adarve
      { a: 'brecha', alto: 22, apunta: 0.45, lado: -12, altura: 4, focal: 30 },                // 22: conjunto a la brecha
    ],
  },
};
