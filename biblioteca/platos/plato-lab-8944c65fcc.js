// Plató «lab»: laboratorio de ordenadores de los años ochenta (12 × 9 m, alto 3,1). Basado en el plató «laboratorio» de la
// biblioteca (sala, mapa y marcas), con piezas nuevas `lab_*` (la biblioteca no trae las suyas).
// Planos 1, 2, 3, 4, 5, 6, 8, 10, 11 (luz del plató: interior_frio retocada de día, sol cálido por la ventana del fondo; esos
// planos NO ponen `luz`) y 14, 15 (`luz: 'noche'`: los fluorescentes se apagan solos y quedan pantallas, flexos y luna).
//
// Mapa (la cámara mira desde +Z): al fondo (z ≈ −4) cinco racks de colores con un hueco para el espía, dos unidades de cinta,
// cartel «BERKELEY LAB», la ventana del fondo y la mesa del rastreo con el reloj; en medio, el escritorio del astrónomo (dos
// terminales y flexo); a la izquierda, la ventana lateral, la pizarra y la estantería; a la derecha, la puerta
// y, delante, la mesa larga de las seis impresoras con su papel continuo hasta el suelo; delante a la izquierda, la moneda
// gigante con la calculadora «$0.75» (id `factura`) apoyada.
//
// Marcas que cambian o se añaden respecto a la ficha de planos.md:
//   impresoras [4.2,0,3.2] (la fila de impresoras se ha corrido a x 2.75..5.65 para que Cliff y el jefe tengan sitio), astro_moneda [-0.7,0,2.05], y nuevas: espia_moneda,
//   cliff_cables, corte_rastreo (dónde se corta el cable verde, con k = 0.9), flexo_rastreo.
// Cable del rastreo: `piezas.cable_rastreo.userData.hasta(k, tLocal)` lo corta (k = 0..1 de línea que sigue encendida).
import '../piezas/lab-terminal.js';
import '../piezas/lab-papel.js';
import '../piezas/lab-cintas.js';
import '../piezas/lab-techo.js';
import '../piezas/lab-cables.js';
import { sobreCable as sobreCableDe } from '../piezas/lab-cable-rastreo.js';
import '../piezas/lab-hueco.js';
import '../piezas/lab-suelo.js';

const ALTO = 3.1;
const MESA_Y = 0.75;
const IMP_Y = 0.78;
const IMP_X = [2.75, 3.33, 3.91, 4.49, 5.07, 5.65];
const IMP_COL = ['#ffd23f', '#ff6f91', '#4db8ff', '#5fe0a0', '#ff9a3d', '#c49bff'];

// recorrido de la línea verde del rastreo (del armario de cintas a la mesa del rastreo, por el suelo y subiendo por el borde)
const CABLE = [[-0.75, 0.03, -3.75], [-0.6, 0.03, -3.0], [0.8, 0.03, -2.75], [1.9, 0.03, -3.1], [2.7, 0.03, -3.5], [3.14, 0.03, -3.6], [3.14, 0.5, -3.62], [3.14, 0.78, -3.64], [3.2, 0.79, -3.9], [3.36, 0.79, -3.97]];
const sobreCable = (k) => sobreCableDe(CABLE, k).map((v) => +v.toFixed(2));

const marcas = {
  entrada: [5.3, 0, -1.6],
  astro_mesa: [0.6, 0, -0.3],
  jefe: [2.05, 0, -0.15],
  rack_espia: [-3.85, 0, -3.95],
  moneda: [-2.0, 0, 1.7],
  astro_moneda: [-0.7, 0, 2.05],
  espia_moneda: [-2.95, 0, 2.0],
  cliff_cables: [-4.9, 0, -2.7],
  impresoras: [4.2, 0, 3.2],
  rastreo_mesa: [2.9, 0, -3.2],
  flexo_rastreo: [4.35, 0.75, -4.0],
  corte_rastreo: sobreCable(0.9),
  centro: [0.3, 0, -0.8],
};

