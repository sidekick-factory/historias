// Plató «oficina»: oficina de ingeniería de la compañía de teléfonos, 1969. Paredes verde menta, ventanas grandes con cortinas
// naranja, escritorios con teléfonos de dial, archivadores, planta, reloj y calendario «1969». La peana de trofeo (planos 23-24)
// está junto a la mesa del ingeniero; la revista abierta, sobre su mesa. Luz `dia` (planos 4, 6, 7) o `amanecer` (21-24).
import { pieza } from '../motor/src/motor.js';
import '../piezas/silbato.js';
import '../piezas/revista.js';
import '../piezas/oficina-telefono.js';
import '../piezas/oficina-peana.js';
import '../piezas/oficina-papeles.js';

const ANCHO = 8, FONDO = 6, ALTO = 3.2;
const ZF = -FONDO / 2;                 // cara interior de la pared del fondo
const TAB = 0.75;
const MESA = [0.8, TAB, -1.0];         // marca de la revista (sobre la mesa del ingeniero)
const PEANA = [1.2, 0, -0.8];

// plafón fluorescente del techo
const fluorescente = () => pieza('fluorescente', (p) => {
  p.caja({ tam: [1.3, 0.06, 0.4], en: [0, -0.06, 0], color: '#dfe5ee' });
  p.caja({ tam: [1.2, 0.02, 0.32], en: [0, -0.075, 0], color: '#f4fbff', emite: '#fff6e0', fuerza: 1.6, tinta: false });
  p.luz({ en: [0, -0.4, 0], color: '#fff2d8', fuerza: 1.1, alcance: 7.5 });
}, { tinta: 'edificio' });

// taza de café con bote de lápices
const taza = () => pieza('taza_oficina', (p) => {
  p.cilindro({ radio: 0.04, alto: 0.09, lados: 14, en: [0, 0, 0], color: '#ffffff' });
  p.cilindro({ radio: 0.034, alto: 0.004, lados: 14, en: [0, 0.088, 0], color: '#5b3a29', funde: true });
  p.tubo({ puntos: [[0.04, 0.07, 0], [0.068, 0.055, 0], [0.04, 0.028, 0]], radio: 0.007, lados: 6, color: '#ffffff' });
  p.cilindro({ radio: 0.035, alto: 0.1, lados: 12, en: [0.17, 0, -0.04], color: '#3d7fd9' });
  for (const [dx, c] of [[-0.012, '#ffd23f'], [0.01, '#e23b3b'], [0.0, '#3fbf6a']]) p.caja({ tam: [0.01, 0.15, 0.01], en: [0.17 + dx, 0.03, -0.04 + dx], gira: [dx * 600, 0, dx * 900], color: c });
});

