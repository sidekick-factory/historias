// Plató «lab»: laboratorio de computadoras de Berkeley (9 × 7 m, alto 3,4). Luz, sala y ánimo tomados del plató «lab» de la
// biblioteca (plato-lab-8944c65fcc: paredes saturadas, ventana con cielo, pilotos de racks); piezas y plano propios.
// Se usa con dia, atardecer, noche, amanecer e interior_frio (cada plano trae su luz). Pared del fondo (z = -3.5), de izquierda
// a derecha: ventana con mesa_astro delante · teles · 3 racks (reloj encima) · archivadores y cartel BUSCADO.
import '../piezas/lab-tele.js';
import '../piezas/lab-recibo.js';
import '../piezas/lab-cartel_buscado.js';
import '../piezas/lab-teclado.js';
import '../piezas/lab-terminales.js';
import '../piezas/lab-pila.js';
import '../piezas/lab-cable_rastreo.js';
import '../piezas/lab-fluor.js';

const MESA = 0.75;
const TX = (i) => 0.2 + (i - 4.5) * 0.32;   // x de la terminal i (0..9) de la mesa de terminales

const marcas = {
  astro: [-1.0, 0, 0.6],
  intruso: [1.5, 0, -0.5],
  mesa_astro: [-2.8, 0, -2.2],
  mesa_terminales: [0.2, 0, -1.5],
  pila: [-3.2, 0, 1.0],
  impresora_m: [3.2, 0, -1.2],
  pizarra_tv: [0, 0, -3.2],
  // extras
  astro_cartel: [3.6, 0, 0.5],          // delante del cartel BUSCADO (pared del fondo, x 3,95)
  silla_m: [-4.05, 0, -1.95],
  terminal_login_m: [TX(5), MESA, -1.58],
  terminal_off_m: [TX(2), MESA, -1.58],
  puerta_m: [4.4, 0, 1.8],
  centro: [0.2, 0, -0.8],
};

