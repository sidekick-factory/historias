// despacho-carnegie: despacho de un magnate del acero en su mansión de Nueva York, 1900 (EE. UU.): madera noble oscura, escritorio enorme con un tintero seco y un pagaré sin firmar, estanterías, retrato, bandera y cortinas de terciopelo, amanecer dorado por la ventana alta.
import '../piezas/despacho-tintero.js';
import '../piezas/despacho-pagare.js';
import '../piezas/despacho-sillon.js';
import '../piezas/despacho-bandera.js';
import '../piezas/despacho-globo.js';
import '../piezas/despacho-panelado.js';

const ORO = '#e8b042', NOGAL = '#6e3417', VERDE = '#1f7a5a', BURDEOS = '#b3202c';

// Cámaras de los planos reales (21 y 22) y de apoyo.
const CAMARAS = [
  { a: 'carnegie', plano: 'medio', apunta: 0.72, alto: 2.5, lado: 26, altura: 3, focal: 36, desplaza: [0.16, 0] },   // 21: medio de Carnegie con la ventana detrás
  { a: 'tintero', alto: 1.25, apunta: 0.4, lado: 14, altura: 20, focal: 50, desplaza: [-0.14, 0.04] },                    // 22: detalle del tintero y el pagaré
  { a: 'carnegie', plano: 'medio', apunta: 0.7, lado: 6, altura: 2, focal: 40 },        // 22: ráfaga a Carnegie
  { a: 'ventana', plano: 'conjunto', apunta: 0.4, lado: 12, altura: 2, focal: 30 },       // 21: arranque desde la ventana
  { pos: [0.6, 1.5, 3.4], mira: [0, 1.3, -2], focal: 24 },                          // apoyo: todo el despacho
];

