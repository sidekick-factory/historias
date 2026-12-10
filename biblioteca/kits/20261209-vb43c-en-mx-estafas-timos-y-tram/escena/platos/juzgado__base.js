// Plató «juzgado»: sala de audiencias del Palacio de Justicia de París, 1890. Sala de 12 × 11 m y 6 de alto (x −6..6,
// z −5,5..5,5): roble hasta 2,5 m y crema arriba, tres ventanales altos en cada pared lateral (el sol entra por la
// izquierda), al fondo la tarima del juez (0,8 m; z −5,5..−3,2) con su mesa, el tapiz rojo de la balanza y
// «LIBERTÉ · ÉGALITÉ · FRATERNITÉ». En el centro, la caja sobre su tarimita de pruebas; a los lados las mesas de los
// abogados (izquierda: Ella; derecha: los sobrinos). Barandilla en z 1; detrás, la galería del público con sus bancos.
import '../piezas/caja-humbert.js';
import '../piezas/juzgado-estrado.js';
import '../piezas/juzgado-balanza.js';
import '../piezas/juzgado-barandilla.js';
import '../piezas/juzgado-pruebas.js';
import '../piezas/juzgado-techo.js';

const TARIMA = 0.8;
const VZ = [-3.4, 0, 3.4];                    // ventanales de las paredes laterales (z)
const huecos = [];
const ventanas = [];
for (const z of VZ) for (const [pared, x, g] of [['izq', -6.125, 90], ['der', 6.125, -90]]) {
  huecos.push({ pared, x: z, y: 2.6, ancho: 1.5, alto: 2.9 });
  ventanas.push(['ventana', { en: [x, 2.6, z], gira: g, ancho: 1.5, alto: 2.9, marco: '#f3ead2', cortinas: '#c9962f', grosor: 0.25 }]);
}
// lo que hay encima de cada mesa de abogados (sx = −1 izquierda, +1 derecha)
const mesaAbogado = (sx) => [
  ['mesa', { en: [sx * 2.5, 0, -1.45], largo: 1.8, ancho: 0.85, color: '#8a5228', mantel: '#2c4a7a', id: sx < 0 ? 'mesa_ella' : 'mesa_sobrinos' }],
  ['libros', { en: [sx * 2.5 - 0.55, 0.79, -1.55], n: 4, semilla: sx < 0 ? 2 : 5 }],
  ['contrato', { en: [sx * 2.5 + 0.1, 0.79, -1.35], tumbado: true }],
  ['lampara', { en: [sx * 2.5 + 0.6, 0.79, -1.65], tipo: 'mesa', color: '#2f7d5b', luz: false }],
  ['silla', { en: [sx * 2.1, 0, -2.25], color: '#6e3e1e', cojin: '#7a1f26' }],
  ['silla', { en: [sx * 3.0, 0, -2.25], color: '#6e3e1e', cojin: '#7a1f26' }],
];

