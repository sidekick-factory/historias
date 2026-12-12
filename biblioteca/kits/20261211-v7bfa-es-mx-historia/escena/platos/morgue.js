// morgue — la morgue de un hospital militar (Londres, Inglaterra, 1943)
import '../piezas/morgue-losa.js';
import '../piezas/morgue-sabana.js';
import '../piezas/morgue-carrito.js';
import '../piezas/morgue-cajones.js';
import '../piezas/morgue-puerta.js';
import '../piezas/morgue-fluorescente.js';
import '../piezas/morgue-camilla.js';
import '../piezas/morgue-lavabo.js';
import '../piezas/morgue-tuberias.js';
import '../piezas/morgue-extintor.js';
import '../piezas/morgue-cinta.js';

// Sala de 8 × 8 m: la pared del fondo en z = -4 (cara interior; lo colgado va en z ≈ -3.94), laterales en x = ±4.
// Losa en el centro (z = -2, superficie a 0,8 m), ayudantes a los lados, carrito a la derecha, cajones y puerta al fondo.
const FONDO = -3.94;


// ---- cámaras de los planos reales (banco de pruebas) y reparto de prueba
const REPARTO = {
  martin: { ropa: { color: '#b3a26a', cinturon: '#5b3a29' }, sombrero: 'boina', piel: '#dff0d8' },
  ayudante: { ropa: { color: '#f8fbff', patron: 'franjas', color2: '#6fa8dc' }, pelo: 'corto' },
  ayudante2: { ropa: { color: '#f8fbff', patron: 'franjas', color2: '#6fa8dc' }, pelo: 'rizado', colorPelo: '#3a2a20' },
  agente: { ropa: { color: '#8a5a33' }, sombrero: 'sombrero', gafas: 'redondas' },
};
const MARTIN = { en: 'martin', mira: 'der', expresion: 'dormido', acciones: [{ t: '+0.01', cae: true }] };
const ACTORES = (quien) => {
  const a = { martin: MARTIN };
  if (quien !== 'solo') { a.ayudante = { en: 'ayuda_izq', mira: 'der', expresion: 'serio', pose: 'sostener' }; a.ayudante2 = { en: 'ayuda_der', mira: 'izq', expresion: 'asco', pose: 'sostener' }; }
  if (quien === 'agente') a.agente = { en: 'agente', mira: 'izq', expresion: 'sorpresa', pose: 'abajo' };
  return a;
};
const CAMARAS = [
  { n: 'p1_objetos', pos: [0, 1.9, 0.5], mira: [0.4, 1.15, -1.85], focal: 85 },
  { n: 'p1_americano', apunta: 0, a: [0.1, 0.95, -2], alto: 3.4, lado: 18, altura: 10, focal: 35 },
  { n: 'p2_cara', pos: [0.3, 1.7, 0.5], mira: [0.95, 1.2, -1.85], focal: 85 },
  { n: 'p5_americano', apunta: 0, a: [0, 1.0, -1.6], alto: 4.6, lado: -6, altura: 8, focal: 35 },
  { n: 'p6_bolsillo', pos: [0, 1.9, 0.5], mira: [0.4, 1.2, -1.85], focal: 100 },
  { n: 'p7_retrato', a: 'retrato', plano: 'primer', lado: 10, altura: -4, focal: 40, quien: 'agente' },
  { n: 'p8_muneca', pos: [-0.4, 1.9, 0.5], mira: [-0.1, 1.05, -1.8], focal: 85 },
  { n: 'p9_maletin', a: 'maletin', plano: 'primer', lado: -14, altura: 18, focal: 45, quien: 'solo' },
  { n: 'p24_calido', apunta: 0, a: [0.2, 1.25, -2], plano: 'primer', lado: -6, altura: 2, focal: 40, luz: 'interior_calido', quien: 'solo' },
  { n: 'general_izq', a: [0, 1.3, -2], alto: 6.0, lado: -32, altura: 6, focal: 30 },
  { n: 'general_der', a: [0, 1.3, -2], alto: 6.0, lado: 32, altura: 6, focal: 30 },
];

