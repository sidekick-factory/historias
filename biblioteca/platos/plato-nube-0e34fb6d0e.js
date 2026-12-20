// Sala de servidores de un gran centro de datos (Ashburn, EE. UU., 2019): filas de racks con pilotos, suelo de baldosa violeta, techo con luminarias y tuberías de colores; mesa central con maletín.
//
// MARCAS:   comprador [0.6,0,0.5]   el comprador de pie, de cara a la cámara (plano 18)
//           mesa      [0,0,-1.5]    el pie de la mesa
//           maletin   [0,0.78,-1.5] el maletín sobre la mesa (plano 19, detalle)
// IDS:      mesa, maletin (nube_maletin: partes.tapa abre con rotation.x = -1.9; partes.fajos visible),
//           maletin_abierto (kit `maletin` abierto y lleno, OCULTO de reposo: sustituto por visible si se prefiere),
//           rack_central (rack gigante de 3 m detrás de la mesa), lampara (flexo naranja de mesa)
// CÁMARAS:  plano 18 { a: 'comprador', plano: 'medio', lado: -10 } con empuje; plano 19 { a: 'maletin', plano: 'detalle', altura: 30 }
import '../piezas/nube-maletin.js';
import '../piezas/nube-luminaria.js';

const AZUL = '#38c8ff', VERDE = '#3dffb0', NARANJA = '#ff8a00', MAGENTA = '#ff4fa3';
const CUERPO = ['#4b5a9a', '#3f4f8f', '#5a4a9a', '#34508f'];

// fila de racks: cada uno con sus colores
function fila(desde, hasta, n, gira, alto, extra = {}, semilla = 1, saltar = () => false) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : i / (n - 1);
    const en = [desde[0] + (hasta[0] - desde[0]) * t, 0, desde[2] + (hasta[2] - desde[2]) * t];
    if (saltar(en)) continue;
    const k = semilla + i;
    out.push(['rack', { en, gira, alto, unidades: 11, color: CUERPO[k % 4], colorLuz: k % 3 === 0 ? VERDE : k % 3 === 1 ? AZUL : VERDE, color2: k % 4 === 0 ? MAGENTA : AZUL, semilla: k, ...extra }]);
  }
  return out;
}