export default {
  luz: { base: 'amanecer', sol: { az: 212, el: 15, color: [1.0, 0.72, 0.38], fuerza: 1.9 }, ambiente: { cielo: [0.4, 0.42, 0.78], suelo: [0.5, 0.34, 0.4] }, grado: { exposicion: 1.08, saturacion: 1.16, vineta: 0.22 } },
  cielo: { nubes: 6 },
  suelo: { textura: '#c98a78', y: -2.2 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, color: '#6a5aa8', luces: true, encendidas: 0.25, bruma: 0.35 },
    { tipo: 'colinas', distancia: 320, alto: 50, base: -3, color: '#b8648e' },
  ],
  sala: {
    ancho: 7, fondo: 6, alto: 3.8,
    pared: VERDE,
    suelo: { tipo: 'tablones', color: '#a85a26', tablas: 8, metros: 2.2 },
    techo: '#a8683a',
    huecos: [{ pared: 'fondo', x: -1.5, y: 1.05, ancho: 2.4, alto: 2.2 }],
    sombra: true,
  },
  marcas: {
    centro: [0, 0, -0.8],
    carnegie: [0.4, 0, -1.4],
    escritorio: [0, 0, -0.9],
    ventana: [-1.5, 0, -3],
    tintero: [-0.45, 0.78, -0.62],
    contrato: [-0.05, 0.78, -0.8],
  },
  piezas: [
    // paredes: panelado de nogal, cornisa dorada
    ['desp_panelado', { en: [0, 0, -2.99], largo: 7, cornisa: 3.65, color: NOGAL }],
    ['desp_panelado', { en: [-3.49, 0, 0], gira: 90, largo: 6, cornisa: 3.65, color: NOGAL }],
    ['desp_panelado', { en: [3.49, 0, 0], gira: -90, largo: 6, cornisa: 3.65, color: NOGAL }],
    // ventana alta con cortinas de terciopelo
    ['ventana', { en: [-1.5, 1.05, -2.99], ancho: 2.4, alto: 2.2, marco: '#f2d9a0', cortinas: BURDEOS, id: 'ventana' }],
    // el fondo: retrato sobre Carnegie, reloj, estantería, bandera, globo
    ['cuadro', { en: [0.4, 2.5, -2.97], ancho: 0.95, alto: 1.25, tipo: 'retrato', marco: ORO, semilla: 4 }],
    ['reloj_pared', { en: [1.35, 2.55, -2.97], radio: 0.28, hora: 6.5, anda: false, marco: ORO }],
    ['desp_bandera', { en: [3.0, 0, -2.6], izq: true }],
    ['desp_globo', { en: [-2.7, 0, -1.2] }],
    // alfombra y escritorio enorme
    ['alfombra', { en: [0, 0.015, -0.4], ancho: 4.8, largo: 4.4, color: '#a8202e', borde: ORO, motivo: '#6e1220' }],
    ['escritorio', { en: [0, 0, -0.9], ancho: 2.4, fondo: 0.9, alto: 0.78, color: '#7a3a1c', patas: '#3a1a0c', id: 'escritorio' }],
    ['desp_sillon', { en: [0.4, 0, -2.1] }],
    // sobre el escritorio
    ['desp_tintero', { en: [-0.45, 0.78, -0.62], id: 'tintero' }],
    ['desp_pagare', { en: [-0.04, 0.78, -0.82], gira: 8, id: 'contrato' }],
    ['lampara', { tipo: 'mesa', en: [0.95, 0.78, -1.15], color: '#1f7a4a', fuerza: 1.0, alcance: 3.5 }],
    ['alfombra', { en: [0.62, 0.785, -0.88], ancho: 0.7, largo: 0.45, color: '#1f6b4a', borde: '#c9962f', motivo: '#175a3c' }],
    ['libros', { en: [-0.95, 0.78, -1.1], n: 5, semilla: 7 }],
    ['jarron', { en: [1.05, 0.78, -0.62], alto: 0.3, color: '#2a57c9', flores: false }],
    // lados del despacho
    ['estanteria', { en: [-3.33, 0, 0.7], gira: 90, ancho: 1.7, alto: 2.8, baldas: 5, color: '#7a3a1a', semilla: 5 }],
    ['estanteria', { en: [3.33, 0, -0.9], gira: -90, ancho: 1.7, alto: 2.8, baldas: 5, color: '#7a3a1a', semilla: 9 }],
    ['estanteria', { en: [3.33, 0, 0.9], gira: -90, ancho: 1.7, alto: 2.8, baldas: 5, color: '#7a3a1a', semilla: 12 }],
    ['cuadro', { en: [-3.46, 2.1, -1.9], gira: 90, ancho: 1.2, alto: 0.9, tipo: 'paisaje', marco: ORO, semilla: 2 }],
    ['cuadro', { en: [3.46, 2.2, -2.3], gira: -90, ancho: 0.9, alto: 1.1, tipo: 'mapa', marco: ORO, semilla: 6 }],
    ['silla', { en: [-1.9, 0, 0.3], gira: 160, color: '#5a2a12', cojin: BURDEOS }],
    ['silla', { en: [1.9, 0, 0.5], gira: 200, color: '#5a2a12', cojin: BURDEOS }],
    ['mesa_simple', { en: [-3.0, 0, 2.2], ancho: 0.7, fondo: 0.7, alto: 0.6, redonda: true, color: '#5a2a12', mantel: BURDEOS }],
    ['jarron', { en: [-3.0, 0.6, 2.2], alto: 0.4, color: '#f0b93a', flores: true }],
    ['maceta', { en: [3.0, 0, -2.6], alto: 1.5, semilla: 2 }],
    ['maceta', { en: [-3.05, 0, -0.1], alto: 1.2, semilla: 5 }],
    ['lampara', { tipo: 'pie', en: [2.85, 0, 1.8], color: '#e8b042', fuerza: 1.2, alcance: 5 }],
    ['lampara', { tipo: 'techo', en: [-1.0, 3.8, 0.2], alto: 1.0, color: ORO, fuerza: 1.4, alcance: 6 }],
    ['papelera', { en: [1.65, 0, -1.4], color: '#6e3417', papeles: 2 }],
    ['saco_dinero', { en: [-1.5, 0, -1.8], alto: 0.5 }],
  ],
  banco: {
    centro: [0, 0, -1],
    amplitud: 6,
    figurantes: [[0.4, 0, -1.4], [-1.8, 0, 1.0]],
    camaras: CAMARAS,
    corto: {
      duracion: CAMARAS.length,
      reparto: {
        carnegie: { cuerpo: 'tubo', altura: 1.55, ropa: { color: '#6b4a2b', patron: 'chaleco', color2: '#d8c79a' }, pelo: 'calvo', barba: 'larga', colorBarba: '#cfc8b8', gafas: 'redondas' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: { carnegie: { en: 'carnegie', mira: 'izq', pose: i === 2 ? 'encoger' : 'alto', expresion: i === 2 ? 'neutro' : 'serio' } },
      })),
    },
  },
};