export default {
  luz: { base: 'dia', sol: { az: -60, el: 52 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 12, fondo: 11, alto: 6,
    pared: '#f1e2bd',
    suelo: { tipo: 'tablones', color: '#b07a44' },
    zocalo: { tipo: 'madera', color: '#8a5228' }, zocaloAlto: 2.5,
    huecos,
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 26, base: -2, color: '#b9a98f', semilla: 3 },
  ],
  marcas: {
    juez: [0, TARIMA, -4.2],
    caja: [0, 0.14, -1.6],
    ella: [-2.6, 0, -0.6],
    abogado1: [-1.7, 0, -0.9],
    abogado2: [1.7, 0, -0.9],
    sobrino1: [2.5, 0, -0.6],
    sobrino2: [3.3, 0, -0.4],
    banquero: [-0.9, 0, 2.4],
    ella_galeria: [-1.9, 0, 1.6],
  },
  piezas: [
    // el fondo: estrado, tapiz, columnas, lema, retratos, reloj, librerías
    ['juzgado-techo', { en: [0, 6, 0] }],
    ['juzgado-estrado', { en: [0, 0, -4.35], id: 'estrado' }],
    ['libros', { en: [-1.2, TARIMA + 0.84, -3.85], n: 3, semilla: 7 }],
    ['candelabro', { en: [1.35, TARIMA + 0.84, -3.85], palmatoria: true, luz: false }],
    ['juzgado-balanza', { en: [0, 5.25, -5.49], id: 'balanza' }],
    ['cartel', { en: [0, 5.68, -5.49], tipo: 'pared', texto: 'LIBERTÉ · ÉGALITÉ · FRATERNITÉ', ancho: 4.4, altoCartel: 0.36, fondo: '#f2c230', colorTexto: '#3a2414' }],
    ['columna', { en: [-2.05, TARIMA, -5.15], alto: 4.6, radio: 0.3, color: '#efe6d2' }],
    ['columna', { en: [2.05, TARIMA, -5.15], alto: 4.6, radio: 0.3, color: '#efe6d2' }],
    ['cuadro', { en: [-4.4, 3.7, -5.49], tipo: 'retrato', ancho: 1.2, alto: 1.6, marco: '#c9962f', semilla: 2 }],
    ['cuadro', { en: [4.4, 3.7, -5.49], tipo: 'retrato', ancho: 1.2, alto: 1.6, marco: '#c9962f', semilla: 5 }],
    ['reloj_pared', { en: [4.4, 5.2, -5.49], radio: 0.34, hora: 10.5, anda: true, color: '#fff6dc', marco: '#c9962f' }],
    ['estanteria', { en: [-4.0, 0, -5.33], ancho: 1, alto: 2.2, color: '#6e3e1e', semilla: 3 }],
    ['estanteria', { en: [-5.05, 0, -5.33], ancho: 1, alto: 2.2, color: '#6e3e1e', semilla: 4 }],
    ['estanteria', { en: [4.0, 0, -5.33], ancho: 1, alto: 2.2, color: '#6e3e1e', semilla: 6 }],
    ['estanteria', { en: [5.05, 0, -5.33], ancho: 1, alto: 2.2, color: '#6e3e1e', semilla: 8 }],
    ['maceta', { en: [-5.45, 0, -4.4], alto: 1.6, semilla: 2 }],
    ['maceta', { en: [5.45, 0, -4.4], alto: 1.6, semilla: 3 }],
    // escribanos al pie de la tarima
    ['mesa_simple', { en: [-4.3, 0, -2.9], ancho: 1.3, fondo: 0.7, color: '#8a5228' }],
    ['libros', { en: [-4.6, 0.76, -2.9], n: 5, semilla: 9 }],
    ['silla', { en: [-4.3, 0, -3.6], color: '#6e3e1e' }],
    ['mesa_simple', { en: [4.3, 0, -2.9], ancho: 1.3, fondo: 0.7, color: '#8a5228' }],
    ['libros', { en: [4.0, 0.76, -2.9], n: 2, apilados: false, semilla: 11 }],
    ['jarra', { en: [4.6, 0.76, -2.85] }],
    ['silla', { en: [4.3, 0, -3.6], color: '#6e3e1e' }],
    // centro: la prueba, la caja y la alfombra del pasillo
    ['alfombra', { en: [0, 0.015, -0.3], ancho: 1.4, largo: 5.3, color: '#9c2430', borde: '#e3b33d', motivo: '#6a1a2a' }],
    ['juzgado-pruebas', { en: [0, 0.02, -1.6], id: 'pruebas' }],
    ['caja-humbert', { en: 'caja', id: 'caja' }],
    // las dos mesas de los abogados
    ...mesaAbogado(-1),
    ...mesaAbogado(1),
    // lámparas de techo (arañas doradas)
    ['lampara', { en: [-3, 6, -1.6], tipo: 'techo', alto: 1.5, color: '#c9962f', fuerza: 1.4, alcance: 7 }],
    ['lampara', { en: [3, 6, -1.6], tipo: 'techo', alto: 1.5, color: '#c9962f', fuerza: 1.4, alcance: 7 }],
    ['lampara', { en: [0, 6, 2.6], tipo: 'techo', alto: 1.5, color: '#c9962f', fuerza: 1.2, alcance: 7 }],
    // los ventanales
    ...ventanas,
    // barandilla con paso en el centro y la galería del público
    ['juzgado-barandilla', { en: [-3.35, 0, 1.0], largo: 5.3, id: 'barandilla_izq' }],
    ['juzgado-barandilla', { en: [3.35, 0, 1.0], largo: 5.3, id: 'barandilla_der' }],
    ['banco_madera', { en: [-2.15, 0, 2.15], color: '#8a5228' }],
    ['banco_madera', { en: [-3.85, 0, 2.15], color: '#8a5228' }],
    ['banco_madera', { en: [-2.15, 0, 3.25], color: '#8a5228' }],
    ['banco_madera', { en: [-3.85, 0, 3.25], color: '#8a5228' }],
    ['banco_madera', { en: [2.15, 0, 2.15], color: '#8a5228' }],
    ['banco_madera', { en: [3.85, 0, 2.15], color: '#8a5228' }],
    ['banco_madera', { en: [2.15, 0, 3.25], color: '#8a5228' }],
    ['banco_madera', { en: [3.85, 0, 3.25], color: '#8a5228' }],
    ['maceta', { en: [-5.4, 0, 1.6], alto: 1.4, semilla: 5 }],
    ['maceta', { en: [5.4, 0, 1.6], alto: 1.4, semilla: 6 }],
  ],
  multitudes: {
    publico: {
      tipo: 'formacion', en: [2.95, 0, 3.2], filas: 2, columnas: 5, separa: [0.8, 1.1], tresbolillo: true, desorden: 0.12,
      espaldas: true, accion: 'quieto', variantes: 6, semilla: 4,
      base: { cuerpo: 'tubo', ropa: { color: '#4a4f63', patron: 'traje' }, sombrero: 'chistera',
        variantes: { sombreros: ['chistera', 'boina', 'chistera'], colores: ['#4a4f63', '#6b4a33', '#3b4a6b', '#7a7f8c', '#5a3d52'] } },
    },
  },
  banco: {
    centro: [0, 0, -1.6],
    amplitud: 12,
    figurantes: [[0, TARIMA, -4.2], [-0.9, 0, 2.4]],
    camaras: [
      { pos: [0.6, 2.4, 6.9], mira: [0, 1.4, -2.4], focal: 24 },                    // 7: general desde el público
      { a: 'figurante1', plano: 'medio', altura: -10, focal: 40 },                     // 8: contrapicado al juez
      { a: 'figurante2', plano: 'americano', lado: -30, focal: 35 },                   // 9: desde detrás del banquero
      { pos: [0.1, 2.3, 4.6], mira: [0.3, 1.0, -1.0], focal: 20 },                    // 16: la caja con los dos bandos
    ],
  },
};
