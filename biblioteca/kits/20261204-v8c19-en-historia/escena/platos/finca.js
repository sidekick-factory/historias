// Plató «finca»: el estanque helado de la familia Tudor (Boston, 1806) y, al otro lado, el aserradero. Invierno, luz de día fría.
// Planos 3 (gran general en picado), 4 (medio a ras con las pilas), 22 (americano con el montón de aserrín).
//
// Mapa (x a la derecha, z hacia la cámara): estanque ovalado en [5.8,-3.2] (10,4 x 6,8 m; el hielo está a y = 0,07);
// montón de aserrín en [-2,-3.2] contra el aserradero [-3,-6.6]; casa de campo al fondo derecha, granero al fondo izquierda.
// Todo vuelve solo a su reposo en cada fotograma. Para mover a mano (alFotograma): piezas.pilas, piezas.montana_aserrin
// (escala y para que crezca o mengüe), piezas.sierra.userData.partes.disco (gira solo con anima).
import { Pieza } from '../motor/src/motor.js';
import '../piezas/hielo.js';
import '../piezas/finca-pino.js';
import '../piezas/finca-estanque.js';
import '../piezas/finca-pilas.js';
import '../piezas/finca-troncos.js';
import '../piezas/finca-sierra.js';
import '../piezas/finca-cobertizo.js';
import '../piezas/finca-trineo.js';
import '../piezas/finca-muneco.js';

const marcas = {
  estanque: [5.8, 0.07, -3.2],          // centro del hielo
  tudor_hielo: [2.2, 0.07, -1.8],       // Tudor de pie en el hielo, a 1,5 m de las pilas
  pilas: [3.6, 0.1, -2.2],                  // las dos pilas de bloques (id pilas), sobre el hielo
  cartel_bienvenida: [0.2, 0, 6.6],        // el cartel «BOSTON 1806» (id cartel_boston)
  aserradero: [-4.2, 0, -7.0],            // el cobertizo (fachada a +Z; ventana a la derecha, puerta a la izquierda)
  aserrin: [-2, 0, -3.4],               // el montón de aserrín (id montana_aserrin)
  tudor_aserrin: [0.5, 0, 0.5],         // Tudor abajo, recogiendo con el cubo
  aserrador: [-2.4, 0, -0.1],           // el aserrador, al pie del montón
  cartel_gratis: [-0.6, 1.0, -2.3],    // el cartel «GRATIS» clavado en el montón (id cartel_gratis)
  chimenea: [7.9, 4.6, -14.3],          // boca de la chimenea de la casa, para el humo del plano 3 (aprox.)
  casa: [9.5, 0, -13.5],
  tronco_aserrin: [-4.0, 0.2, -0.9],    // el tronco al que va el aserrín (plano 22)
};

// huellas en la nieve (del estanque al cartel) y rodadas del trineo: pegadas al suelo (1 cm)
const huellas = () => {
  const p = new Pieza('finca_huellas', { tinta: 'suelo' });
  for (let i = 0; i < 16; i++) {
    const t = i / 15, x = 3.6 - t * 3.8 + Math.sin(i * 0.9) * 0.15, z = 0.8 + t * 5.4, lado = i % 2 ? 0.16 : -0.16;
    p.esfera({ radio: 0.13, achata: 0.12, en: [x + lado, 0.012, z], lados: 8, color: '#b9c9ea', tinta: false, sombra: false });
  }
  for (const dz of [-0.3, 0.3]) p.tubo({ puntos: [[7.2 + dz, 0.02, 2.2], [6.0 + dz, 0.02, 4.6], [5.4 + dz * 1.4, 0.02, 7.6], [5.0 + dz * 1.6, 0.02, 11.5]], radio: 0.03, lados: 4, color: '#aebfe6', tinta: false, sombra: false });
  return p.fin();
};

