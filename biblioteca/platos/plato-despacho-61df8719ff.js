// El despacho del alcalde de Köpenick (Berlín, 1906): sala de ayuntamiento prusiano, verde bosque y caoba, atardecer por la ventana.
// Cámara en +Z mirando al fondo (−Z). Planos 10, 11, 12 y 13.
import '../piezas/despacho-kaiser.js';
import '../piezas/despacho-bandera.js';
import '../piezas/despacho-telefono.js';
import '../piezas/despacho-escritorio.js';
import '../piezas/despacho-friso.js';
import '../piezas/despacho-estufa.js';
import '../piezas/despacho-globo.js';
import '../piezas/despacho-prolongacion.js';
import reparto from '../reparto.js';

const marcas = {
  alcalde: [-1.3, 0, -1.4],
  tesorero: [1.5, 0, -1.2],
  zapa: [0.2, 0, 1.0],
  sol_izq: [-2.4, 0, 0.6],
  sol_der: [2.4, 0, 0.6],
  tel: [0, 0.78, -2.4],
  caja: [2.8, 0, -2.9],
  puerta: [0, 0, 2.6],
  escritorio: [0, 0.78, -2.5],
  cable: [0.5, 0.45, -1.88],
  kaiser: [0.2, 2.15, -3.4],
};

