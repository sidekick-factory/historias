// Plató gimnasio: gimnasio vacío a las cinco de la mañana (plano 21). Ventanales al fondo con el cielo azul oscuro y la
// primera franja naranja; suelo de caucho oscuro, espejos a la derecha, cintas vacías en fila, una sola lámpara encendida
// sobre la plataforma donde el madrugador levanta la barra. El reloj marca las 5:00 en la pared del fondo.
import { tex } from '../motor/src/motor.js';
import '../piezas/gimnasio-barra.js';
import '../piezas/gimnasio-cinta.js';
import '../piezas/gimnasio-banco.js';
import '../piezas/gimnasio-mancuernas.js';
import '../piezas/gimnasio-pesas.js';
import '../piezas/gimnasio-discos.js';
import '../piezas/gimnasio-plataforma.js';
import '../piezas/gimnasio-conducto.js';

const FONDO = -5;        // cara interior de la pared del fondo
const EJE = -5.125;      // eje del muro del fondo (grosor 0,25)
const VENT = [[-4.0, 2.6], [-1.05, 2.1], [3.95, 2.3]];   // [x, ancho] de los ventanales del fondo

export default {
  luz: {
    base: 'amanecer',
    sol: { az: 180, el: 11, color: [1.0, 0.62, 0.36], fuerza: 1.15 },
    ambiente: { cielo: [0.5, 0.52, 0.8], suelo: [0.42, 0.34, 0.42] },
    cielo: { arriba: '#101a4e', medio: '#1d3486', horizonte: '#ff7a3a', disco: '#0e1846', tamDisco: 0.2, halo: 0, estrellas: 0.35 },
    niebla: { color: '#3a4f9a', cerca: 40, lejos: 260 },
    puntuales: 1,
    tarjeta: { dir: 0.5, amb: 1.6 },
    fondo: { tinte: '#2a3a80', bruma: 0.3 },
    grado: { exposicion: 1.05, saturacion: 1.15, contraste: 1.08, vineta: 0.2, resplandor: 0.7 },
  },
  cielo: { nubes: 3 },
  sala: {
    ancho: 12, fondo: 10, alto: 3.9,
    pared: tex.ladrillo({ color: '#4f74b8' }),
    suelo: tex.baldosa({ color: '#272a35' }),
    techo: '#262b44',
    zocalo: '#f2c230', zocaloAlto: 0.22,
    sombra: true,
    huecos: [
      ...VENT.map(([x, ancho]) => ({ pared: 'fondo', x, y: 0.9, ancho, alto: 2.6 })),
      { pared: 'izq', x: 0, y: 0.9, ancho: 2.4, alto: 2.6 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 9, base: -3, color: '#18204e', luces: true, encendidas: 0.3, semilla: 3 },
    { tipo: 'ciudad', distancia: 140, alto: 16, base: -3, color: '#263170', luces: true, encendidas: 0.12, semilla: 8, bruma: 0.3 },
  ],
  marcas: {
    centro: [0, 0, -1.2],
    madrugador: [0, 0, -1.2],
    barra: [0, 2.0, -1.1],
    reloj: [1.65, 2.6, FONDO + 0.01],
  },
  piezas: [
    // pared del fondo: ventanales, reloj y cartel
    ...VENT.map(([x, ancho]) => ['ventana', { en: [x, 0.9, EJE], ancho, alto: 2.6, marco: '#e9ebf0', alfeizar: true, cristal: false }]),
    ['ventana', { en: [-6.125, 0.9, 0], gira: 90, ancho: 2.4, alto: 2.6, marco: '#e9ebf0', cristal: false }],
    ['reloj_pared', { id: 'reloj', en: [1.65, 2.6, FONDO + 0.01], escala: 2, hora: 5.0, anda: false, marco: '#1d2030', color: '#fffdf2' }],
    ['cartel', { id: 'cartel', tipo: 'pared', texto: 'OPEN 5 AM', en: [1.65, 3.5, FONDO + 0.01], ancho: 1.9, altoCartel: 0.46, fondo: '#f2c230', colorTexto: '#1d2030', dosCaras: false }],

    // las cintas vacías, en fila bajo los ventanales (miran al fondo)
    ['gimnasio_cinta', { fila: { desde: [-5.0, 0, -3.75], hasta: [-1.7, 0, -3.75], n: 4 } }],

    // la plataforma, la barra y su lámpara (la única encendida)
    ['gimnasio_plataforma', { id: 'plataforma', en: [0, 0.01, -1.2] }],
    ['gimnasio_barra', { id: 'barra', en: [0, 2.0, -1.1] }],
    ['lampara', { id: 'lampara', tipo: 'techo', en: [0, 3.9, -1.3], alto: 0.8, color: '#f2c230', fuerza: 2.4, alcance: 7.5, colorLuz: '#ffd49a' }],
    ['lampara', { tipo: 'techo', en: [-3.3, 3.9, -2.8], alto: 0.7, color: '#3a3f55', encendida: false, luz: false }],
    ['lampara', { tipo: 'techo', en: [3.3, 3.9, -2.8], alto: 0.7, color: '#3a3f55', encendida: false, luz: false }],
    ['gimnasio_conducto', { en: [4.4, 3.9, -0.5], largo: 7, gira: 90, radio: 0.22, baja: 0.35 }],
    ['gimnasio_conducto', { en: [-4.6, 3.9, -0.5], largo: 7, gira: 90, radio: 0.22, baja: 0.35 }],

    // la derecha: banco de press, espejos y mancuernas
    ['gimnasio_banco', { en: [3.2, 0, -2.4] }],
    ['espejo', { en: [5.99, 2.05, -1.6], gira: -90, ancho: 2.1, alto: 1.9, marco: '#c9ced8' }],
    ['espejo', { en: [5.99, 2.05, 0.75], gira: -90, ancho: 2.1, alto: 1.9, marco: '#c9ced8' }],
    ['gimnasio_mancuernas', { en: [5.62, 0, -1.6], gira: -90 }],
    ['gimnasio_mancuernas', { en: [5.62, 0, 0.75], gira: -90 }],
    ['gimnasio_discos', { en: [1.95, 0, -0.5] }],
    ['maceta', { en: [5.35, 0, -4.4], alto: 1.4, semilla: 2 }],
    ['papelera', { en: [4.9, 0, -4.55] }],

    // la izquierda: banco de vestuario con toalla, máquina de agua, planta
    ['banco_madera', { en: [-5.6, 0, 0], gira: 90, largo: 2.0, color: '#b8854f' }],
    ['caja', { en: [-5.6, 0.46, -0.4], tam: [0.36, 0.06, 0.5], tipo: 'carton', color: '#2fa8c8' }],
    ['maquina_vending', { en: [-5.45, 0, 2.3], gira: 90, color: '#2a64d6', texto: 'WATER', luz: false }],
    ['maceta', { en: [-5.4, 0, -4.45], alto: 1.3, semilla: 5 }],

    // primer término: pesas rusas
    ['gimnasio_pesas', { en: [-1.9, 0, 0.9] }],
    ['gimnasio_pesas', { en: [2.3, 0, 1.4], n: 3, colores: ['#2fa866', '#f2c230', '#2a64d6'] }],
  ],
  banco: {
    centro: [0, 0, -1.2],
    figurantes: [[0, 0, -1.2], [0, 0, 40]],
    camaras: [
      { pos: [0.4, 1.8, 4.8], mira: [0, 1.3, -2.6], focal: 20 },                              // general
      { pos: [1.65, 2.4, -0.3], mira: [1.65, 2.35, -5], focal: 50 },                 // detalle del reloj
      { pos: [0.35, 1.7, 2.35], mira: [0.05, 1.6, -1.2], focal: 40 },                     // medio del madrugador con la barra
      { pos: [3.9, 1.8, 3.6], mira: [-0.6, 1.3, -2.2], focal: 24 },                          // tres cuartos
    ],
  },
};