export default {
  luz: { base: 'interior_frio', grado: { saturacion: 1.25, contraste: 1.1, exposicion: 1.12, vineta: 0.26 } },
  sala: {
    ancho: 10, fondo: 8, alto: 3.5,
    pared: '#3a3fb0', pared_fondo: '#2f2c9a',
    suelo: { tipo: 'baldosa', color: '#5a46d8' },
    techo: '#2a2f86',
    zocalo: '#ff8a00', zocaloAlto: 0.08,
  },
  marcas: {
    comprador: [0.6, 0, 0.5],
    mesa: [0, 0, -1.5],
    maletin: [0, 0.78, -1.5],
    centro: [0, 0, -1],
  },
  piezas: [
    // --- el rack gigante del centro, bien iluminado
    ['rack', { en: [0, 0, -3.0], alto: 3.0, ancho: 1.7, fondo: 0.9, unidades: 16, color: '#5568b4', colorLuz: VERDE, color2: AZUL, luz: true, fuerza: 2.0, semilla: 7, id: 'rack_central' }],
    // marco naranja del rack central (calidez)
    ['nube_franja', { en: [-0.95, 0, -2.55], largo: 0.01, ancho: 0.01, color: NARANJA }],
    // --- fondo: fila de racks contra la pared del fondo
    ...fila([-4.5, 0, -3.5], [4.5, 0, -3.5], 15, 0, 2.3, {}, 1, (p) => Math.abs(p[0]) < 1.25),
    // segunda fila más baja y delante, partida (pasillo)
    ...fila([-4.4, 0, -2.2], [-2.0, 0, -2.2], 5, 0, 2.0, {}, 20),
    ...fila([2.0, 0, -2.2], [4.4, 0, -2.2], 5, 0, 2.0, {}, 30),
    // --- laterales contra las paredes
    ...fila([-4.62, 0, -2.4], [-4.62, 0, 3.4], 8, 90, 2.3, { luz: false }, 40),
    ...fila([4.62, 0, -2.4], [4.62, 0, 3.4], 8, -90, 2.3, {}, 50),
    // racks con luz puntual (hasta 6 en total con el central)
    ['rack', { en: [-2.55, 0, -3.5], alto: 2.3, unidades: 11, color: CUERPO[1], colorLuz: AZUL, color2: VERDE, luz: true, fuerza: 1.4, semilla: 61 }],
    ['rack', { en: [2.55, 0, -3.5], alto: 2.3, unidades: 11, color: CUERPO[2], colorLuz: VERDE, color2: AZUL, luz: true, fuerza: 1.4, semilla: 62 }],
    ['rack', { en: [-4.62, 0, -0.2], gira: 90, alto: 2.3, unidades: 11, color: CUERPO[0], colorLuz: AZUL, color2: MAGENTA, luz: true, fuerza: 1.3, semilla: 63 }],
    ['rack', { en: [4.62, 0, -0.2], gira: -90, alto: 2.3, unidades: 11, color: CUERPO[3], colorLuz: VERDE, color2: AZUL, luz: true, fuerza: 1.3, semilla: 64 }],

    // --- la mesa y el maletín
    ['mesa_simple', { en: [0, 0, -1.5], ancho: 1.8, fondo: 0.9, alto: 0.78, color: '#e6ebf8', id: 'mesa' }],
    ['nube_maletin', { en: [0, 0.78, -1.5], id: 'maletin' }],
    ['lampara', { tipo: 'mesa', en: [-0.7, 0.78, -1.75], color: NARANJA, colorLuz: NARANJA, luz: true, fuerza: 2.0, alcance: 4.5, id: 'lampara' }],
    ['maletin', { en: [0, 0.78, -1.5], abierto: true, lleno: true, id: 'maletin_abierto' }],

    // --- techo: luminarias y tuberías de colores
    ['nube_luminaria', { en: [-2.6, 3.5, -2.2] }], ['nube_luminaria', { en: [2.6, 3.5, -2.2] }],
    ['nube_luminaria', { en: [0, 3.5, -0.4] }], ['nube_luminaria', { en: [-2.6, 3.5, 1.4] }], ['nube_luminaria', { en: [2.6, 3.5, 1.4] }],
    ['nube_luminaria', { en: [0, 3.5, 2.8] }],
    ['nube_conductos', { en: [0, 3.5, -1.0], largo: 9.4 }],
    ['nube_conductos', { en: [0, 3.5, 2.1], largo: 9.4, colores: ['#2bd4ff', '#ff3d7f', '#ff8a00'] }],

    // --- suelo: franjas luminosas y cables
    ['nube_franja', { en: [-1.9, 0.01, 0], largo: 7.6, color: AZUL }],
    ['nube_franja', { en: [1.9, 0.01, 0], largo: 7.6, color: AZUL }],
    ['nube_cables', { en: [0, 0, 0], desde: [0.9, 1.0, -2.6], hasta: [2.3, 0, 0.8] }],
    ['nube_cables', { en: [0, 0, 0], desde: [-0.9, 1.0, -2.6], hasta: [-2.2, 0, 1.2], colores: ['#2bd4ff', '#ff8a00', '#7dff6a', '#ff3d7f'] }],

    // --- paredes: pantalla, rótulos, vigilancia
    ['monitor_pared', { en: [-4.95, 1.2, 1.2], gira: 90, pantalla: 'tabla', acento: VERDE, texto: 'NODO 7', luz: false }],
    ['cartel', { tipo: 'pared', en: [0, 3.0, -3.97], texto: 'SALA 4 · DATOS', ancho: 2.6, altoCartel: 0.4, fondo: '#12185e', colorTexto: '#ff8a00' }],
    ['camara_seguridad', { en: [3.6, 3.2, -3.95] }],
    ['camara_seguridad', { en: [-4.9, 3.2, 3.0], gira: 90 }],
  ],
  banco: {
    centro: [0, 0, -1],
    amplitud: 9,
    figurantes: [[0.6, 0, 0.5], [3.4, 0, 1.6]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -10, focal: 40 },
      { a: [0, 0.82, -1.5], plano: 'detalle', altura: 28, focal: 45 },
      { a: [0, 1.4, -1.0], alto: 7.5, apunta: 0, lado: 0, altura: 4, focal: 28 },
    ],
  },
  // el maletín abierto y lleno (kit) solo aparece si el plano lo muestra
  montar(plato) { const p = plato.piezas && plato.piezas.maletin_abierto; if (p && plato.reposo) plato.reposo(p, { visible: false }); },
};
