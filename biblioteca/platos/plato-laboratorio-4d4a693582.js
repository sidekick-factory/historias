// Sala de ordenadores de un laboratorio en 1986 (planos 1-4, 7-9, 12, 15, 16, 20). Sala 12 × 9 m: fondo en z = −4,5,
// paredes laterales en x = ±6. Racks al fondo, escritorio del astro en el centro, impresoras a la derecha, rincón de la
// secretaria (que no existe) delante a la izquierda, telescopio junto a la ventana de la izquierda.
import '../piezas/laboratorio-carpeta.js';
import '../piezas/laboratorio-cintas.js';
import '../piezas/laboratorio-memos.js';
import '../piezas/laboratorio-pantallon.js';
import '../piezas/laboratorio-pizarra.js';
import '../piezas/laboratorio-placa.js';
import '../piezas/laboratorio-sobre.js';
import '../piezas/laboratorio-telescopio.js';
import '../piezas/laboratorio-terminal.js';
import '../piezas/laboratorio-tira.js';

const M = 0.75;            // tablero de escritorio y mesa_simple
const F = -4.49;           // cara interior del fondo, 1 cm por delante
const IMP = [-2.8, -1.55, -0.3, 0.95, 2.2];   // z de las cinco impresoras (x = 4.6)

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 12, fondo: 9, alto: 3.4,
    pared: '#8fb8e8', suelo: { tipo: 'baldosa', color: '#d9d2c3' }, techo: '#e8e4da',
    zocalo: '#4a5a8a', zocaloAlto: 0.18,
    huecos: [{ pared: 'izq', x: -0.5, y: 1.0, ancho: 1.5, alto: 1.4 }],
  },
  cielo: { nubes: 6 },
  fondos: [{ tipo: 'colinas', distancia: 120, alto: 30, base: -2 }],
  marcas: {
    centro: [0, 0, 0], astro: [-0.7, 0, 1.0], jefe: [1.0, 0, 1.5], espia: [-3.4, 0, -1.9],
    ventana: [-4.2, 0, -0.1], impresoras: [3.6, 0, 0], secretaria: [-2.2, 0, 2.8],
  },
  piezas: [
    // fondo: racks, cintas, pantalla grande, reloj, rótulo
    ['rack', { fila: { desde: [-5.2, 0, -4.0], hasta: [-0.6, 0, -4.0], n: 5 }, semilla: 2 }],
    ['laboratorio_cintas', { en: [0.6, 0, -4.05] }],
    ['laboratorio_cintas', { en: [1.55, 0, -4.05], color2: '#c0392b', velocidad: 0.5 }],
    ['laboratorio_pantallon', { en: [3.9, 1.0, F], id: 'pantalla_grande' }],
    ['archivador', { en: [5.3, 0, -4.1] }],
    ['reloj_pared', { en: [-0.6, 2.75, F], id: 'reloj_lab', radio: 0.32 }],
    ['cartel', { tipo: 'pared', en: [-2.9, 2.75, F], texto: 'COMPUTER CENTER', ancho: 2.4, altoCartel: 0.42, fondo: '#2c3f8f', colorTexto: '#fff3c4' }],
    ['lampara', { tipo: 'techo', en: [-2.5, 3.4, -1.2], alto: 0.6, color: '#e9ebf0', fuerza: 1.3, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [1.5, 3.4, -1.2], alto: 0.6, color: '#e9ebf0', fuerza: 1.3, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [-0.5, 3.4, 2.0], alto: 0.6, color: '#e9ebf0', fuerza: 1.1, alcance: 6 }],
    // el rack donde se esconde el hacker
    ['rack', { en: [-3.0, 0, -2.4], id: 'rack_esconde', semilla: 5, luz: true, fuerza: 0.8 }],
    ['caja', { en: [-2.2, 0, -2.7], tam: [0.6, 0.45, 0.5], tipo: 'carton' }],
    // escritorio del astro
    ['escritorio', { en: [0, 0, 0], id: 'mesa_astro', color: '#c79a66' }],
    ['laboratorio_terminal', { en: [-0.25, M, -0.08], id: 'terminal' }],
    ['libros', { en: [0.5, M, -0.15], n: 4, semilla: 3, escala: 0.8 }],
    ['jarra', { en: [0.3, M, 0.22], tipo: 'jarra', color: '#e23b3b', escala: 0.6 }],
    ['calculadora', { en: [1.3, 0, 0.5], id: 'cuenta', texto: '-$0.75', color: '#39405a' }],
    ['papelera', { en: [0.95, 0, -0.2] }],
    // telescopio y ventana (pared izquierda)
    ['ventana', { en: [-6, 1.0, -0.5], gira: 90, ancho: 1.5, alto: 1.4, cortinas: '#e0a33a' }],
    ['laboratorio_telescopio', { en: [-4.8, 0, -0.5], id: 'telescopio' }],
    ['cuadro', { en: [-5.99, 1.8, 1.2], gira: 90, tipo: 'mapa', ancho: 1.2, alto: 0.9, semilla: 3 }],
    ['estanteria', { en: [-5.6, 0, -2.6], gira: 90, semilla: 4 }],
    // rincón de las impresoras (pared derecha)
    ...IMP.map((z, k) => ['mesa_simple', { en: [4.6, 0, z], gira: 90, ancho: 1.1, fondo: 0.8, color: '#a56c3a' }]),
    ...IMP.map((z, k) => ['impresora', { en: [4.6, M, z], gira: -90 }]),
    ...IMP.map((z, k) => ['laboratorio_tira', { en: [4.6, M, z], gira: -90, borde: 0.42, alto: 0.75, semilla: k + 1, id: 'tira' + (k + 1) }]),
    ['cartel', { tipo: 'pared', en: [5.99, 2.3, -0.3], gira: -90, texto: 'LINE MONITORS', ancho: 2.0, altoCartel: 0.38, fondo: '#a9372b', colorTexto: '#fff6dc' }],
    // rincón de la secretaria (delante a la izquierda)
    ['escritorio', { en: [-3.0, 0, 2.0], id: 'mesa_secre', color: '#b98a5a' }],
    ['silla_oficina', { en: [-3.0, 0, 1.35], id: 'silla_vacia', color: '#c0392b' }],
    ['laboratorio_placa', { en: [-3.05, M, 2.27] }],
    ['laboratorio_carpeta', { en: [-3.5, M, 1.85], id: 'carpeta' }],
    ['laboratorio_memos', { en: [-2.5, M, 1.85], id: 'memos' }],
    ['laboratorio_sobre', { en: [-2.72, M + 0.005, 2.12], id: 'carta' }],
    ['archivador', { en: [-4.4, 0, 1.75] }],
    ['planta', { en: [-5.4, 0, 2.9], semilla: 2 }],
    ['laboratorio_pizarra', { en: [-1.6, 0, -1.4], id: 'pizarra' }],
    // primer término y cosas sueltas
    ['caja', { en: [2.6, 0, 2.6], tam: [0.55, 0.4, 0.5], tipo: 'carton' }],
    ['caja', { en: [2.75, 0.4, 2.55], tam: [0.45, 0.35, 0.4], tipo: 'carton' }],
    ['papelera', { en: [3.6, 0, -2.0] }],
  ].filter(Boolean),
  banco: {
    centro: [0, 0, 0], amplitud: 12,
    figurantes: [[-0.7, 0, 1.0], [1.0, 0, 1.5]],
    camaras: [
      { a: 'cuenta', plano: 'medio', lado: -12 },
      { a: 'terminal', plano: 'detalle', lado: 0 },
      { pos: [-0.5, 2.0, 3.8], mira: [4.4, 0.9, -0.3], focal: 28 },
      { a: 'mesa_secre', plano: 'americano', lado: 8 },
      { pos: [0, 1.9, 7.5], mira: [0, 1.2, -1], focal: 22 },
    ],
  },
};
