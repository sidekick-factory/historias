// Plató «tribunal»: sala de audiencias del tribunal de Ámsterdam, 1947. Sala de 10 × 10 m y 4,4 de alto (x −5..5, z −5..5):
// caoba rojiza hasta 1,6 m y ocre dorado arriba, tres ventanales altos en cada pared lateral (el sol entra por la izquierda
// y pinta charcos en el suelo), al fondo el estrado del juez (0,5 m) con su pupitre, el sillón de respaldo alto, la cortina
// granate con el medallón de la balanza y las banderas tricolores. En el centro una alfombra roja; a los lados las mesas de
// los abogados; la barandilla en z 1,9 y, detrás, los bancos del público.
import '../piezas/tribunal-mazo.js';
import '../piezas/tribunal-estrado.js';
import '../piezas/tribunal-bancada.js';
import '../piezas/tribunal-barandilla.js';
import '../piezas/tribunal-bandera.js';
import '../piezas/tribunal-balanza.js';

const CAOBA = '#8a3e18', ROJO = '#a3202e', ORO = '#e8b230';
const VZ = [-3.1, 0.1, 3.3];                 // z de los ventanales laterales
const huecos = [];
const ventanas = [];
for (const z of VZ) for (const [pared, x, g] of [['izq', -5.125, 90], ['der', 5.125, -90]]) {
  huecos.push({ pared, x: z, y: 2.1, ancho: 1.35, alto: 1.95, arco: true });
  ventanas.push(['ventana', { en: [x, 2.1, z], gira: g, ancho: 1.35, alto: 1.95, marco: '#f3e6c4', cortinas: ROJO, grosor: 0.25 }]);
}

