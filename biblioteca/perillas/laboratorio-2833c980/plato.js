// Plató «laboratorio»: sala de computadoras de un laboratorio de los ochenta (12 × 9 m, alto 3,4).
// Planos 1, 2, 3, 4, 7, 9, 12 (luz del plató: interior_frio retocada de día; los planos de día NO deben poner `luz`)
// y 13, 15 (`luz: 'noche'`: los fluorescentes del techo se apagan solos y quedan los charcos de pantallas y flexo).
//
// Mapa (la cámara mira desde +Z): al fondo (z ≈ −4) cinco racks con un hueco para el espía, dos unidades de cinta, la
// ventana del fondo y la mesa del rastreo con el reloj encima; en medio, el escritorio del astrónomo (dos terminales y
// flexo); a la izquierda, la ventana lateral, la pizarra y la mesa del monitor fantasma; a la derecha, la puerta de entrada
// y la mesa larga de las impresoras (delante, con su papel continuo hasta el suelo); delante a la izquierda, la moneda.
import '../piezas/laboratorio-terminal.js';
import '../piezas/laboratorio-moneda.js';
import '../piezas/laboratorio-papel.js';
import '../piezas/laboratorio-cintas.js';
import '../piezas/laboratorio-techo.js';
import '../piezas/laboratorio-cables.js';

const ALTO = 3.4;
const MESA_Y = 0.75;          // tablero de los escritorios
const IMP_Y = 0.78;           // tablero de la mesa de impresoras
const IMP_X = [1.95, 2.57, 3.19, 3.81, 4.43, 5.05];   // las seis impresoras

const marcas = {
  entrada: [5.3, 0, -1.6],         // junto a la puerta (pared derecha)
  astro_mesa: [0.6, 0, -0.3],      // delante de los dos monitores (monitor_a a su izquierda, monitor_b a su derecha)
  jefe: [2.05, 0, -0.15],          // a la derecha del astrónomo, junto a su mesa
  rack_espia: [-3.85, 0, -3.95],   // en el hueco entre el 2.º y el 3.er rack
  moneda: [-2.0, 0, 1.7],          // la moneda gigante (de canto en el suelo)
  astro_moneda: [-1.1, 0, 1.95],   // agachado junto a la moneda, a su derecha
  fantasma_mesa: [-3.75, 0, 0.25], // delante y a la derecha del monitor fantasma (para verlo por encima del hombro)
  impresoras: [3.4, 0, 3.35],      // delante de la mesa de impresoras (pasado el papel del suelo)
  bajo_mesa: [0.2, 0, -0.68],      // pegado al canto del escritorio del astrónomo, debajo del tablero
  rastreo_mesa: [2.9, 0, -3.2],    // a la izquierda del monitor del rastreo, con el reloj y la ventana detrás
  centro: [0.3, 0, -0.8],
};

const papel = IMP_X.map((x, i) => ['laboratorio_papel', { en: [x, 0, 2.0], alto: IMP_Y, entra: 0.27, salida: 0.22, pliegues: 9 + ((i * 7) % 10), derrame: 1 + ((i * 2) % 3), semilla: i + 1 }]);