export default {
  luz: { base: 'dia', sol: { az: 52, el: 24, color: [1.0, 0.9, 0.78], fuerza: 1.1 }, ambiente: { cielo: [0.5, 0.6, 0.92], suelo: [0.55, 0.6, 0.85] },
    cielo: { arriba: '#3b82e6', medio: '#86bdf4', horizonte: '#e3f0ff' }, niebla: { color: '#dbe9fb', cerca: 45, lejos: 420 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'hierba', color: '#e6eefb' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 110, base: -8, color: '#7f9ce2', color2: '#f4f8ff', semilla: 4 },
    { tipo: 'colinas', distancia: 300, alto: 50, base: -3, color: '#e9f1ff', semilla: 2 },
    { tipo: 'bosque', distancia: 200, alto: 24, base: -2, color: '#215a58', semilla: 6 },
  ],
  marcas,
  piezas: [
    // --- el estanque, lo grande de primer plano ---
    ['finca_estanque', { id: 'estanque', en: [5.8, 0, -3.2], ancho: 10.4, fondo: 6.8 }],
    ['finca_pilas', { id: 'pilas', en: marcas.pilas }],
    ['hielo', { fila: { desde: [4.0, 0.075, -4.8], hasta: [8.6, 0.075, -4.8], n: 6 }, tam: 0.55 }],
    ['hielo', { en: [7.4, 0.075, -1.4], tam: 0.6, gira: [0, 14, 0] }],
    ['finca_trineo', { id: 'trineo', en: [7.8, 0, 1.6], gira: [0, 12, 0] }],
    ['roca', { en: [-0.9, 0, -6.6], tam: 0.9, color: '#8f9bc0', semilla: 3 }],
    ['roca', { en: [10.8, 0, -3.0], tam: 1.1, color: '#8f9bc0', semilla: 5 }],
    ['juncos', { en: [10.2, 0, -1.4], alto: 1.1, color: '#cdb374', semilla: 2 }],
    ['juncos', { en: [0.2, 0, -6.2], alto: 1.2, color: '#cdb374', semilla: 4 }],
    ['juncos', { en: [9.6, 0, -6.6], alto: 1.0, color: '#cdb374', semilla: 6 }],
    // --- el aserradero y su montón ---
    ['finca_cobertizo', { id: 'cobertizo', en: marcas.aserradero }],
    ['aserrin', { id: 'montana_aserrin', en: marcas.aserrin, radio: 2.6, alto: 1.9, semilla: 3 }],
    ['cartel', { id: 'cartel_gratis', en: marcas.cartel_gratis, texto: 'GRATIS', ancho: 1.5, altoCartel: 0.62, alto: 1.3, fondo: '#2b9a55', colorTexto: '#ffffff' }],
    ['tronco', { id: 'tronco', en: marcas.tronco_aserrin, largo: 2.2, radio: 0.3, gira: [0, 18, 0] }],
    ['tronco', { en: [0.7, 0, -4.8], gira: [0, -25, 0] }],
    ['finca_troncos', { en: [-7.7, 0, -5.4], n: 4, largo: 2.6 }],
    ['finca_troncos', { en: [-6.6, 0, -8.6], n: 3, largo: 2.4, semilla: 3 }],
    ['finca_sierra', { id: 'sierra', en: [-5.9, 0, -2.4], gira: [0, 12, 0] }],
    ['tocon', { en: [-5.3, 0, 0.0], hacha: true, alto: 0.55 }],
    ['barril', { en: [-8.2, 0, -1.2], alto: 0.9 }],
    ['caja', { en: [-7.0, 0, -1.4], tam: [1.0, 0.8, 0.9] }],
    ['caja', { en: [-7.0, 0.8, -1.4], tam: 0.6, gira: [0, 25, 0] }],
    ['cubo', { en: [-0.4, 0, 1.3], agua: null }],
    // --- la casa de la familia y el granero ---
    ['casa', { id: 'casa', en: marcas.casa, gira: [0, -10, 0], ancho: 6.4, fondo: 4.8, color: '#efdfbd', tejado: '#e6edf9', cubierta: 'tejas', semilla: 2 }],
    ['casa', { en: [-14, 0, -17], gira: [0, 12, 0], ancho: 5.5, fondo: 5.5, alto: 3.2, color: '#c9453a', madera: '#5b2f26', tejado: '#e6edf9', chimenea: false, semilla: 4 }],
    ['valla', { en: [3.6, 0, -9.4], largo: 4, tipo: 'madera' }],
    ['valla', { en: [7.6, 0, -9.4], largo: 4, tipo: 'madera' }],
    ['valla', { en: [13.0, 0, -9.4], largo: 4, tipo: 'madera' }],
    ['finca_troncos', { en: [13.4, 0, -11.2], n: 3, largo: 1.8, radio: 0.17, semilla: 5 }],
    ['camino', { en: [8.8, 0.012, -9.0], largo: 7, ancho: 1.8, gira: [0, -6, 0], textura: 'tierra', color: '#b4c4e6' }],
    ['camino', { en: [8.0, 0.012, 2.0], largo: 12, ancho: 1.6, gira: [0, -4, 0], textura: 'tierra', color: '#b4c4e6' }],
    ['valla', { en: [-5.0, 0, 7.4], largo: 4, tipo: 'estacas' }],
    ['valla', { en: [-9.0, 0, 7.4], largo: 4, tipo: 'estacas' }],
    ['roca', { en: [3.6, 0, 6.0], tam: 0.8, color: '#8f9bc0', semilla: 8 }],
    ['roca', { en: [11.8, 0, 4.8], tam: 1.0, color: '#8f9bc0', semilla: 9 }],
    ['finca_pino', { en: [-9.0, 0, 7.0], alto: 9, semilla: 4 }],
    ['finca_pino', { en: [14.0, 0, 6.0], alto: 8, semilla: 6 }],
    ['finca_pino', { en: [-5.0, 0, 9.0], alto: 3.2, semilla: 9 }],
    [huellas, { en: [0, 0, 0] }],
    ['finca_pino', { en: [5.5, 0, 9.6], alto: 3.6, semilla: 15 }],
    ['finca_pino', { en: [-1.6, 0, 10.2], alto: 3.0, semilla: 16 }],
    ['arbusto', { en: [2.6, 0, 9.0], alto: 0.7, color: '#3f7f5a', semilla: 7 }],
    ['hierba', { dispersa: { n: 10, zona: [-6, 7.5, 12, 11], semilla: 3, escala: [0.8, 1.2] }, color: '#b6a56a', alto: 0.4 }],
    ['finca_muneco', { en: [-3.4, 0, 5.2], gira: [0, 14, 0] }],
    ['tocon', { en: [6.0, 0, 4.0], alto: 0.4 }],
    ['tocon', { en: [-6.2, 0, 2.2], alto: 0.5 }],
    ['arbusto', { en: [-8.0, 0, 3.8], alto: 0.8, color: '#3f7f5a', semilla: 3 }],
    ['arbusto', { en: [11.0, 0, 0.8], alto: 0.9, color: '#3f7f5a', semilla: 5 }],
    ['finca_pino', { en: [8.4, 0, -7.9], alto: 3.4, semilla: 12 }],
    ['finca_pino', { en: [12.6, 0, -6.4], alto: 4.2, semilla: 13 }],
    ['finca_pino', { en: [4.2, 0, -8.6], alto: 3.6, semilla: 14 }],
    ['finca_pino', { en: [12.2, 0, 8.4], alto: 2.8, semilla: 10 }],
    // --- el cartel de bienvenida (primer término izquierda) ---
    ['cartel', { id: 'cartel_boston', en: marcas.cartel_bienvenida, texto: 'BOSTON 1806', ancho: 1.9, altoCartel: 0.7, alto: 2.1, fondo: '#2f4f9a', colorTexto: '#fff6dc', gira: [0, -6, 0] }],
    // --- pinos nevados: marco y fondo ---
    ['finca_pino', { en: [-10.5, 0, 3.5], alto: 8.5, semilla: 2 }],
    ['finca_pino', { en: [15.5, 0, 2.5], alto: 7.5, semilla: 5 }],
    ['finca_pino', { en: [-9.2, 0, -9.5], alto: 7, semilla: 7 }],
    ['finca_pino', { en: [-11.5, 0, -3.5], alto: 6, semilla: 8 }],
    ['finca_pino', { dispersa: { n: 22, zona: [-34, -36, 34, -19], semilla: 3, separa: 3, escala: [0.8, 1.5], libre: [[9.5, -22, 6]] }, alto: 6.5 }],
    ['finca_pino', { dispersa: { n: 10, zona: [13, -18, 32, 6], semilla: 8, separa: 3.5, escala: [0.7, 1.3], libre: [[8, -13, 6], [14, -11, 4]] }, alto: 5.5 }],
    ['finca_pino', { dispersa: { n: 10, zona: [-34, -20, -14, 6], semilla: 11, separa: 3.5, escala: [0.7, 1.4], libre: [[-14, -17, 5]] }, alto: 5.5 }],
    // --- nieve amontonada que rompe las rectas ---
    ['colina', { en: [-12, 0, -8], radio: 4, alto: 1.1, color: '#f4f8ff' }],
    ['colina', { en: [14, 0, -9], radio: 4.5, alto: 1.0, color: '#f1f6ff' }],
    ['colina', { en: [-1.5, 0, -12], radio: 3.5, alto: 0.8, color: '#f4f8ff' }],
    ['colina', { en: [-7.5, 0, 4.6], radio: 3, alto: 0.6, color: '#f4f8ff' }],
    ['hierba', { dispersa: { n: 14, zona: [-12, -2, 16, 6], semilla: 2, libre: [[0, 0, 2.5], [-2.4, -0.6, 2], [5, -3, 6]], escala: [0.8, 1.3] }, color: '#b6a56a', alto: 0.4 }],
  ],
  montar() {},
  banco: {
    centro: [1, 0, -3],
    amplitud: 14,
    figurantes: [marcas.tudor_hielo, marcas.aserrador],
    camaras: [
      { pos: [1.5, 4.6, 14.5], mira: [3.5, -0.5, -6], focal: 24 },                                  // 3: gran general en picado suave
      { a: marcas.tudor_hielo, plano: 'americano', lado: 14, altura: 4, focal: 35 },                // 4: medio a ras, el hielo y las pilas
      { a: [-0.9, 1.0, 0.2], alto: 5.8, lado: 4, altura: 4, focal: 35 },                            // 22: americano con el montón
    ],
    corto: {
      planos: [
        { camara: { pos: [1.5, 4.6, 14.5], mira: [3.5, -0.5, -6], focal: 24, empuje: 0 }, f1: marcas.tudor_hielo, f2: null },
        { camara: { a: marcas.tudor_hielo, plano: 'americano', lado: 14, altura: 4, focal: 35, empuje: 0 }, f1: marcas.tudor_hielo, f2: null },
        { camara: { a: [-0.9, 1.0, 0.2], alto: 5.8, lado: 4, altura: 4, focal: 35, empuje: 0 }, f1: marcas.tudor_aserrin, f2: marcas.aserrador },
      ].map(({ camara, f1, f2 }, i) => ({
        plato: 'banco', de: i, camara, desenfoque: 0,
        actores: {
          figurante1: { en: f1, mira: i === 2 ? 'izq' : 'der', pose: i === 1 ? 'senalar' : 'jarras', expresion: 'neutro' },
          ...(f2 ? { figurante2: { en: f2, mira: 'der', pose: 'saludar', expresion: 'contento' } } : {}),
        },
      })),
    },
  },
};
