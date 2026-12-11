// comisaria — la comisaría y la celda de Ámsterdam (1945). Izquierda: escritorio del jefe. Derecha: celda con barrotes y caballete.
// Sala 11 × 8 × 3,4: pared del fondo en z = -4, sin pared de frente (la cámara mira desde +Z).
import '../piezas/cuadro_vermeer.js';
import '../piezas/comisaria-barrotes.js';
import '../piezas/comisaria-expediente.js';
import '../piezas/comisaria-mesa_pintor.js';
import '../piezas/comisaria-bandera.js';
import '../piezas/comisaria-celda.js';
import reparto from '../reparto.js';

const ZF = -4;                       // cara interior de la pared del fondo
const act = (o) => o;                // atajo de lectura

// cámaras de los planos reales (también las usa el banco de pruebas)
const camaras = [
  // plano 1: la celda mirada desde fuera, a través de la reja; jefe leyendo a la izquierda
  { a: [1.8, 1.6, -1.2], alto: 5.0, lado: 0, altura: 2, apunta: 0, focal: 35 },
  // plano 4: escritorio, jefe detrás y pintor delante
  { a: [-2.1, 1.7, -2.0], alto: 3.6, lado: 12, altura: 3, apunta: 0, focal: 35 },
  // plano 7: primer plano del pintor señalando el cuadro de la pared
  { a: [-1.0, 1.35, -1.5], alto: 2.6, lado: -14, altura: 0, apunta: 0, focal: 40 },
  // plano 8: conjunto de los dos policías riendo
  { a: [-2.5, 1.6, -1.8], alto: 5.2, lado: -4, altura: 2, apunta: 0, focal: 35 },
  // plano 13: medio del pintor esposado, lienzo vacío al fondo
  { a: [-1.2, 1.6, -1.6], alto: 3.4, lado: 22, altura: 2, apunta: 0, focal: 38 },
  // plano 14: conjunto celda con guardia y reportero fuera
  { a: [1.5, 1.7, -1.0], alto: 6.2, lado: 0, altura: 3, apunta: 0, focal: 35 },
  // plano 15: detalle del cuadro recién pintado
  { a: [3.9, 1.3, -3.0], alto: 1.9, lado: -22, altura: 2, apunta: 0, focal: 45 },
  // general de control
  { a: [0.4, 2.0, -1.5], alto: 8.5, lado: 0, altura: 6, apunta: 0, focal: 28 },
];

const actoresBanco = [
  { pintor: act({ en: 'celda_pintor', mira: 'izq', pose: 'arriba', expresion: 'orgulloso' }), jefe: act({ en: 'guardia', mira: 'der', pose: 'sostener', expresion: 'sorpresa' }) },
  { jefe: act({ en: 'jefe', mira: 'der', pose: 'senalar', expresion: 'enfado' }), pintor: act({ en: 'frente', mira: 'izq', pose: 'encoger', expresion: 'miedo' }) },
  { pintor: act({ en: 'frente', mira: 'izq', pose: 'senalar', expresion: 'grito' }) },
  { policia1: act({ en: 'frente', mira: 'izq', pose: 'jarras', expresion: 'risa' }), policia2: act({ en: 'poli2', mira: 'der', pose: 'jarras', expresion: 'risa' }), pintor: act({ en: [-2.6, 0, -1.2], mira: 'der', pose: 'cruzados', expresion: 'serio' }) },
  { pintor: act({ en: 'frente', mira: 'der', pose: 'ofrecer', expresion: 'pillo' }), policia1: act({ en: 'jefe', mira: 'izq', pose: 'cruzados', expresion: 'sospecha' }), policia2: act({ en: 'poli2', mira: 'der', pose: 'cruzados', expresion: 'sospecha' }) },
  { pintor: act({ en: 'celda_pintor', mira: 'izq', pose: 'sostener', expresion: 'contento' }), guardia: act({ en: 'guardia', mira: 'der', pose: 'cruzados', expresion: 'serio' }), reportero: act({ en: 'reportero', mira: 'der', pose: 'sostener', expresion: 'sospecha' }) },
  { guardia: act({ en: 'guardia', mira: 'der', pose: 'pensar', expresion: 'pensativo' }), reportero: act({ en: 'reportero', mira: 'der', pose: 'sostener', expresion: 'sorpresa' }) },
  { jefe: act({ en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'serio' }), pintor: act({ en: 'celda_pintor', mira: 'izq', pose: 'sostener', expresion: 'contento' }), guardia: act({ en: 'guardia', mira: 'der', pose: 'cruzados', expresion: 'serio' }) },
];

