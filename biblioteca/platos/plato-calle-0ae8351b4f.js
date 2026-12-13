// calle — una calle de Berlín, 1906. Adoquín, acera, casas de vecindad con tiendas, la puerta de la ciudad con su cartel «BERLÍN»,
// farolas de gas, columna de anuncios, buzón, carro. El pasillo z ≈ -0.6..2.6 queda libre (los soldados marchan por z = 0.6).
// Fachadas en z = -3.1; la acera va de z = -3.1 a -1.1; el bordillo cae en z = -1.1.
import '../piezas/calle-vecindad.js';
import '../piezas/calle-arcada.js';
import '../piezas/calle-farola.js';
import '../piezas/calle-columna.js';
import '../piezas/calle-acera.js';
import '../piezas/calle-victoria.js';

const ZF = -3.1; // plano de las fachadas

// fila de casas (centro x, ancho, pisos, color, rótulo, toldo, portal)
const crema = '#f1e2b8', ocre = '#e8b04a', terracota = '#d7704a', rosa = '#e6a08c', mostaza = '#dcae3a', lila = '#b8a4cf', ladrillo = '#b5502f', salvia = '#c9c98a';
const casas = [
  // izquierda de la puerta
  [-11.4, 7.6, 4, ocre, 'SCHUHE', '#2f6f4a', '#f6eedb', false, false, 2],
  [-19.4, 8.4, 5, rosa, 'WIRTSHAUS', '#c0392b', '#f6eedb', true, false, 3],
  [-27.1, 7.0, 4, crema, 'KOHLEN', '#7a4fa8', '#f6eedb', false, false, 4],
  [-34.5, 8.0, 5, terracota, 'TABAK', '#2f6f4a', '#f2d37a', false, true, 5],
  // derecha de la puerta
  [2.7, 8.2, 4, crema, 'BROT', '#c0392b', '#f6eedb', false, false, 6],
  [10.6, 7.7, 5, mostaza, 'APOTHEKE', '#2f6f4a', '#f6eedb', false, false, 7],
  [18.7, 8.5, 4, rosa, 'SCHNEIDER', '#d98a2b', '#f6eedb', true, false, 8],
  [26.4, 7.0, 5, lila, 'MILCH', '#2d6f9a', '#f6eedb', false, false, 9],
  [33.9, 8.0, 4, ocre, 'FRISEUR', '#c0392b', '#f6eedb', false, false, 10],
];