// Las cámaras de los planos reales (para el banco). Con cada una, dónde ponen los figurantes (1: el astrónomo; 2: el otro).
const tomas = [
  { pl: '1 conjunto bajo astro+espía', cam: { pos: [-0.9, 0.55, 6.2], mira: [-2.4, 1.0, -0.6], focal: 30 }, f1: ['astro_moneda', { agachado: true }], f2: 'rack_espia' },
  { pl: '2 detalle moneda', cam: { a: 'moneda', plano: 'detalle', lado: 20 }, f1: ['astro_moneda', { agachado: true }], f2: 'rack_espia' },
  { pl: '3 general lado -15', cam: { pos: [-2.2, 2.5, 7.8], mira: [0.9, 0.9, -1.6], focal: 20 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '3b americano astro+jefe', cam: { a: ['figurante1', 'figurante2'], plano: 'americano' }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '4 medio astro_mesa lado 10', cam: { a: 'figurante1', plano: 'medio', lado: 10 }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '4b detalle monitor_b', cam: { a: 'monitor_b', plano: 'detalle' }, f1: 'astro_mesa', f2: 'jefe' },
  { pl: '7 medio sobre el hombro al fantasma', cam: { pos: [-4.3, 1.6, 2.3], mira: [-4.6, 1.0, -1.0], focal: 30 }, f1: 'fantasma_mesa', f2: 'rack_espia' },
  { pl: '12 general lateral impresoras', cam: { pos: [1.4, 1.7, 6.4], mira: [3.5, 0.75, 1.9], focal: 24 }, f1: 'impresoras', f2: 'jefe' },
  { pl: '13 entero bajo bajo_mesa (noche)', cam: { a: 'figurante1', plano: 'entero', altura: -4 }, f1: ['bajo_mesa', { agachado: true }], f2: 'rack_espia' },
  { pl: '15 medio astro+reloj (noche)', cam: { a: [3.3, 1.3, -3.6], alto: 2.5, lado: 0, focal: 40 }, f1: 'rastreo_mesa', f2: 'rack_espia' },
  { pl: '15b detalle monitor_rastreo', cam: { a: 'monitor_rastreo', plano: 'detalle' }, f1: 'rastreo_mesa', f2: 'rack_espia' },
];
const figurante = (f, base) => { const [en, extra] = Array.isArray(f) ? f : [f, {}]; return { en, ...base, ...extra }; };

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 30, el: 55, fuerza: 0.55, luna: false },
    cielo: { arriba: '#2f7be0', medio: '#6fb0f0', horizonte: '#cfe6fb', disco: '#fff4d2', tamDisco: 2.2, halo: 0.3, estrellas: 0 },
    niebla: { color: '#8fb4e6', cerca: 60, lejos: 400 },
    fondo: { tinte: '#9cbbe6', bruma: 0.3 },
  },
  cielo: { nubes: 5 },
  fondos: [
    { tipo: 'colinas', distancia: 160, alto: 30, color: '#5f9e5a', semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 16, luces: true, encendidas: 0.45, semilla: 7 },
  ],
  sala: {
    ancho: 12, fondo: 9, alto: ALTO,
    pared: '#1f7388', techo: '#d9dee6', zocalo: '#0f4452', zocaloAlto: 0.18,
    suelo: { tipo: 'baldosa', color: '#e3e8ee', color2: '#c7d0dc', junta: '#8e97a8', n: 4, metros: 2.4 },
    huecos: [
      { pared: 'fondo', x: 2.35, y: 1.0, ancho: 1.4, alto: 1.4 },
      { pared: 'izq', x: 0.4, y: 1.0, ancho: 1.8, alto: 1.4 },
      { pared: 'der', x: -1.6, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  marcas,
  piezas: [
    // --- techo ---
    ['laboratorio_techo', { en: [0, ALTO, -0.3], id: 'fluorescentes', nx: 3, nz: 2, dx: 3.9, dz: 3.6, luces: 2, fuerza: 1.5 }],

    // --- fondo: racks, cintas, ventana, mesa del rastreo ---
    ['rack', { en: [-5.4, 0, -4.05], alto: 2.1, color: '#e4dfcf', color2: '#4db8ff', semilla: 1 }],
    ['rack', { en: [-4.75, 0, -4.05], alto: 2.1, color: '#2f4fa8', semilla: 2 }],
    ['rack', { en: [-2.95, 0, -4.05], alto: 2.1, color: '#e4dfcf', semilla: 3, luz: true, colorLuz: '#3dffb0', fuerza: 1.4 }],
    ['rack', { en: [-2.3, 0, -4.05], alto: 2.1, color: '#2f4fa8', semilla: 4 }],
    ['rack', { en: [-1.65, 0, -4.05], alto: 2.1, color: '#e4dfcf', semilla: 5 }],
    ['laboratorio_cintas', { en: [-0.75, 0, -4.12], semilla: 1 }],
    ['laboratorio_cintas', { en: [0.15, 0, -4.12], semilla: 2, color2: '#d63a4a' }],
    ['ventana', { en: [2.35, 1.0, -4.625], ancho: 1.4, alto: 1.4 }],
    ['escritorio', { en: [3.9, 0, -4.07], ancho: 1.6, color: '#b9c4cf', patas: '#2f3340' }],
    ['laboratorio_terminal', { en: [3.65, MESA_Y, -4.12], id: 'monitor_rastreo', titulo: 'RASTREO · LINEA 23', texto: 'RASTREANDO...', luz: true, fuerza: 1.4 }],
    ['laboratorio_terminal', { en: [3.65, MESA_Y, -4.115], id: 'monitor_cortado', titulo: 'RASTREO · LINEA 23', texto: 'DESCONECTADO', acento: '#ff4a4a', fondo: '#2a0308' }],
    ['reloj_pared', { en: [3.75, 2.1, -4.49], id: 'reloj', radio: 0.36, anda: true, velocidad: 600, hora: 2.5, marco: '#e23b3b' }],
    ['libros', { en: [4.45, MESA_Y, -4.15], n: 4, semilla: 3 }],
    ['archivador', { en: [5.25, 0, -4.18], color: '#4f7fd9' }],
    ['archivador', { en: [5.75, 0, -4.18], color: '#4f7fd9', cajones: 3 }],
    ['caja', { en: [5.5, 1.32, -4.18], tam: [0.5, 0.3, 0.4], tipo: 'carton' }],
    ['silla_oficina', { en: [4.85, 0, -3.4], gira: -35, color: '#d63a4a' }],

    // --- pared izquierda: ventana, pizarra, mesa del monitor fantasma ---
    ['ventana', { en: [-6.125, 1.0, 0.4], gira: 90, ancho: 1.8, alto: 1.4 }],
    ['pizarra', { en: [-5.99, 0.85, -2.55], gira: 90, pie: false, texto: '¿75¢?', ancho: 2.0, alto: 1.2 }],
    ['escritorio', { en: [-4.8, 0, -0.95], ancho: 1.4, color: '#b9c4cf', patas: '#2f3340', cajones: false }],
    ['laboratorio_terminal', { en: [-4.85, MESA_Y, -1.02], id: 'monitor_fantasma', titulo: 'SESION ACTIVA', texto: 'USUARIO: ???\n9 s', luz: true, fuerza: 1.3 }],
    ['libros', { en: [-5.35, MESA_Y, -1.05], n: 3, semilla: 5 }],
    ['silla_oficina', { en: [-5.45, 0, -0.2], gira: 40, color: '#2f63d6' }],
    ['papelera', { en: [-3.85, 0, -1.25], semilla: 2 }],
    ['estanteria', { en: [-5.82, 0, 2.7], gira: 90, ancho: 1.2, alto: 2.0, semilla: 4, color: '#6d7fa8' }],
    ['maceta', { en: [-5.35, 0, 3.75], alto: 1.4, semilla: 2 }],

    // --- centro: el escritorio del astrónomo ---
    ['escritorio', { en: [0.6, 0, -1.2], ancho: 2.4, fondo: 0.8, color: '#c9d2dc', patas: '#2f3340' }],
    ['laboratorio_terminal', { en: [-0.12, MESA_Y, -1.32], id: 'monitor_a', titulo: 'PROGRAMA A', texto: '1042.50', luz: true, fuerza: 1.1 }],
    ['laboratorio_terminal', { en: [1.32, MESA_Y, -1.32], id: 'monitor_b', titulo: 'PROGRAMA B', texto: '1041.75' }],
    ['lampara_flexo', { en: [-0.6, MESA_Y, -1.42], gira: 25, fuerza: 1.6, alcance: 3.8 }],
    ['libros', { en: [1.7, MESA_Y, -1.05], n: 3, semilla: 8 }],
    ['silla_oficina', { en: [-1.0, 0, -0.5], gira: 35, color: '#2f63d6' }],
    ['papelera', { en: [2.1, 0, -1.2], semilla: 4 }],
    ['maquina_vending', { en: [5.58, 0, -3.0], gira: -90, texto: 'CAFÉ', color: '#d62f2f' }],

    // --- derecha: puerta, rótulo, mapa y la mesa de las impresoras ---
    ['puerta_oficina', { en: [6.125, 0, -1.6], gira: -90, color: '#e9edf2', ancho: 0.95 }],
    ['cartel', { en: [5.97, 2.55, -1.6], gira: -90, tipo: 'pared', texto: 'CENTRO DE CÓMPUTO', ancho: 2.0, altoCartel: 0.42, fondo: '#1d2a6b', colorTexto: '#fff6dc' }],
    ['cuadro', { en: [5.99, 1.75, 0.7], gira: -90, tipo: 'mapa', ancho: 1.5, alto: 1.0, marco: '#2f3340' }],
    ['mesa', { en: [3.5, 0, 1.6], id: 'mesa_impresoras', largo: 3.7, ancho: 0.8, alto: IMP_Y, color: '#9fb0c4' }],
    ...IMP_X.map((x) => ['impresora', { en: [x, IMP_Y, 1.55], color: '#ddd3b6' }]),
    ...papel,
    ['caja', { en: [5.65, 0, 2.55], tam: 0.6, tipo: 'carton', gira: 8 }],
    ['caja', { en: [5.62, 0.6, 2.52], tam: 0.5, tipo: 'carton', gira: -14 }],

    // --- delante: la moneda, cables por el suelo ---
    ['laboratorio_moneda', { en: [-2.0, 0, 1.7], id: 'moneda', gira: 12 }],
    ['laboratorio_cables', { en: [0, 0, 0], trazos: [
      [[-2.95, -3.6], [-2.4, -2.6], [-1.0, -2.2], [0.2, -1.7]],
      [[-1.65, -3.6], [-1.2, -2.9], [0.4, -2.5], [1.3, -1.7]],
      [[-4.75, -3.6], [-4.6, -2.4], [-4.9, -1.5]],
      [[0.9, -1.0], [1.8, -0.6], [2.9, 0.4], [3.2, 1.3]],
    ] }],
    ['regleta', { en: [0.25, 0.01, -1.72] }],
  ],
  montar(plato) {
    // el monitor de «DESCONECTADO» está en el sitio del de «RASTREANDO...» y en reposo no se ve
    const c = plato.piezas.monitor_cortado; if (c) c.visible = false;
  },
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