export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 8, fondo: 8, alto: 3.3,
    pared: '#8fe6c2',
    suelo: { tipo: 'baldosa', color: '#f1f6f1', color2: '#8fb8aa', junta: '#5f8579', n: 6, metros: 2.4 },
    techo: '#dcebe3',
    zocalo: { tipo: 'baldosa', color: '#1f9a82', color2: '#1b8b75', junta: '#0f5f50', n: 8, metros: 1.6 },
    zocaloAlto: 1.45,
    huecos: [
      { pared: 'fondo', x: 2.9, y: 0, ancho: 1.6, alto: 2.2 },
      { pared: 'fondo', x: 0.95, y: 1.15, ancho: 1.2, alto: 1.2 },
    ],
  },
  marcas: {
    losa: [0, 0, -2],
    ayuda_izq: [-1.8, 0, -1],
    ayuda_der: [1.8, 0, -1],
    carrito: [3, 0, -2],
    // sitios de la historia (martin tumbado con `cae: true`: sus pies en martin, la cabeza hacia +X)
    martin: [-0.85, 0.68, -2],
    pecho: [0.45, 1.1, -1.8],
    cabeza: [1.0, 1.15, -1.8],
    muneca: [-0.1, 1.05, -1.75],
    bolsillo: [0.4, 1.2, -1.8],
    puerta: [2.9, 0, -3.9],
    retrato_pared: [-0.9, 1.95, FONDO],
    agente: [-0.5, 0, -0.6],
  },
  piezas: [
    // --- el centro: losa, sábana y lo que hay encima
    ['morgue_losa', { en: [0, 0, -2], id: 'losa' }],
    ['morgue_sabana', { en: [-0.85, 0.8, -2], id: 'sabana', largo: 1.0, color: '#e4ecf6' }],
    ['maletin', { en: [-1.17, 0.8, -1.85], gira: 12, id: 'maletin', color: '#6b3f1d' }],
    ['contrato', { en: [1.12, 0.805, -1.9], tumbado: true, gira: [0, -14, 0], id: 'carta', ancho: 0.5 }],
    ['charco', { en: [-1.5, 0.012, -1.2], ancho: 1.1, fondo: 0.6, color: '#8ed0ea', borde: '#d8ece6' }],
    ['lampara', { tipo: 'techo', en: [-0.4, 3.3, -2], alto: 0.5, color: '#dff2e8', luz: true, fuerza: 1.1, alcance: 6, colorLuz: '#f2fff4', id: 'lampara_losa' }],
    ['morgue_fluorescente', { en: [-1.6, 3.3, -1.5], luz: true, fuerza: 1.2 }],
    ['morgue_fluorescente', { en: [1.8, 3.3, -2.6], luz: true, fuerza: 1.2 }],
    ['morgue_fluorescente', { en: [-2.4, 3.3, -3.3], luz: false }],
    ['morgue_fluorescente', { en: [2.8, 3.3, -0.6], luz: false }],
    // --- pared del fondo (de izquierda a derecha)
    ['morgue_cajones', { en: [-2.7, 0, FONDO - 0.5 + 0.06], abierto: [0, 1] }],
    ['cuadro', { en: [-0.9, 1.95, FONDO + 0.0], tipo: 'retrato', ancho: 0.75, alto: 1.0, marco: '#c9962f', semilla: 4, id: 'retrato' }],
    ['ventana', { en: [0.95, 1.15, -3.97], ancho: 1.2, alto: 1.2, cruz: false, alfeizar: true, id: 'ventana' }],
    ['morgue_cinta', { en: [0.95, 1.75, -3.93], ancho: 1.2, alto: 1.2 }],
    ['reloj_pared', { en: [0.95, 2.68, FONDO], radio: 0.2, hora: 10.17, anda: false }],
    ['morgue_extintor', { en: [1.95, 1.0, -3.95] }],
    ['morgue_puerta', { en: [2.9, 0, -4.06], id: 'puertamorgue' }],
    ['cartel', { tipo: 'pared', texto: 'MORGUE', en: [2.9, 2.62, FONDO + 0.02], ancho: 1.5, altoCartel: 0.34, fondo: '#101820', colorTexto: '#ff4b3a', id: 'cartel_morgue' }],
    ['morgue_tuberias', { en: [0, 3.12, FONDO - 0.02], largo: 7.4 }],
    // --- pared derecha
    ['morgue_lavabo', { en: [3.92, 0, -0.2], gira: -90 }],
    ['estante', { en: [3.93, 1.75, -3.0], gira: -90, ancho: 1.6, lleno: true, semilla: 3 }],
    ['pizarra', { en: [3.94, 0.0, -1.1], gira: -90, pie: false, texto: 'REGISTRO 43', ancho: 1.1, alto: 0.8 }],
    ['archivador', { en: [3.55, 0, -3.5], gira: -90 }],
    // --- pared izquierda
    ['morgue_camilla', { en: [-3.05, 0, -0.15], gira: 90 }],
    ['cartel', { tipo: 'pared', texto: 'SILENCIO', en: [-3.95, 2.3, -1.5], gira: 90, ancho: 1.0, altoCartel: 0.3, fondo: '#d9302a', colorTexto: '#ffffff' }],
    ['estante', { en: [-3.93, 1.9, -3.3], gira: 90, ancho: 1.2, lleno: true, semilla: 8 }],
    ['maceta', { en: [-3.5, 0, -3.5], alto: 1.0 }],
    // --- carrito y suelo
    ['morgue_carrito', { en: [3, 0, -2], gira: 18, id: 'carrito' }],
    ['cubo', { en: [2.3, 0, 0.3], alto: 0.4, color: '#8d9bab', agua: '#6fbf8f' }],
    ['papelera', { en: [-3.55, 0, 1.2] }],
    ['taburete', { en: [-2.3, 0, 0.9], color: '#8d9bab' }],
    ['caja', { en: [3.35, 0, -3.15], tam: [0.7, 0.5, 0.5], tipo: 'carton' }],
  ],
  banco: {
    centro: [0, 1, -2], amplitud: 5,
    figurantes: [[-1.8, 0, -1], [1.8, 0, -1]],
    camaras: CAMARAS,
    corto: { reparto: REPARTO, planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, luz: c.luz, camara: { ...c, luz: undefined, empuje: 0 }, actores: ACTORES(c.quien), desenfoque: c.desenfoque ?? 0 })) },
  },
};