const piezas = [];
// casas de vecindad
casas.forEach(([x, ancho, pisos, color, texto, toldo, toldo2, ladr, portal, sem], i) => {
  piezas.push(['calle_vecindad', { en: [x, 0, ZF], ancho, pisos, color, texto, toldo, toldo2, ladrillo: ladr, portal, semilla: sem, fondo: 7 }]);
});
// puerta de la ciudad con su cartel
piezas.push(['calle_arcada', { en: [-4.5, 0, ZF - 0.01], id: 'arcada' }]);
piezas.push(['cartel', { tipo: 'pared', texto: 'BERLÍN', en: [-4.5, 2.6, -3.09], ancho: 2.6, altoCartel: 0.56, fondo: '#8f1f2a', colorTexto: '#fff1c4', id: 'cartel' }]);
// al otro lado de la puerta: la ciudad que sigue (calle de enfrente y torre de iglesia)
piezas.push(['calle_vecindad', { en: [-4.5, 0, -14], ancho: 11, pisos: 5, color: crema, texto: '', balcones: true, semilla: 11, fondo: 8 }]);
piezas.push(['calle_vecindad', { en: [4.5, 0, -16], ancho: 12, pisos: 6, color: terracota, texto: '', semilla: 12, fondo: 8 }]);
piezas.push(['calle_vecindad', { en: [-14.5, 0, -16], ancho: 12, pisos: 6, color: rosa, texto: '', semilla: 13, fondo: 8 }]);
piezas.push(['torre', { en: [-2, 0, -27], cuadrada: true, radio: 2.6, alto: 26, color: '#b5502f', tejado: '#2f5a4a', ventanas: 3 }]);
piezas.push(['calle_victoria', { en: [-20, 0, -55], escala: 1.15 }]);
// acera y bordillo
piezas.push(['calle_acera', { en: [0, 0, -2.1], largo: 90, ancho: 2.0 }]);
// farolas de gas
piezas.push(['calle_farola', { en: [3.9, 0, -1.4], id: 'farola' }]);
piezas.push(['calle_farola', { en: [-9.2, 0, -1.4], id: 'farola2' }]);
piezas.push(['calle_farola', { en: [17.5, 0, -1.4], luz: false }]);
// columna de anuncios, buzón, banco, árboles
piezas.push(['calle_columna', { en: [0.2, 0, -2.2], id: 'columna' }]);
piezas.push(['buzon', { en: [7.2, 0.13, -2.2], texto: 'POST', color: '#f2c230', gira: -8 }]);
piezas.push(['banco_calle', { en: [11.0, 0.13, -2.6], color: '#9a6a3a' }]);
piezas.push(['arbol', { en: [-14.8, 0.13, -1.8], alto: 6.5, color: '#6ab04a', semilla: 2 }]);
piezas.push(['arbol', { en: [14.6, 0.13, -1.8], alto: 6.0, color: '#7ab83a', semilla: 5 }]);
piezas.push(['arbol', { en: [-30, 0.13, -1.8], alto: 6.5, color: '#5fa044', semilla: 7 }]);
piezas.push(['arbol', { en: [29, 0.13, -1.8], alto: 6.0, color: '#6ab04a', semilla: 9 }]);
// cajas, barriles y sacos junto a la puerta y las tiendas
piezas.push(['caja', { en: [-7.6, 0.13, -2.4], tam: 0.7, tipo: 'madera' }]);
piezas.push(['caja', { en: [-7.0, 0.13, -2.3], tam: [0.6, 0.5, 0.6], tipo: 'madera', gira: 20 }]);
piezas.push(['caja', { en: [-7.4, 0.63, -2.4], tam: 0.5, tipo: 'carton', gira: -15 }]);
piezas.push(['barril', { en: [-1.35, 0.13, -2.5], alto: 0.9 }]);
piezas.push(['barril', { en: [5.6, 0.13, -2.4], alto: 0.9, color: '#8a5a33' }]);
piezas.push(['saco', { en: [8.9, 0.13, -2.6], tumbado: false }]);
piezas.push(['saco', { en: [9.5, 0.13, -2.5], tumbado: true, color: '#d8c08a' }]);
// carro de reparto con cajas, aparcado a un lado de la calzada
piezas.push(['carro', { en: [11.0, 0, 1.9], carga: 'barriles', color: '#8a5a33', id: 'carro' }]);
piezas.push(['caja', { en: [15.2, 0, 0.9], tam: 0.8, tipo: 'madera' }]);
piezas.push(['caja', { en: [16.1, 0, 1.0], tam: [0.9, 0.6, 0.7], tipo: 'madera', gira: 12 }]);
piezas.push(['caja', { en: [15.6, 0.8, 0.95], tam: 0.55, tipo: 'carton', gira: -10 }]);
// banderines negro-blanco-rojo entre farolas y fachadas
piezas.push(['banderines', { en: [7.0, 4.7, -1.6], largo: 6, caida: 0.5, colores: ['#1c1c22', '#f6f3ea', '#d62f2f'] }]);
piezas.push(['banderines', { en: [-9.0, 4.9, -1.6], largo: 6, caida: 0.5, colores: ['#1c1c22', '#f6f3ea', '#d62f2f'] }]);
piezas.push(['banderines', { en: [-2.0, 5.8, -1.6], largo: 4, caida: 0.4, colores: ['#1c1c22', '#f6f3ea', '#d62f2f'] }]);
// vía de tranvía en primer término
piezas.push(['calle_rieles', { en: [0, 0.01, 4.4] }]);
// charcos y detalles de suelo
piezas.push(['charco', { en: [4.5, 0.02, 2.1], ancho: 2.4, fondo: 1.3, color: '#8fb5d4' }]);
piezas.push(['charco', { en: [-3.8, 0.02, 2.9], ancho: 1.8, fondo: 1.0, color: '#8fb5d4' }]);
piezas.push(['charco', { en: [9.5, 0.02, 2.0], ancho: 1.6, fondo: 0.9, color: '#8fb5d4' }]);
piezas.push(['roca', { en: [-5.2, 0, 5.8], tam: 0.25, color: '#9a8f86', semilla: 2 }]);
piezas.push(['roca', { en: [7.8, 0, 6.2], tam: 0.2, color: '#9a8f86', semilla: 5 }]);
// farola/valla de obra al borde de la calzada, lejos del pasillo
piezas.push(['valla', { en: [-8.0, 0, 6.5], largo: 3, tipo: 'obra' }]);
piezas.push(['cubo', { en: [-6.4, 0.13, -1.9], agua: null }]);

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#9a8c80' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 38, base: -2, color: '#b88a7a', color2: '#c9a58a', semilla: 3, bruma: 0.35 },
  ],
  marcas: {
    centro: [0, 0, 1],
    zapa: [-1.2, 0, 1.6],
    guardia: [1.8, 0, 0.8],
    puerta: [-4.5, 0, -3],
    cartel: [-4.5, 2.6, -3.1],
    soldados_ini: [7, 0, 0.6],
    soldados_fin: [1.6, 0, 0.6],
    maleta: [-1.8, 0, 2.2],
  },
  piezas,
  multitudes: {
    paseantes: { tipo: 'grupo', en: [20, 0, -1.8], n: 4, zona: [8, 1.4], mira: 'mezcla', accion: 'quieto' },
  },
  banco: {
    centro: [0, 0, 1],
    amplitud: 9,
    figurantes: [[-1.2, 0, 1.6], [1.8, 0, 0.8]],
    camaras: [
      { a: [0.1, 1.2, 1.0], alto: 9.5, apunta: 0, lado: 25, altura: 4, focal: 35 },          // 3: conjunto lateral lado 25 (zapa, guardia, puerta)
      { a: 'cartel', alto: 6, apunta: 0, lado: 0, altura: 2, focal: 35 },                       // 4: el cartel BERLÍN
      { a: 'figurante1', plano: 'primer', lado: 10, focal: 50 },                                // 4/7: primer del zapatero
      { a: [4.3, 1.0, 0.6], plano: 'general', lado: 8, altura: 5, focal: 35 },                  // 6: general lateral de la marcha
      { a: [1.6, 1.0, 0.6], plano: 'conjunto', lado: -12, altura: 4, focal: 35 },               // 7: los cuatro soldados
    ],
  },
};