// Cámaras de los planos reales, para el banco. f1/f2: dónde se ponen los dos figurantes.
const tomas = [
  { pl: '1 americano cliff+espia lado -8', cam: { a: ['figurante1', 'figurante2'], plano: 'americano', lado: -8 }, f1: 'astro_moneda', f2: 'espia_moneda' },
  { pl: '2 detalle moneda lado 20', cam: { a: 'moneda', plano: 'detalle', lado: 20 }, f1: 'astro_moneda', f2: 'espia_moneda' },
  { pl: '3 conjunto astro_mesa lado -14', cam: { a: 'astro_mesa', plano: 'conjunto', lado: -14, apunta: 0.5 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '3b medio cliff', cam: { a: 'figurante1', plano: 'medio', lado: -14 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '4 detalle reloj', cam: { a: 'reloj', plano: 'detalle' }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '4b impresoras', cam: { a: [4.2, 1.0, 1.9], alto: 2.6, lado: -6, focal: 30 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '5 medio jefe+cliff lado 10', cam: { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 10 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '6 americano cliff+espia lado -10', cam: { a: ['figurante1', 'figurante2'], plano: 'americano', lado: -10 }, f1: 'cliff_cables', f2: 'rack_espia' },
  { pl: '8 primer cliff lado -8', cam: { a: 'figurante1', plano: 'primer', lado: -8 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '10 baja impresoras (dentro de la sala)', cam: { pos: [3.0, 0.9, 4.4], mira: [4.3, 0.8, 1.9], focal: 24, balanceo: -6 }, f1: 'impresoras', f2: 'jefe' },
  { pl: '11 detalle papel_imp', cam: { a: 'papel_imp', plano: 'detalle', lado: 12 }, f1: 'impresoras', f2: 'jefe' },
  { pl: '14 americano rastreo lado 12 (noche)', cam: { a: 'figurante1', plano: 'americano', lado: 12 }, f1: 'rastreo_mesa', f2: 'jefe' },
  { pl: '14b detalle monitor_rastreo (noche)', cam: { a: 'monitor_rastreo', plano: 'detalle' }, f1: 'rastreo_mesa', f2: 'jefe' },
  { pl: '15 primer cliff lado -6 (noche)', cam: { a: 'figurante1', plano: 'primer', lado: -6 }, f1: 'rastreo_mesa', f2: 'jefe' },
];
const figurante = (f, base) => ({ en: f, ...base });

const papel = IMP_X.map((x, i) => ['lab_papel', { en: [x, 0, 1.55], alto: IMP_Y, semilla: i + 1, frente: i % 2 === 1, corto: i % 2 === 0, ancho: 0.3, desvio: 0.29, ...(i === 3 ? { marca: true } : {}), ...(i === 3 ? { id: 'papel_imp' } : {}) }]);

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 168, el: 30, color: [1.0, 0.8, 0.5], fuerza: 1.5, luna: false },
    ambiente: { cielo: [0.52, 0.58, 0.84], suelo: [0.42, 0.38, 0.54] },
    cielo: { arriba: '#2f7be0', medio: '#6fb0f0', horizonte: '#cfe6fb', disco: '#fff4d2', tamDisco: 2.2, halo: 0.3, estrellas: 0 },
    niebla: { color: '#8fb4e6', cerca: 60, lejos: 400 },
    nubes: { luz: '#ffffff', sombra: '#bcc8ee' },
    tarjeta: { dir: 0.5, amb: 1.7 },
    puntuales: 0.55,
    letrero: '#ffffff',
    fondo: { tinte: '#9cbbe6', bruma: 0.3 },
    grado: { exposicion: 1.0, saturacion: 1.2, contraste: 1.08, vineta: 0.2, resplandor: 0.7 },
  },
  cielo: { nubes: 5 },
  fondos: [
    { tipo: 'colinas', distancia: 160, alto: 30, color: '#5f9e5a', semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 16, luces: true, encendidas: 0.45, semilla: 7 },
  ],
  sala: {
    ancho: 12, fondo: 9, alto: ALTO, sombra: true,
    pared: '#1f9bb5', techo: '#dff0ff', zocalo: '#ffd23f', zocaloAlto: 0.16,
    suelo: { tipo: 'baldosa', color: '#f2e3b8', color2: '#a9d3e3', junta: '#7a8fa0', n: 4, metros: 2.4 },
    huecos: [
      { pared: 'fondo', x: 2.35, y: 1.0, ancho: 1.4, alto: 1.4 },
      { pared: 'izq', x: 0.4, y: 1.0, ancho: 1.8, alto: 1.4 },
      { pared: 'der', x: -1.6, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  marcas,
  piezas: [
    ['lab_techo', { en: [0, ALTO, -0.3], id: 'fluorescentes', nx: 3, nz: 2, dx: 3.9, dz: 3.6, luces: 2, fuerza: 1.5 }],

    // --- fondo ---
    ['rack', { en: [-5.4, 0, -4.05], alto: 2.1, color: '#e83a4a', color2: '#4db8ff', semilla: 1 }],
    ['rack', { en: [-4.75, 0, -4.05], alto: 2.1, color: '#ffc628', color2: '#ff4a4a', semilla: 2 }],
    ['lab_hueco', { en: [-3.85, 0, -4.05], id: 'rack_hueco' }],
    ['lab_hueco', { en: [-3.3, 0, 1.7], id: 'hueco_espia', lados: false }],
    ['rack', { en: [-4.25, 0, 1.7], alto: 2.1, color: '#2f63d6', color2: '#49ffa1', semilla: 6 }],
    ['rack', { en: [-2.95, 0, -4.05], alto: 2.1, color: '#f1ead4', semilla: 3, luz: true, colorLuz: '#3dffb0', fuerza: 1.4 }],
    ['rack', { en: [-2.3, 0, -4.05], alto: 2.1, color: '#e83a4a', color2: '#ffd23f', semilla: 4 }],
    ['rack', { en: [-1.65, 0, -4.05], alto: 2.1, color: '#2f63d6', color2: '#49ffa1', semilla: 5 }],
    ['lab_cintas', { en: [-0.75, 0, -4.1], color: '#ff7a1f', semilla: 1 }],
    ['lab_cintas', { en: [0.15, 0, -4.1], color: '#2fbf8c', color2: '#fff6dc', semilla: 2 }],
    ['cartel', { en: [0.35, 2.6, -4.49], tipo: 'pared', texto: 'BERKELEY LAB', ancho: 2.4, altoCartel: 0.55, fondo: '#ffd23f', colorTexto: '#1d2a6b', id: 'cartel_lab' }],
    ['cartel', { en: [-3.85, 2.55, -4.49], tipo: 'pared', texto: 'SALA DE MÁQUINAS', ancho: 2.2, altoCartel: 0.42, fondo: '#e23b3b', colorTexto: '#fff6dc' }],
    ['ventana', { en: [2.35, 1.0, -4.625], ancho: 1.4, alto: 1.4, marco: '#fff6dc', cortinas: '#ff6f91' }],
    ['escritorio', { en: [3.9, 0, -4.07], ancho: 1.6, color: '#f0a23a', patas: '#2f3340' }],
    ['lab_terminal', { en: [3.62, MESA_Y, -4.12], id: 'monitor_rastreo', titulo: 'RASTREO · LÍNEA 23', texto: 'RASTREANDO...', traza: true, luz: true, fuerza: 1.4 }],
    ['lampara_flexo', { en: [4.35, MESA_Y, -4.0], gira: -20, color: '#ffd23f', fuerza: 1.4, alcance: 3.4 }],
    ['reloj_pared', { en: [3.75, 2.05, -4.49], id: 'reloj', radio: 0.36, anda: true, velocidad: 600, hora: 2.5, marco: '#e23b3b' }],
    ['libros', { en: [4.55, MESA_Y, -4.2], n: 4, semilla: 3 }],
    ['archivador', { en: [5.25, 0, -4.18], color: '#4f7fd9' }],
    ['archivador', { en: [5.75, 0, -4.18], color: '#ff7a3a', cajones: 3 }],
    ['caja', { en: [5.5, 1.32, -4.18], tam: [0.5, 0.3, 0.4], tipo: 'carton' }],
    ['silla_oficina', { en: [4.9, 0, -3.3], gira: -35, color: '#d63a4a' }],
    ['maceta', { en: [1.25, 0, -4.15], alto: 1.2, semilla: 3 }],

    // --- pared izquierda ---
    ['ventana', { en: [-6.125, 1.0, 0.4], gira: 90, ancho: 1.8, alto: 1.4, marco: '#fff6dc' }],
    ['pizarra', { en: [-5.99, 0.85, -2.55], gira: 90, pie: false, texto: '75¢?', ancho: 2.0, alto: 1.2 }],
    ['cuadro', { en: [-5.99, 2.0, 2.3], gira: 90, tipo: 'abstracto', ancho: 1.3, alto: 0.9, marco: '#ff6f91', semilla: 4 }],
    ['estanteria', { en: [-5.82, 0, 2.7], gira: 90, ancho: 1.2, alto: 2.0, semilla: 4, color: '#6d7fa8' }],
    ['maceta', { en: [-5.35, 0, 3.75], alto: 1.4, semilla: 2 }],

    // --- centro: el escritorio del astrónomo ---
    ['escritorio', { en: [0.6, 0, -1.2], ancho: 2.4, fondo: 0.8, color: '#ffffff', patas: '#2f3340' }],
    ['lab_terminal', { en: [-0.12, MESA_Y, -1.34], id: 'monitor_a', titulo: 'PROGRAMA A', texto: '1042.50', luz: true, fuerza: 1.1, semilla: 3 }],
    ['lab_terminal', { en: [1.32, MESA_Y, -1.34], id: 'monitor_b', titulo: 'PROGRAMA B', texto: '1041.75', acento: '#ffb347', fondo: '#1a0c02', semilla: 4 }],
    ['lampara_flexo', { en: [0.6, MESA_Y, -1.5], gira: 25, color: '#e23b3b', fuerza: 1.6, alcance: 3.8 }],
    ['libros', { en: [1.75, MESA_Y, -1.05], n: 3, semilla: 8 }],
    ['silla_oficina', { en: [-1.0, 0, -0.5], gira: 35, color: '#2f63d6' }],
    ['papelera', { en: [2.15, 0, -1.3], semilla: 4, color: '#ffd23f' }],
    ['maquina_vending', { en: [5.58, 0, -3.0], gira: -90, texto: 'CAFÉ', color: '#d62f2f' }],

    // --- derecha: puerta, rótulo, mapa y la mesa de las impresoras ---
    ['puerta_oficina', { en: [6.125, 0, -1.6], gira: -90, color: '#ff7a3a', ancho: 0.95 }],
    ['cartel', { en: [5.97, 2.5, -1.6], gira: -90, tipo: 'pared', texto: 'CENTRO DE CÓMPUTO', ancho: 2.0, altoCartel: 0.42, fondo: '#1d2a6b', colorTexto: '#fff6dc' }],
    ['cuadro', { en: [5.99, 1.75, 0.7], gira: -90, tipo: 'mapa', ancho: 1.5, alto: 1.0, marco: '#2f3340' }],
    ['mesa', { en: [4.2, 0, 1.6], id: 'mesa_impresoras', largo: 3.4, ancho: 0.8, alto: IMP_Y, color: '#3b5bdb' }],
    ...IMP_X.map((x, i) => ['impresora', { en: [x, IMP_Y, 1.55], escala: 0.88, color: IMP_COL[i] }]),
    ...papel,
    ['caja', { en: [5.5, 0, 3.4], tam: 0.6, tipo: 'carton', gira: 8 }],
    ['caja', { en: [5.47, 0.6, 3.38], tam: 0.5, tipo: 'carton', gira: -14 }],

    // --- delante: la moneda con su factura, cables por el suelo ---
    ['moneda_gigante', { en: [-2.0, 0, 1.7], id: 'moneda', gira: 12, radio: 0.62 }],
    ['calculadora', { en: [-1.5, 0, 2.0], id: 'factura', gira: 10, texto: '$0.75', color: '#39405a' }],
    ['alfombra', { en: [-1.5, 0.012, 2.6], ancho: 4.4, largo: 3.2, color: '#8a5bd8', borde: '#ffd23f', motivo: '#5a35b0' }],
    ['caja', { en: [-5.2, 0, 3.55], tam: 0.7, tipo: 'carton', gira: 12 }],
    ['caja', { en: [-4.45, 0, 4.0], tam: [0.5, 0.45, 0.6], tipo: 'carton', gira: -20 }],
    ['caja', { en: [-5.2, 0.7, 3.55], tam: [0.5, 0.4, 0.5], tipo: 'carton', gira: 30 }],
    ['papelera', { en: [-3.9, 0, 3.3], semilla: 2, color: '#e83a8a' }],
    ['silla_oficina', { en: [1.6, 0, 3.3], gira: 160, color: '#4db8ff' }],
    ['libros', { en: [-0.2, 0.012, 3.9], n: 4, semilla: 5 }],
    ['libros', { en: [-2.6, 0.012, 4.3], n: 3, semilla: 9 }],
    ['caja', { en: [0.9, 0, 4.1], tam: [0.6, 0.35, 0.45], tipo: 'carton', gira: 25 }],
    ['lab_suelo', { en: [0, 0.003, 8.75], ancho: 12.5, fondo: 8, color2: '#a9d3e3', junta: '#7a8fa0' }],
    ['lab_cables', { en: [0, 0, 0], trazos: [
      [[-2.95, -3.6], [-2.4, -2.6], [-1.0, -2.2], [0.2, -1.7]],
      [[-1.65, -3.6], [-1.2, -2.9], [0.4, -2.5], [1.3, -1.7]],
      [[-4.75, -3.6], [-4.6, -2.4], [-4.9, -1.5]],
      [[-5.4, -3.6], [-5.2, -2.9], [-4.6, -2.8], [-4.0, -3.2], [-3.4, -3.5]],
      [[-4.4, -3.6], [-4.9, -2.9], [-5.5, -2.5]],
      [[-3.2, -3.6], [-3.4, -1.0], [-2.6, 1.0], [-3.8, 3.0]],
      [[0.2, -1.7], [1.0, 0.8], [0.4, 2.4], [1.5, 4.0]],
      [[0.9, -1.0], [1.8, -0.6], [2.9, 0.4], [3.2, 1.3]],
      [[2.4, 1.2], [2.0, 0.2], [1.2, -0.3]],
    ] }],
    ['lab_cable_rastreo', { en: [0, 0, 0], id: 'cable_rastreo', puntos: CABLE }],
    ['regleta', { en: [0.25, 0.01, -1.72] }],
  ],
  banco: {
    centro: marcas.centro, amplitud: 12,
    figurantes: [marcas.astro_mesa, marcas.jefe],
    camaras: tomas.map((t) => t.cam),
    corto: {
      planos: tomas.map((t, i) => ({
        plato: 'banco', de: i, camara: { ...t.cam, empuje: 0 }, desenfoque: 0,
        actores: {
          figurante1: figurante(t.f1, { mira: 'der', pose: 'jarras', expresion: 'neutro' }),
          figurante2: figurante(t.f2, { mira: 'izq', pose: 'saludar', expresion: 'contento' }),
        },
      })),
    },
  },
};