// rayo de sol que entra por la ventana derecha del fondo (cristal translúcido)
const rayo = () => pieza('rayo_sol', (p) => {
  p.extrusion({ forma: [[-0.7, 1.5], [0.7, 1.5], [1.1, -0.95], [-1.9, -0.95]], fondo: 0.02, en: [0, 0, 0], cristal: 0.14, color: '#ffe2a0', emite: '#ffcf6a', fuerza: 0.5, tinta: false, sombra: false });
}, { tinta: 'suelo' });

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO, sombra: true,
    pared: { tipo: 'enlucido', color: '#7fc4aa' },
    suelo: { tipo: 'baldosa', color: '#f3e6c4', color2: '#d27a4c', junta: '#7a5a3a', n: 4, metros: 0.9 },
    techo: '#fff8e4',
    zocalo: { tipo: 'madera', color: '#a8643a' }, zocaloAlto: 0.9,
    huecos: [
      { pared: 'fondo', x: -2.35, y: 0.9, ancho: 1.5, alto: 1.7 },
      { pared: 'fondo', x: 2.95, y: 0.9, ancho: 1.5, alto: 1.7 },
      { pared: 'der', x: -1.0, y: 0.9, ancho: 1.4, alto: 1.5 },
      { pared: 'izq', x: 0.9, y: 0, ancho: 0.92, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 120, alto: 26, base: -6, color: '#6aa86a', semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 16, base: -3, semilla: 5, luces: false },
  ],
  marcas: {
    ingeniero: [0.8, 0, -0.5],
    colega: [-2, 0, -1.5],
    mesa: MESA,
    peana: PEANA,
    cimaPeana: [PEANA[0], 0.92, PEANA[2]],       // donde se apoya el silbato del trofeo
    silla_ingeniero: [1.75, 0, -0.35],
    ventana: [2.95, 1.75, ZF],
    calendario: [0.15, 1.85, ZF + 0.01],
    centro: [0, 0, -1.2],
  },
  piezas: [
    // pared del fondo: ventanas, archivadores, reloj, calendario, cuadro, cartel del departamento
    ['ventana', { en: [-2.35, 0.9, ZF - 0.125], ancho: 1.5, alto: 1.7, cortinas: '#e8873a' }],
    ['ventana', { en: [2.95, 0.9, ZF - 0.125], ancho: 1.5, alto: 1.7, cortinas: '#e8873a' }],
    ['archivador', { en: [0.2, 0, ZF + 0.31], color: '#e0a73a', cajones: 4 }],
    ['archivador', { en: [0.7, 0, ZF + 0.31], color: '#8f9bb0', cajones: 3 }],
    ['archivador', { en: [1.2, 0, ZF + 0.31], color: '#e0a73a', cajones: 4 }],
    ['planta', { en: [0.7, 1.0, ZF + 0.3], alto: 0.6, semilla: 3 }],
    ['libros', { en: [1.2, 1.32, ZF + 0.3], n: 4, semilla: 2 }],
    ['reloj_pared', { en: [1.0, 2.35, ZF + 0.012], radio: 0.24, hora: 11.9, anda: false }],
    ['cartel', { tipo: 'pared', texto: '1969', en: [0.0, 2.0, ZF + 0.012], ancho: 0.5, altoCartel: 0.62, fondo: '#fff4d8', colorTexto: '#d62f2f', id: 'calendario' }],
    ['cartel', { tipo: 'pared', texto: 'ENGINEERING DEPT.', en: [0.6, 2.85, ZF + 0.012], ancho: 1.9, altoCartel: 0.22, fondo: '#1d3a8a', colorTexto: '#ffffff' }],
    ['cuadro', { en: [-0.65, 1.85, ZF + 0.012], ancho: 0.9, alto: 0.62, tipo: 'mapa', marco: '#6b3f22', semilla: 2 }],
    ['maceta', { en: [-3.55, 0, ZF + 0.45], alto: 1.5, semilla: 4 }],
    ['planta', { en: [3.55, 0, ZF + 0.45], alto: 1.2, semilla: 6 }],
    ['estante', { en: [-0.65, 1.2, ZF + 0.012], ancho: 1.1, lleno: true, semilla: 2 }],

    // pared izquierda: puerta, tablón de notas y estantería
    ['puerta_oficina', { en: [-ANCHO / 2 - 0.125, 0, 0.9], gira: 90, color: '#c9784a' }],
    ['pizarra', { en: [-ANCHO / 2 + 0.02, 0.9, -1.0], gira: 90, pie: false, ancho: 1.5, alto: 1.0, semilla: 4 }],
    ['estanteria', { en: [-ANCHO / 2 + 0.17, 0, -2.4], gira: 90, ancho: 0.9, alto: 2.1, semilla: 3 }],

    // pared derecha: ventana con sol, planta, cartel de seguridad
    ['ventana', { en: [ANCHO / 2 + 0.125, 0.9, -1.0], gira: -90, ancho: 1.4, alto: 1.5, cortinas: '#e8873a' }],
    ['cartel', { tipo: 'pared', texto: 'QUIET\nPLEASE', en: [ANCHO / 2 - 0.012, 1.7, 1.1], gira: -90, ancho: 0.5, altoCartel: 0.34, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['planta', { en: [3.55, 0, 1.2], alto: 1.2, semilla: 8 }],

    // alfombra y mesa del ingeniero (la peana va a su derecha, la revista encima)
    ['alfombra', { en: [0.6, 0.012, -1.0], ancho: 3.4, largo: 2.6, color: '#d6892f', borde: '#8f3a2a', motivo: '#e9b052' }],
    ['escritorio', { en: [0.5, 0, -1.1], ancho: 0.95, fondo: 0.7, color: '#b97b45', patas: '#3a3d4a', cajones: true, id: 'mesa_ingeniero' }],
    ['oficina_telefono', { en: [0.2, TAB, -1.15], gira: 12, color: '#d62f2f', id: 'telefono_mesa' }],
    ['oficina_papeles', { en: [0.2, TAB, -0.9], gira: -8 }],
    ['revista', { en: [0.8, TAB + 0.012, -1.0], gira: -6, id: 'revista' }],
    ['revista', { en: [0.8, TAB + 0.012, -1.0], gira: -6, cartel: 'CHEAT SHEET', id: 'revistaCartel' }],
    ['oficina_peana', { en: PEANA, id: 'peana' }],
    ['silbato', { en: [PEANA[0], 0.9, PEANA[2]], gira: [0, -12, 0], escala: 1.15, id: 'silbatoPeana' }],
    ['silla_oficina', { en: [1.75, 0, -0.35], gira: 25, color: '#3a8f8f', id: 'silla_ingeniero' }],
    ['papelera', { en: [-0.15, 0, -0.75], semilla: 2 }],

    // mesa y silla del colega (a la izquierda)
    ['escritorio', { en: [-3.1, 0, -1.5], gira: 90, ancho: 1.5, fondo: 0.75, color: '#a56c3a', patas: '#3a3d4a', id: 'mesa_colega' }],
    ['oficina_telefono', { en: [-3.1, TAB, -1.2], gira: 70, color: '#1c1e27' }],
    ['lampara_flexo', { en: [-3.15, TAB, -1.9], gira: 70, color: '#e8873a', luz: true }],
    [taza, { en: [-3.0, TAB, -0.9], gira: 90 }],
    ['oficina_papeles', { en: [-3.1, TAB, -1.6], gira: 90, n: 10 }],
    ['silla_oficina', { en: [-2.0, 0, -1.65], gira: -10, color: '#c2452d', id: 'silla_colega' }],

    // mesa del fondo con teléfono, mesa de reparto a la derecha
    ['mesa_simple', { en: [-1.0, 0, -2.5], ancho: 1.3, fondo: 0.7, color: '#b97b45' }],
    ['oficina_telefono', { en: [-1.2, TAB, -2.5], gira: -10, color: '#3d7fd9' }],
    ['libros', { en: [-0.75, TAB, -2.5], n: 4, semilla: 5 }],
    ['mesa_simple', { en: [2.9, 0, -0.2], ancho: 1.2, fondo: 0.7, color: '#a56c3a', redonda: false }],
    ['impresora', { en: [2.9, TAB, -0.2], color: '#e9ebf0' }],
    ['oficina_telefono', { en: [3.35, TAB, -0.1], gira: -30, color: '#f2c230' }],
    ['silla', { en: [2.9, 0, 0.6], gira: 200, color: '#c2452d' }],
    ['cubo', { en: [2.15, 0, -0.35], alto: 0.34, agua: null }],

    // primer término: planta grande, perchero con abrigo y cubo
    ['maceta', { en: [-3.4, 0, 0.5], alto: 1.4, semilla: 9 }],
    ['planta', { en: [-2.7, 0, 0.9], alto: 0.9, semilla: 11 }],
    ['caja', { en: [3.3, 0, 1.0], tam: [0.5, 0.4, 0.4], tipo: 'carton', gira: 15 }],
    ['caja', { en: [3.35, 0.4, 1.0], tam: [0.4, 0.3, 0.35], tipo: 'carton', gira: -8 }],
    // techo
    [fluorescente, { en: [-1.8, ALTO, -1.2] }],
    [fluorescente, { en: [1.6, ALTO, -1.2] }],
    // el sol que entra (se ve en los planos de amanecer; en reposo, oculto)
    [rayo, { en: [2.95, 0.9, ZF + 0.8], id: 'rayo_sol' }],
  ],
  montar(plato) {
    for (const id of ['revistaCartel', 'silbatoPeana', 'rayo_sol']) {
      plato.piezas[id].visible = false;
      plato.reposo(plato.piezas[id], { visible: false });
    }
  },
  banco: {
    centro: [0, 0, -1.2],
    amplitud: 6,
    figurantes: [[0.8, 0, -0.5], [-2, 0, -1.5]],
    camaras: [
      { a: [-0.6, 1.3, -1.2], alto: 7.5, lado: 4, altura: 6, focal: 28 },                               // general
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 3, focal: 28 },                      // plano 4: los dos dormidos
      { a: 'figurante1', plano: 'americano', lado: -4, focal: 40 },                                     // planos 6, 21: ingeniero
      { a: 'figurante1', plano: 'primer', lado: 0, focal: 50 },                                         // plano 7: primer plano
      { a: 'revista', alto: 0.75, lado: 0, altura: 62, focal: 50 },                       // planos 22, 24: la revista
      { a: 'peana', alto: 1.9, lado: -30, altura: 6, focal: 38 },                        // plano 23: peana
    ],
  },
};
