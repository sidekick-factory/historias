// Plató «oficina»: la oficina falsa del «SDInet», un rincón del laboratorio (planos 18 y 23). Cartel «SDInet», torres de
// archivos con el sello «ULTRASECRETO», la mesa de la secretaria (que no existe) con su máquina de escribir y su placa, y la
// silla giratoria. Luz `interior_frio` (plano 18) o `amanecer` (plano 23: entra el sol dorado por la ventana del fondo).
import { pieza } from '../motor/src/motor.js';
import '../piezas/oficina-archivos.js';
import '../piezas/oficina-maquina.js';
import '../piezas/oficina-placa.js';
import '../piezas/oficina-garrafa.js';
import '../piezas/oficina-bandeja.js';

const ANCHO = 8, FONDO = 6, ALTO = 3.2;
const ZF = -FONDO / 2;               // cara interior de la pared del fondo
const MESA = [0.5, 0, -1.2];         // centro de la mesa de la secretaria (tablero a 0,75)
const TAB = 0.75;

// plafones fluorescentes del techo (luz fría)
const fluorescente = () => pieza('fluorescente', (p) => {
  p.caja({ tam: [1.3, 0.06, 0.4], en: [0, -0.06, 0], color: '#dfe5ee' });
  p.caja({ tam: [1.2, 0.02, 0.32], en: [0, -0.075, 0], color: '#f4fbff', emite: '#e6f4ff', fuerza: 1.9, tinta: false });
  p.luz({ en: [0, -0.4, 0], color: '#dcecff', fuerza: 1.5, alcance: 7.5 });
}, { tinta: 'edificio' });

// taza de café y bote de lápices para la mesa
const tazaLapices = () => pieza('taza_lapices', (p) => {
  p.cilindro({ radio: 0.045, alto: 0.1, lados: 14, en: [0, 0, 0], color: '#ffffff' });
  p.cilindro({ radio: 0.038, alto: 0.004, lados: 14, en: [0, 0.098, 0], color: '#5b3a29', funde: true });
  p.tubo({ puntos: [[0.045, 0.075, 0], [0.075, 0.06, 0], [0.045, 0.03, 0]], radio: 0.008, lados: 6, color: '#ffffff' });
  p.cilindro({ radio: 0.04, alto: 0.11, lados: 12, en: [0.2, 0, -0.06], color: '#3d7fd9' });
  for (const [dx, c] of [[-0.012, '#ffd23f'], [0.01, '#e23b3b'], [0.0, '#3fbf6a']]) p.caja({ tam: [0.012, 0.17, 0.012], en: [0.2 + dx, 0.03, -0.06 + dx], gira: [dx * 600, 0, dx * 900], color: c });
});

// rayo de sol dorado que entra por la ventana (oculto en reposo; lo enciende el plano 23)
const rayo = () => pieza('rayo_sol', (p) => {
  p.extrusion({ forma: [[-0.65, 1.45], [0.65, 1.45], [0.9, -0.95], [-1.6, -0.95]], fondo: 0.02, gira: [0, 0, 0], en: [0, 0, 0], cristal: 0.16, color: '#ffe2a0', emite: '#ffcf6a', fuerza: 0.6, tinta: false, sombra: false });
}, { tinta: 'suelo' });