const camaras = [
  { pos: [0.4, 1.5, 6.6], mira: [0.2, 1.0, -2.5], focal: 24 },                                  // general desde +Z
  { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 10, focal: 35 },                   // 1
  { a: 'moneda', plano: 'primer', lado: -12 },                                                    // 2
  { a: 'figurante1', plano: 'conjunto', lado: -8 },                                               // 3
  { a: 'reloj', plano: 'medio' },                                                                 // 4
  { a: 'rack2', plano: 'medio' },                                                                 // 4b
  { a: 'recibo', plano: 'medio', balanceo: 4 },                                                   // 5
  { a: ['silla_vacia', 'pc_astro'], plano: 'medio' },                                                           // 6
  { a: 'figurante1', plano: 'entero', lado: -15 },                                                // 8
  { a: 'mesa_terminales', plano: 'conjunto', desplaza: [0, -0.05] },                              // 9
  { a: 'impresora', plano: 'medio', lado: 15 },                                                   // 10
  { a: 'figurante1', plano: 'medio', balanceo: -5 },                                              // 13 / 17
  { a: 'tele_uso', plano: 'medio' },                                                              // 18
  { a: 'tele_cobro', plano: 'medio', lado: -6 },                                                  // 19
  { a: 'tele_cobro', plano: 'primer', desplaza: [-0.1, 0] },                                      // 20
  { a: 'figurante1', plano: 'medio', lado: 8 },                                                   // 22
];

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  fondos: [
    { tipo: 'colinas', distancia: 160, alto: 30, color: '#5f9e5a', semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 16, luces: true, encendidas: 0.45, semilla: 7 },
  ],
  sala: {
    ancho: 9, fondo: 7, alto: 3.4, sombra: true,
    pared: '#3b8d96', techo: '#f1f5fa', zocalo: '#e8dfc4', zocaloAlto: 0.14,
    suelo: { tipo: 'baldosa', color: '#e9e4d2', color2: '#9fc7d6', junta: '#6f8596', n: 4, metros: 2.4 },
    huecos: [
      { pared: 'fondo', x: -2.8, y: 1.2, ancho: 1.8, alto: 1.5 },
      { pared: 'izq', x: 0.4, y: 1.0, ancho: 1.6, alto: 1.4 },
      { pared: 'der', x: 1.8, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  marcas,
  piezas: [
    // --- techo ---
    ...[-2.2, 0.2, 2.6].flatMap((x) => [-2.3, 0.3, 2.3].map((z) => ['lab_fluor', { en: [x, 3.4, z] }])),

    ['lab_bandeja', { en: [0, 3.4, -1.1], largo: 8.6 }],
    ['lab_bandeja', { en: [0, 3.4, 1.35], largo: 8.6 }],

    // --- pared del fondo: ventana, mesa del astrónomo, moneda ---
    ['ventana', { en: [-2.8, 1.2, -3.5], ancho: 1.8, alto: 1.5, marco: '#fff6dc', cortinas: '#e0457b' }],
    ['escritorio', { id: 'mesa_astro', en: [-2.8, 0, -2.2], ancho: 1.8, fondo: 0.75, color: '#f4f1e6', patas: '#2f3340' }],
    ['ordenador', { id: 'pc_astro', en: [-3.3, MESA, -2.4], torre: false, teclado: false, pantalla: 'codigo', luz: true, fuerza: 1.1, semilla: 4 }],
    ['lab_teclado', { id: 'teclado_astro', en: [-3.3, MESA, -2.1], color: '#343846' }],
    ['moneda_gigante', { id: 'moneda', en: [-2.35, MESA, -2.35], radio: 0.4, simbolo: '¢', gira: 10 }],
    ['lampara_flexo', { en: [-3.62, MESA, -2.3], gira: 25, color: '#ffd23f', fuerza: 1.4 }],
    ['libros', { en: [-2.1, MESA, -2.0], n: 3, semilla: 8 }],
    ['silla_oficina', { id: 'silla_vacia', en: [-4.05, 0, -1.95], gira: 100, color: '#ff4f6d' }],
    ['papelera', { en: [-3.95, 0, -2.75], semilla: 3, color: '#5d6578' }],

    // --- pared del fondo: letrero, teles, mesa baja ---
    ['cartel', { en: [-0.3, 3.0, -3.49], tipo: 'pared', texto: 'COMPUTACIÓN · BERKELEY', ancho: 1.9, altoCartel: 0.3, fondo: '#ffd23f', colorTexto: '#1d2a6b', id: 'cartel_lab' }],
    ['lab_tele', { id: 'tele_uso', tipo: 'uso', ancho: 1.2, en: [-1.0, 1.5, -3.49], luz: true }],
    ['lab_tele', { id: 'tele_cobro', tipo: 'cobro', ancho: 1.2, en: [0.3, 1.5, -3.49], luz: true }],
    ['mesa_simple', { en: [-0.35, 0, -3.1], ancho: 1.9, fondo: 0.6, color: '#d9d2bd' }],
    ['libros', { en: [-0.9, MESA, -3.1], n: 4, semilla: 2 }],
    ['caja', { en: [0.2, MESA, -3.1], tam: [0.4, 0.28, 0.32], tipo: 'carton', gira: 12 }],
    ['planta', { en: [-1.55, 0, -3.2], semilla: 5, alto: 1.3 }],

    // --- racks y reloj ---
    ['rack', { id: 'rack1', en: [1.2, 0, -3.1], alto: 2.05, color: '#394b6e', color2: '#4db8ff', semilla: 1 }],
    ['rack', { id: 'rack2', en: [2.0, 0, -3.1], alto: 2.05, color: '#8a2e3c', color2: '#ffd23f', semilla: 2, luz: true, colorLuz: '#3dffb0', fuerza: 1.3 }],
    ['rack', { id: 'rack3', en: [2.8, 0, -3.1], alto: 2.05, color: '#2b2f3c', color2: '#49ffa1', semilla: 3 }],
    ['reloj_pared', { id: 'reloj', en: [2.0, 2.75, -3.49], radio: 0.36, anda: true, velocidad: 600, hora: 2.5, marco: '#e23b3b' }],

    // --- esquina derecha del fondo: archivadores, cartel BUSCADO ---
    ['archivador', { en: [3.75, 0, -3.2], color: '#4f7fd9' }],
    ['archivador', { en: [4.25, 0, -3.2], color: '#d9534f', cajones: 3 }],
    ['lab_cartel_buscado', { id: 'cartel_buscado', en: [3.95, 2.2, -3.49], ancho: 0.9 }],

    // --- mesa de la impresora ---
    ['mesa_simple', { id: 'mesa_impresora', en: [3.2, 0, -1.2], ancho: 1.2, fondo: 0.8, color: '#3b5bdb' }],
    ['impresora', { id: 'impresora', en: [3.2, MESA, -1.25], escala: 1.15, color: '#f1efe6' }],
    ['lab_recibo', { id: 'recibo', en: [3.2, MESA, -1.25] }],
    ['papelera', { en: [4.0, 0, -0.75], semilla: 6, color: '#ffd23f' }],
    ['caja', { en: [2.55, MESA, -1.05], tam: [0.3, 0.2, 0.25], tipo: 'carton', gira: -10 }],
    ['maquina_vending', { en: [4.05, 0, -2.5], gira: -90, texto: 'CAFÉ', color: '#d62f2f' }],

    // --- mesa de terminales y cables ---
    ['lab_terminales', { id: 'terminales', en: [0.2, 0, -1.5] }],
    ['lab_cable_rastreo', { id: 'cable_rastreo' }],
    ['regleta', { en: [-1.7, 0.01, -0.9] }],

    // --- pared izquierda ---
    ['ventana', { en: [-4.5, 1.0, 0.4], gira: 90, ancho: 1.6, alto: 1.4, marco: '#fff6dc' }],
    ['pizarra', { en: [-4.49, 0.85, -1.5], gira: 90, pie: false, texto: '75¢ ?', ancho: 1.6, alto: 1.1 }],
    ['estanteria', { en: [-4.34, 0, 2.3], gira: 90, ancho: 1.2, alto: 2.0, semilla: 4, color: '#6d7fa8' }],
    ['planta', { en: [-4.1, 0, 3.0], semilla: 2, alto: 1.4 }],
    ['lab_pila', { id: 'pila', en: [-3.2, 0, 1.0], gira: 15 }],

    // --- pared derecha ---
    ['puerta_oficina', { en: [4.5, 0, 1.8], gira: -90, color: '#ff7a3a', ancho: 0.95 }],
    ['cartel', { en: [4.49, 2.45, 1.8], gira: -90, tipo: 'pared', texto: 'SALIDA', ancho: 1.2, altoCartel: 0.34, fondo: '#1f8a4c', colorTexto: '#ffffff' }],
    ['cuadro', { en: [4.49, 1.9, -0.1], gira: -90, tipo: 'mapa', ancho: 1.5, alto: 1.0, marco: '#2f3340' }],

    // --- suelo y primer término ---
    ['alfombra', { en: [-0.4, 0.012, 2.0], ancho: 3.8, largo: 3.2, color: '#1f3a73', borde: '#ffd23f', motivo: '#2e55a8' }],
    ['caja', { en: [-4.1, 0, 3.0], tam: [0.5, 0.4, 0.5], tipo: 'carton', gira: 20 }],
    ['caja', { en: [2.3, 0, 2.6], tam: 0.6, tipo: 'carton', gira: -18 }],
    ['caja', { en: [2.35, 0.6, 2.58], tam: [0.45, 0.35, 0.4], tipo: 'carton', gira: 25 }],
    ['papelera', { en: [3.9, 0, 2.9], semilla: 2, color: '#e83a8a' }],
    ['silla_oficina', { en: [1.9, 0, 1.4], gira: -150, color: '#2f63d6' }],
    ['libros', { en: [1.0, 0.03, 2.9], n: 4, semilla: 9 }],
    ['caja', { en: [-1.6, 0.03, 3.0], tam: [0.55, 0.4, 0.45], tipo: 'carton', gira: 14 }],
    ['planta', { en: [-2.4, 0, 3.1], semilla: 7, alto: 1.2 }],
  ],
  montar(plato) {
    const gem = (id, pos, o) => {
      const g = plato.pon(['ordenador', { id, en: pos, torre: false, teclado: false, ancho: 0.3, ...o }]);
      g.visible = false;   // ocultos por defecto (el reposo se apunta después de montar)
      return g;
    };
    gem('terminal_login', [TX(5), MESA, -1.58], { pantalla: 'texto', texto: 'LOGIN', acento: '#39ff6a', fondo: '#032a10', luz: true, fuerza: 1.2, colorLuz: '#7dffa0', semilla: 21 });
    gem('terminal_off', [TX(2), MESA, -1.58], { pantalla: 'texto', texto: 'DESCONECTADO', acento: '#ff5d6c', fondo: '#2a0508', semilla: 22 });
  },
  banco: { centro: marcas.centro, amplitud: 8, figurantes: [marcas.astro, marcas.intruso], camaras },
};