export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  suelo: false,
  sala: {
    ancho: 11, fondo: 8, alto: 3.4,
    pared: '#3fb3ae', zocalo: '#1c5f78', zocaloAlto: 1.0, suelo: { tipo: 'baldosa', color: '#c9683d' }, techo: '#69b4c4',
    pared_fondo: '#46bdb4',
    huecos: [{ pared: 'fondo', x: 2.7, y: 1.55, ancho: 0.9, alto: 1.0 }],
  },
  fondos: [],
  marcas: {
    jefe: [-2.8, 0, -3.0], frente: [-1.4, 0, -1.2], poli2: [-3.9, 0, -1.2],
    celda_pintor: [3.0, 0, -1.3], caballete: [3.9, 0, -3.0],
    guardia: [0.7, 0, -1.0], reportero: [-0.2, 0, -0.6],
    lienzo_vacio: [0.95, 0, -2.6], cuadro_pared: [-0.4, 1.7, -3.9], escritorio: [-2.8, 0.75, -2.2], expediente: [-2.2, 0.8, -2.15],
    centro: [0.4, 0, -1.5],
  },
  piezas: [
    // ---- pared del fondo, mitad comisaría ----
    ['archivador', { en: [-5.2, 0, ZF + 0.3], color: '#d9534f' }],
    ['archivador', { en: [-4.72, 0, ZF + 0.3], color: '#3f7fe0' }],
    ['tablon', { en: [-4.0, 0.3, ZF + 0.05], texto: 'SE BUSCA', id: 'tablon' }],
    ['cartel', { tipo: 'pared', texto: 'POLITIE', en: [-2.8, 2.75, ZF + 0.02], ancho: 1.7, altoCartel: 0.42, fondo: '#1f3f9a', colorTexto: '#fff1c8', dosCaras: false, id: 'rotulo_politie' }],
    ['reloj_pared', { en: [-1.45, 2.4, ZF + 0.02], radio: 0.32, hora: 3.0, anda: false, id: 'reloj' }],
    ['cuadro_vermeer', { en: [-0.4, 1.7, ZF + 0.14], ancho: 0.95, alto: 1.1, id: 'cuadro_pared' }],
    ['cuadro', { en: [-5.0, 2.2, ZF + 0.02], ancho: 0.7, alto: 0.9, tipo: 'retrato', marco: '#5b3a1f', semilla: 4 }],
    ['caballete', { en: [0.95, 0, -2.6], gira: 12, cuadro: true, vacio: true, id: 'lienzo_vacio' }],
    ['puerta_oficina', { en: [0.75, 0, ZF + 0.02], color: '#c24a2e', marco: '#f3efe6', cristal: false }],

    // ---- escritorio del jefe ----
    ['alfombra', { en: [-2.7, 0.015, -1.9], ancho: 3.4, largo: 3.2, color: '#9a2a3c', borde: '#e3b33d', motivo: '#6e1a2c' }],
    ['escritorio', { en: [-2.8, 0, -2.2], ancho: 2.1, fondo: 0.95, color: '#c27a3a', patas: '#2c3a66', id: 'escritorio' }],
    ['lampara_flexo', { en: [-3.55, 0.75, -2.3], gira: 20, color: '#2f9f5a' }],
    ['libros', { en: [-3.25, 0.75, -2.45], n: 5, semilla: 3 }],
    ['comisaria_expediente', { en: [-2.2, 0.75, -2.15], id: 'expediente' }],
    ['jarra', { en: [-1.9, 0.75, -2.35], tipo: 'jarra', color: '#2a57c9' }],
    ['silla_oficina', { en: [-1.9, 0, -3.35], gira: 25, color: '#c2412e' }],
    ['silla', { en: [-1.4, 0, -1.55], color: '#a56c3a' }],
    ['papelera', { en: [-1.6, 0, -2.6], color: '#3f7fe0' }],
    ['lampara', { tipo: 'techo', en: [-2.7, 3.4, -2.0], color: '#2f9f5a', fuerza: 1.9, alcance: 7.5, alto: 0.9 }],

    // ---- rincón izquierdo ----
    ['comisaria_bandera', { en: [-5.1, 0, -3.5], escala: 1.0, id: 'bandera' }],
    ['estanteria', { en: [-5.33, 0, -1.9], gira: 90, ancho: 1.2, alto: 2.2, semilla: 4 }],
    ['maceta', { en: [-5.0, 0, -0.1], alto: 1.2, color: '#3fbf5a' }],
    ['banco_madera', { en: [-5.15, 0, 1.1], gira: 90, largo: 1.8, color: '#7a4a24' }],
    ['archivador', { en: [-5.25, 0, 0.55], gira: 90, color: '#e8553a' }],

    // ---- celda: suelo de hormigón, ladrillo, reja ----
    ['comisaria_celda', { en: [1.6, 0, ZF], ancho: 3.9, fondo: 5.2, id: 'celda' }],
    ['comisaria_barrotes', { en: [1.6, 0, -1.4], gira: 90, largo: 5.2, alto: 3.4, id: 'barrotes_lado' }],
    ['comisaria_barrotes', { en: [3.55, 0, 1.2], largo: 3.9, alto: 3.4, id: 'barrotes' }],
    ['cartel', { tipo: 'pared', texto: 'CEL 3', en: [3.55, 2.85, ZF + 0.02], ancho: 0.9, altoCartel: 0.35, fondo: '#b9261f', colorTexto: '#fff1c8', dosCaras: false }],
    ['ventana', { en: [2.7, 1.55, ZF], ancho: 0.9, alto: 1.0, marco: '#e9e1c8', cruz: false }],
    ['comisaria_barrotes', { en: [2.7, 1.55, ZF + 0.08], largo: 0.9, alto: 1.0, sep: 0.14, cerradura: false, color: '#26304f' }],

    // ---- interior de la celda ----
    ['caballete', { en: [3.9, 0, -3.0], cuadro: true, fresco: true, id: 'caballete' }],
    ['comisaria_mesa_pintor', { en: [2.4, 0, -3.55], id: 'mesa_pintor' }],
    ['cama', { en: [4.75, 0, -1.65], gira: -90, ancho: 1.1, color: '#e8553a', sabana: '#f6f1df', madera: '#6e4a2c', id: 'catre' }],
    ['alfombra', { en: [3.0, 0.03, -1.3], ancho: 1.5, largo: 1.5, redonda: true, color: '#d9a441', id: 'estera' }],
    ['cubo', { en: [2.15, 0, -2.2], agua: '#e23b3b', color: '#9aa4b2' }],
    ['caja', { en: [4.9, 0, -3.3], tam: 0.5, tipo: 'madera' }],
    ['lampara', { tipo: 'techo', en: [2.7, 3.4, -2.7], color: '#2f9f5a', fuerza: 1.5, alcance: 7, alto: 0.7 }],

    // ---- zona delantera, primer término ----
    ['planta', { en: [-5.0, 0, 3.3], alto: 1.3, maceta: '#d9534f', semilla: 2 }],
    ['cubo', { en: [1.15, 0, 0.5], agua: null, color: '#2f9fd8' }],
  ],
  multitudes: {},
  banco: {
    centro: [0.4, 0, -1.5], amplitud: 9,
    figurantes: [[-1.4, 0, -1.2], [3.0, 0, -1.3]],
    camaras,
    corto: { reparto, planos: camaras.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores: actoresBanco[i] })) },
  },
};