export default {
  luz: { base: 'dia', sol: { az: -72, el: 40 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 10, fondo: 10, alto: 4.4,
    pared: '#e6b552',
    pared_fondo: '#d9a043',
    suelo: { tipo: 'tablones', color: '#9a4c20' },
    techo: '#d9b06a',
    zocalo: { tipo: 'madera', color: CAOBA }, zocaloAlto: 1.6,
    huecos,
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 80, alto: 22, base: -2, color: '#b8573d', color2: '#d9a05b', semilla: 4 },
  ],
  marcas: {
    juez: [0, 0.5, -3.6],
    acusado: [-1.5, 0, -0.8],
    mazo: [0.3, 1.25, -3.3],
    balanza: [0, 3.0, -4.85],
    publico: [0, 0, 3.4],
  },
  piezas: [
    // el estrado y todo lo que lo rodea
    ['tribunal_estrado', { en: [0, 0, -3.9], id: 'estrado' }],
    ['tribunal_mazo', { en: 'mazo', id: 'mazo', gira: [0, -8, 0], escala: 0.85 }],
    ['libros', { en: [-1.0, 1.31, -3.25], n: 4, semilla: 7 }],
    ['lampara', { en: [-0.85, 1.31, -3.35], tipo: 'mesa', color: '#1f6b4a', luz: false }],
    ['jarra', { en: [0.9, 1.31, -3.3], tipo: 'copa' }],
    ['libros', { en: [1.35, 1.31, -3.28], n: 3, apilados: false, semilla: 3 }],
    ['libros', { en: [-2.5, 1.07, -3.28], n: 5, semilla: 11 }],
    ['lampara', { en: [2.4, 1.07, -3.3], tipo: 'mesa', color: '#a3202e', luz: false }],
    ['contrato', { en: [2.0, 1.07, -3.3], tumbado: true }],
    ['tribunal_bandera', { en: [-2.55, 0.5, -4.5], lado: 1, id: 'bandera_izq' }],
    ['tribunal_bandera', { en: [2.55, 0.5, -4.5], lado: -1, id: 'bandera_der' }],
    // el fondo: cortina, medallón, columnas, estandartes, cuadros
    ['cortina', { en: [0, 0.5, -4.97], ancho: 3.6, alto: 3.85, color: ROJO, barra: ORO }],
    ['tribunal_balanza', { en: 'balanza', radio: 0.6, id: 'balanza' }],
    ['columna', { en: [-2.15, 0.5, -4.55], alto: 3.7, radio: 0.28, color: '#f4e7c6' }],
    ['columna', { en: [2.15, 0.5, -4.55], alto: 3.7, radio: 0.28, color: '#f4e7c6' }],
    ['estandarte', { en: [-3.9, 3.9, -4.99], ancho: 1.2, alto: 2.4, color: '#2850b0', color2: ORO, emblema: 'leon' }],
    ['estandarte', { en: [3.9, 3.9, -4.99], ancho: 1.2, alto: 2.4, color: '#2850b0', color2: ORO, emblema: 'leon' }],
    ['cuadro', { en: [-3.9, 1.95, -4.99], tipo: 'retrato', ancho: 0.9, alto: 1.2, marco: ORO, semilla: 4 }],
    ['cuadro', { en: [3.9, 1.95, -4.99], tipo: 'retrato', ancho: 0.9, alto: 1.2, marco: ORO, semilla: 9 }],
    ['reloj_pared', { en: [4.99, 3.3, -4.2], gira: -90, radio: 0.28, hora: 10.5, anda: true, color: '#fff6dc', marco: '#7a3414' }],
    ['estanteria', { en: [-4.6, 0, -4.8], ancho: 1.0, alto: 2.1, color: '#6e2c12', semilla: 3 }],
    ['estanteria', { en: [4.6, 0, -4.8], ancho: 1.0, alto: 2.1, color: '#6e2c12', semilla: 6 }],
    // paredes laterales: cuadros entre los ventanales, bancos de pared, plantas
    ['cuadro', { en: [-4.99, 1.4, -1.5], gira: 90, tipo: 'paisaje', ancho: 1.1, alto: 0.8, marco: ORO, semilla: 2 }],
    ['cuadro', { en: [4.99, 1.4, -1.5], gira: -90, tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: ORO, semilla: 5 }],
    ['cuadro', { en: [-4.99, 1.4, 1.7], gira: 90, tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: ORO, semilla: 7 }],
    ['cuadro', { en: [4.99, 1.4, 1.7], gira: -90, tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: ORO, semilla: 8 }],
    ['maceta', { en: [-4.5, 0, -3.3], alto: 1.5, semilla: 2 }],
    ['maceta', { en: [4.5, 0, -3.3], alto: 1.5, semilla: 3 }],
    ['maceta', { en: [-4.5, 0, 4.4], alto: 1.4, semilla: 5 }],
    ['maceta', { en: [4.5, 0, 4.4], alto: 1.4, semilla: 6 }],
    // techo: vigas oscuras y arañas doradas
    ['caja', { en: [0, 4.1, -3.4], tam: [10, 0.3, 0.35], tipo: 'madera', color: '#6a2a10' }],
    ['caja', { en: [0, 4.1, -0.6], tam: [10, 0.3, 0.35], tipo: 'madera', color: '#6a2a10' }],
    ['caja', { en: [0, 4.1, 2.2], tam: [10, 0.3, 0.35], tipo: 'madera', color: '#6a2a10' }],
    ['lampara', { en: [-2.4, 4.4, -1.8], tipo: 'techo', alto: 1.1, color: ORO, fuerza: 1.4, alcance: 7 }],
    ['lampara', { en: [2.4, 4.4, -1.8], tipo: 'techo', alto: 1.1, color: ORO, fuerza: 1.4, alcance: 7 }],
    ['lampara', { en: [0, 4.4, 2.5], tipo: 'techo', alto: 1.1, color: ORO, fuerza: 1.2, alcance: 7 }],
    // el suelo de la sala: alfombra del pasillo y tapete bajo el acusado
    ['alfombra', { en: [0, 0.015, 0.3], ancho: 2.0, largo: 6.4, color: ROJO, borde: ORO, motivo: '#6a1420' }],
    ['alfombra', { en: [-1.5, 0.025, -0.8], ancho: 1.5, largo: 1.5, color: '#2850b0', borde: ORO, motivo: '#1b3a85' }],
    // mesas de los abogados con sus papeles
    ['mesa', { en: [-3.0, 0, -1.5], largo: 2.0, ancho: 0.85, color: CAOBA, mantel: '#2850b0', id: 'mesa_defensa' }],
    ['libros', { en: [-3.4, 0.79, -1.55], n: 4, semilla: 2 }],
    ['contrato', { en: [-2.7, 0.79, -1.4], tumbado: true }],
    ['silla', { en: [-3.4, 0, -2.25], color: '#6e2c12', cojin: ROJO }],
    ['silla', { en: [-2.6, 0, -2.25], color: '#6e2c12', cojin: ROJO }],
    ['mesa', { en: [3.0, 0, -1.5], largo: 2.0, ancho: 0.85, color: CAOBA, mantel: ROJO, id: 'mesa_fiscal' }],
    ['libros', { en: [2.6, 0.79, -1.5], n: 5, apilados: false, semilla: 5 }],
    ['lampara', { en: [3.5, 0.79, -1.6], tipo: 'mesa', color: '#1f6b4a', luz: false }],
    ['silla', { en: [2.6, 0, -2.25], color: '#6e2c12', cojin: ROJO }],
    ['silla', { en: [3.4, 0, -2.25], color: '#6e2c12', cojin: ROJO }],
    // barandilla con paso central y los bancos del público
    ['tribunal_barandilla', { en: [-2.9, 0, 1.9], largo: 3.8, id: 'barandilla_izq' }],
    ['tribunal_barandilla', { en: [2.9, 0, 1.9], largo: 3.8, id: 'barandilla_der' }],
    ['tribunal_bancada', { en: [-2.2, 0, 2.7], largo: 3.2, filas: 3, cojin: ROJO }],
    ['tribunal_bancada', { en: [2.2, 0, 2.7], largo: 3.2, filas: 3, cojin: ROJO }],
    ['banco_madera', { en: [-4.55, 0, 3.4], largo: 0.8, color: CAOBA }],
    // algo que rompa las líneas: un perchero y un reloj de pie en la esquina
    ['jarron', { en: [-4.5, 0, -1.4], alto: 0.9, color: '#2850b0', franja: ORO, flores: true }],
    ['jarron', { en: [4.5, 0, -1.4], alto: 0.9, color: ROJO, franja: ORO, flores: true }],
    ...ventanas,
  ],
  multitudes: {
    publico: {
      tipo: 'formacion', en: [0, 0, 4.7], filas: 1, columnas: 8, separa: [1.05, 1], desorden: 0.15, escalon: 0,
      espaldas: true, accion: 'quieto', variantes: 6, semilla: 4,
      base: { cuerpo: 'tubo', ropa: { color: '#4a4f63', patron: 'traje' }, sombrero: 'sombrero',
        variantes: { sombreros: ['sombrero', 'boina', 'sombrero'], colores: ['#4a4f63', '#6b4a33', '#3b4a6b', '#7a7f8c', '#5a3d52'] } },
    },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 10,
    figurantes: [[0, 0.5, -3.6], [-1.5, 0, -0.8]],
    camaras: [
      { a: 'figurante1', plano: 'medio', focal: 35 },                                   // 1: medio del juez con la sala detrás
      { a: 'figurante2', plano: 'medio', focal: 35, lado: 8 },                           // 2: medio del acusado, estrado desenfocado
      { pos: [3.4, 2.3, 3.4], mira: [-0.2, 1.3, -3.2], focal: 24 },                      // 3: general desde el público
      { pos: [0, 1.7, 0.6], mira: [0, 1.5, -3.5], focal: 28 },                           // 4: el estrado de frente
    ],
  },
};