const plato = {
  luz: {
    base: 'interior_calido',
    sol: { az: 168, el: 13, color: [1.0, 0.62, 0.34], fuerza: 1.5 },
    cielo: { arriba: '#5b2f86', medio: '#e0594a', horizonte: '#ffb04f', disco: '#fff0b0', tamDisco: 3.2, halo: 0.6 },
    niebla: { color: '#f2965a', cerca: 40, lejos: 400 },
  },
  cielo: { nubes: 5 },
  suelo: false,
  sala: {
    ancho: 8, fondo: 7, alto: 3.4,
    pared: '#1f7a4a', suelo: 'tablones', techo: '#efe3c6',
    zocalo: '#7a4420', zocaloAlto: 1.05,
    huecos: [{ pared: 'fondo', x: -2.6, y: 0.95, ancho: 1.5, alto: 1.95 }],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 34, base: -2, color: '#5a3a70', color2: '#d9783f', bruma: 0.25, luces: true, encendidas: 0.3, semilla: 4 },
  ],
  marcas,
  piezas: [
    // --- paredes: friso de madera y cornisa (fondo, izquierda, derecha)
    ['despacho_friso', { en: [0, 0, -3.5], largo: 8 }],
    ['despacho_friso', { en: [-4, 0, 0], gira: 90, largo: 7 }],
    ['despacho_friso', { en: [4, 0, 0], gira: -90, largo: 7 }],

    ['despacho_prolongacion', {}],
    ['despacho_friso', { en: [-4, 0, 6.5], gira: 90, largo: 6, techo: 3.4 }],
    ['despacho_friso', { en: [4, 0, 6.5], gira: -90, largo: 6, techo: 3.4 }],

    // --- suelo
    ['alfombra', { en: [0, 0.02, -0.2], ancho: 4.6, largo: 4.6, color: '#b3202a', borde: '#e3b33d', motivo: '#7b1218' }],
    ['alfombra', { en: [0, 0.025, -2.0], ancho: 1.5, largo: 0.9, color: '#8f2a1c', borde: '#d9a21f', motivo: '#5a1a12' }],

    // --- fondo: ventana con cortinas y atardecer
    ['ventana', { en: [-2.6, 0.95, -3.5], ancho: 1.5, alto: 1.95, marco: '#f3efe6' }],
    ['cortina', { en: [-2.6, 0, -3.4], ancho: 2.5, alto: 3.05, color: '#8a1428', abierta: true }],
    ['despacho_kaiser', { en: marcas.kaiser, id: 'kaiser' }],
    ['despacho_bandera', { en: [-0.95, 0, -3.3], lado: -1, largo: 0.75, franjas: ['#161616', '#f4f1e8', '#161616'], id: 'bandera_prusia' }],
    ['despacho_bandera', { en: [1.4, 0, -3.3], lado: 1, largo: 1.2, id: 'bandera' }],
    ['reloj_pared', { en: [3.2, 2.65, -3.46], radio: 0.34, hora: 6.05, anda: false, marco: '#7a4420', id: 'reloj' }],
    ['cuadro', { en: [3.35, 1.95, -3.46], ancho: 0.9, alto: 0.6, tipo: 'mapa', marco: '#d9a21f' }],

    // --- el escritorio y lo que lleva
    ['despacho_escritorio', { en: [0, 0, -2.5], id: 'escritorio' }],
    ['silla', { en: [0, 0, -3.15], color: '#7a4420', cojin: '#a31f2e' }],
    ['despacho_telefono', { en: marcas.tel, escala: 1.5, id: 'tel' }],
    ['lampara', { tipo: 'mesa', en: [-0.85, 0.8, -2.85], color: '#1f7a4a', fuerza: 1.2, alcance: 4 }],
    ['libros', { en: [0.8, 0.8, -2.85], n: 5, semilla: 3 }],
    ['contrato', { en: [-0.35, 0.8, -2.2], tumbado: true, ancho: 0.4, gira: [0, 20, 0] }],
    ['contrato', { en: [0.45, 0.8, -2.65], tumbado: true, ancho: 0.34, gira: [0, -15, 0] }],
    ['despacho_globo', { en: [1.0, 0.8, -2.45], escala: 1.1 }],
    ['jarron', { en: [-0.5, 0.8, -3.0], alto: 0.28, color: '#2456c8', flores: false }],

    // --- la caja fuerte, abierta, con oro y monedas
    ['caja_fuerte', { en: marcas.caja, escala: 1.25, abierta: 105, oro: true, id: 'caja' }],
    ['monedas', { en: [2.15, 0.02, -2.1], tipo: 'monton', n: 14, semilla: 2 }],
    ['saco_dinero', { en: [3.55, 0, -2.4], alto: 0.6, abierto: true }],

    // --- pared izquierda: estufa de azulejos y librerías
    ['despacho_estufa', { en: [-3.58, 0, -2.4], gira: 90 }],
    ['estanteria', { en: [-3.82, 0, -0.6], gira: 90, ancho: 1.4, alto: 2.5, baldas: 5, semilla: 3 }],
    ['estanteria', { en: [-3.82, 0, 0.9], gira: 90, ancho: 1.4, alto: 2.5, baldas: 5, semilla: 8 }],
    ['maceta', { en: [-3.5, 0, 2.2], alto: 1.3 }],
    ['cuadro', { en: [-3.96, 2.9, -2.4], gira: 90, ancho: 0.8, alto: 0.4, tipo: 'paisaje', marco: '#d9a21f', semilla: 4 }],

    // --- pared derecha
    ['estanteria', { en: [3.82, 0, -0.9], gira: -90, ancho: 1.4, alto: 2.5, baldas: 5, semilla: 5 }],
    ['archivador', { en: [3.65, 0, 0.5], gira: -90, color: '#4a6a52' }],
    ['cuadro', { en: [3.96, 1.75, 0.5], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#d9a21f', semilla: 9 }],
    ['puerta_interior', { en: [3.95, 0, 1.9], gira: -90, color: '#7a4420', ancho: 1.0, alto: 2.3 }],

    // --- luz y primer término
    ['lampara', { tipo: 'techo', en: [0, 3.4, -0.4], color: '#1f7a4a', alto: 0.85, fuerza: 2.4, alcance: 9 }],
    ['candelabro', { en: [-3.2, 0, -3.0], luz: false }],
    ['silla', { en: [-3.3, 0, 2.1], gira: 40, color: '#7a4420', cojin: '#a31f2e' }],
    ['silla', { en: [3.1, 0, 1.6], gira: -40, color: '#7a4420', cojin: '#a31f2e' }],
    ['mesa_simple', { en: [-3.0, 0, 2.6], redonda: true, ancho: 0.8, color: '#7a4420', mantel: '#d9a21f' }],
    ['jarron', { en: [-3.0, 0.75, 2.6], alto: 0.4, color: '#2456c8', flores: true }],
    ['banco_madera', { en: [3.4, 0, 3.0], gira: -90, largo: 1.6, color: '#7a4420' }],
    ['lampara', { tipo: 'techo', en: [0, 3.4, 2.2], color: '#1f7a4a', alto: 0.85, luz: false }],
    ['papelera', { en: [1.6, 0, -2.85], color: '#7a4420' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, -1],
    amplitud: 8,
    camaras: [
      { a: 'alcalde', plano: 'medio', lado: -12, focal: 35 },
      { a: 'zapatero', plano: 'primer', lado: 15, focal: 35 },
      { a: ['alcalde', 'tesorero', 'zapatero', 'sol1', 'sol2'], plano: 'conjunto', lado: 0, altura: 4, focal: 30 },
      { a: 'tel', plano: 'detalle', lado: 22, focal: 40 },
      { a: 'caja', plano: 'primer', lado: -10, focal: 35 },
    ],
    corto: {
      reparto: { ...reparto, sol1: reparto.soldado, sol2: reparto.soldado },
      planos: [
        { plato: 'banco', de: 0, camara: { a: 'alcalde', plano: 'medio', lado: -12, focal: 35, empuje: 0 }, desenfoque: 0 },
        { plato: 'banco', de: 1, camara: { a: 'zapatero', plano: 'primer', lado: 15, focal: 35, empuje: 0 }, desenfoque: 0 },
        { plato: 'banco', de: 2, camara: { a: ['alcalde', 'tesorero', 'zapatero', 'sol1', 'sol2'], plano: 'conjunto', lado: 0, altura: 4, focal: 30, empuje: 0 }, desenfoque: 0 },
        { plato: 'banco', de: 3, camara: { a: 'tel', plano: 'detalle', lado: 22, focal: 40, empuje: 0 }, desenfoque: 0 },
        { plato: 'banco', de: 4, camara: { a: 'caja', plano: 'primer', lado: -10, focal: 35, empuje: 0 }, desenfoque: 0 },
      ].map((pl) => ({
        ...pl,
        actores: {
          alcalde: { en: marcas.alcalde, mira: 'der', pose: 'senalar', expresion: 'enfado' },
          tesorero: { en: marcas.tesorero, mira: 'izq', pose: 'encoger', expresion: 'miedo' },
          zapatero: { en: marcas.zapa, mira: 'izq', pose: 'ofrecer', expresion: 'orgulloso' },
          sol1: { en: marcas.sol_izq, mira: 'der', pose: 'sostener', objeto: 'lanza', expresion: 'serio' },
          sol2: { en: marcas.sol_der, mira: 'izq', pose: 'sostener', objeto: 'lanza', expresion: 'serio' },
        },
      })),
    },
  },
};

export default plato;