export default {
  luz: 'interior_frio',
  cielo: { nubes: 4 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'enlucido', color: '#f0d9a2' },
    suelo: { tipo: 'baldosa', color: '#cdd3de', color2: '#a9b3c5', junta: '#7d879c', n: 4, metros: 1.2 },
    techo: '#e6eaf1',
    zocalo: { tipo: 'madera', color: '#8a5a3a' }, zocaloAlto: 0.95,
    huecos: [
      { pared: 'fondo', x: 2.95, y: 0.95, ancho: 1.4, alto: 1.5 },
      { pared: 'der', x: 0.9, y: 0, ancho: 0.92, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 120, alto: 26, base: -6, color: '#5f9a5a', semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 14, base: -3, semilla: 2 },
  ],
  marcas: {
    secretaria: [0.25, 0, -1.95],                     // tras su mesa, junto a la silla
    astro: [-1.0, 0, -0.2],                           // delante, entre los archivos y la mesa
    archivos: [-2.1, 0, -1.3],                        // delante de las torres de carpetas
    carta: [-0.45, 1.12, -0.25],                      // delante de la mesa, a la altura de la mano (detalle del plano 23)
    silla: [1.05, 0, -1.95],
    mesa: [MESA[0], TAB, MESA[2]],
    placa: [0.25, TAB + 0.06, -0.82],
    ventana: [2.95, 1.7, ZF],
    centro: [0, 0, -1.3],
  },
  piezas: [
    // la pared del fondo: el cartel y la bandera
    ['cartel', { tipo: 'pared', texto: 'SDInet', en: [0.4, 2.5, ZF + 0.012], ancho: 2.4, altoCartel: 0.72, fondo: '#1d3a8a', colorTexto: '#ffffff', id: 'cartel_sdinet' }],
    ['cartel', { tipo: 'pared', texto: 'PROYECTO DE DEFENSA ESTRATÉGICA', en: [0.4, 2.02, ZF + 0.012], ancho: 2.4, altoCartel: 0.2, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['estandarte', { en: [-0.72, 0, ZF + 0.35], mastil: true, escala: 0.72, color: '#2456c8', color2: '#ffffff', emblema: 'estrella' }],
    ['cuadro', { en: [1.75, 2.05, ZF + 0.012], ancho: 0.9, alto: 0.62, tipo: 'mapa', marco: '#3a3d4a', semilla: 2 }],
    ['reloj_pared', { en: [2.95, 2.82, ZF + 0.012], radio: 0.22, hora: 6.4, anda: false }],
    ['ventana', { en: [2.95, 0.95, ZF - 0.125], ancho: 1.4, alto: 1.5, cortinas: '#3d7fd9' }],
    // los archivos ULTRASECRETOS (izquierda)
    ['oficina_archivos', { en: [-3.55, 0, ZF + 0.32], alto: 2.5, semilla: 1, gira: 4 }],
    ['oficina_archivos', { en: [-2.82, 0, ZF + 0.3], alto: 1.85, semilla: 2, gira: -3 }],
    ['oficina_archivos', { en: [-2.08, 0, ZF + 0.32], alto: 2.5, semilla: 3, gira: 2, id: 'archivos' }],
    ['oficina_archivos', { en: [-1.38, 0, ZF + 0.3], alto: 1.35, semilla: 4, gira: -5 }],
    ['oficina_archivos', { en: [-3.25, 0, -1.85], alto: 1.2, semilla: 5, gira: 8 }],
    ['oficina_archivos', { en: [-2.45, 0, -1.9], alto: 1.0, semilla: 6, gira: -6 }],
    ['caja', { en: [-3.4, 0, -0.6], tam: [0.6, 0.42, 0.45], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-3.35, 0.42, -0.62], tam: [0.5, 0.36, 0.4], tipo: 'carton', gira: -6 }],
    // la mesa de la secretaria
    ['alfombra', { en: [0.5, 0.012, -1.4], ancho: 3.0, largo: 2.4, color: '#2b4aa8', borde: '#f2c230', motivo: '#3d63c9' }],
    ['escritorio', { en: MESA, gira: 180, ancho: 1.6, fondo: 0.8, color: '#a8743f', id: 'mesa_secretaria' }],
    ['oficina_maquina', { en: [0.85, TAB, -1.18], gira: -12, id: 'maquina' }],
    ['oficina_placa', { en: [0.25, TAB, -0.9], id: 'placa' }],
    ['oficina_bandeja', { en: [1.12, TAB, -0.95], gira: -8 }],
    ['lampara', { tipo: 'mesa', en: [-0.12, TAB, -1.4], color: '#2f7d5b', fuerza: 1.1, alcance: 3 }],
    [tazaLapices, { en: [-0.05, TAB, -1.0] }],
    ['silla_oficina', { en: [1.05, 0, -1.95], id: 'silla' }],
    ['papelera', { en: [-0.55, 0, -1.55], semilla: 2 }],
    // la derecha: archivadores, ventana, planta, fuente de agua, puerta
    ['archivador', { en: [1.45, 0, ZF + 0.31], color: '#8f9bb0' }],
    ['archivador', { en: [1.95, 0, ZF + 0.31], color: '#8f9bb0', cajones: 3 }],
    ['planta', { en: [1.45, 1.32, ZF + 0.32], alto: 0.55, semilla: 3 }],
    ['libros', { en: [1.95, 1.32, ZF + 0.3], n: 4, semilla: 2 }],
    ['maceta', { en: [3.62, 0, ZF + 0.45], alto: 1.4, semilla: 4 }],
    ['oficina_garrafa', { en: [3.55, 0, -1.25], gira: -90 }],
    ['puerta_oficina', { en: [ANCHO / 2 + 0.125, 0, 0.9], gira: -90, color: '#7fa6d6' }],
    ['cartel', { tipo: 'pared', texto: 'ACCESO\nRESTRINGIDO', en: [ANCHO / 2 - 0.012, 1.55, -0.05], gira: -90, ancho: 0.6, altoCartel: 0.36, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['planta', { en: [3.3, 0, 1.4], alto: 1.25, semilla: 6 }],
    // techo
    [fluorescente, { en: [-1.6, ALTO, -1.2] }],
    [fluorescente, { en: [1.6, ALTO, -1.2] }],
    // el sol del plano 23 (oculto en reposo)
    [rayo, { en: [2.95, 0.95, ZF + 0.9], gira: [0, 0, 0], id: 'rayo_sol' }],
  ],
  montar(plato) {
    plato.piezas.rayo_sol.visible = false;   // el reposo se apunta después de montar: queda oculto
  },
  banco: {
    centro: [0, 0, -1.3],
    amplitud: 6,
    figurantes: [[0.25, 0, -1.95], [-1.0, 0, -0.2]],
    camaras: [
      { a: [-1.0, 1.5, -1.6], alto: 4.6, lado: 12, altura: 6, focal: 28 },               // plano 18: general de archivos y oficina
      { a: 'figurante1', plano: 'medio', lado: 6, focal: 45 },                           // plano 18: medio de la secretaria
      { a: [-0.45, 1.12, -0.25], plano: 'detalle', lado: -8, altura: 4, focal: 50 },     // plano 23: detalle de la carta
      { a: 'silla', plano: 'entero', lado: -10, altura: 8, focal: 40 },                  // plano 23: la silla vacía
    ],
  },
};
