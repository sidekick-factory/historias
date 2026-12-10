// Central telefónica de los años 60 (planos 2, 3, 11, 13–17 y 20). Sala 16 × 12,2 m, techo a 5 m, fondo en z = −6,1.
// Pared del fondo: mapa de EE. UU. (centro) entre dos filas de racks, rótulos «1969» y «LONG DISTANCE»; filas de racks
// por las paredes laterales; pasillo azul al centro con el cable grueso cruzando (z = −2), el cartel «2600» (z = −3), la mesa
// del magnetófono a la derecha (colega), el rack «FREE» a la izquierda y la peana del silbato en primer término.
import '../piezas/centralita-mapa.js';
import '../piezas/centralita-rack.js';
import '../piezas/centralita-cable.js';
import '../piezas/centralita-cartel2600.js';
import '../piezas/centralita-carrete.js';
import '../piezas/centralita-fin.js';
import '../piezas/centralita-consola.js';
import '../piezas/centralita-bandeja.js';
import '../piezas/centralita-suelo.js';
import '../piezas/centralita-tambor.js';

const F = -6.09;
const COL = ['#2b2f3c', '#37406e', '#2f3a52', '#3d3560'];
const LUZ = ['#3dffb0', '#ffb347', '#5dd0ff', '#ff6a8a'];
let n = 0;
const rack = (x, z, gira = 0) => { const i = n++; return ['centralita_rack', { en: [x, 0, z], gira, id: 'rack' + i, color: COL[i % 4], colorLuz: LUZ[(i * 3) % 4], semilla: i + 1 }]; };

const racks = [];
for (let i = 0; i < 6; i++) { racks.push(rack(-3.55 - i * 0.65, -5.65)); }
for (let i = 0; i < 6; i++) { racks.push(rack(3.55 + i * 0.65, -5.65)); }
for (let i = 0; i < 9; i++) racks.push(rack(-7.55, -4.3 + i, 90));
for (let i = 0; i < 9; i++) racks.push(rack(7.55, -4.3 + i, -90));

export default {
  luz: 'interior_frio',
  sala: { ancho: 16, fondo: 12.2, alto: 5, pared: '#33b8a6', suelo: { tipo: 'baldosa', color: '#c9ced8' }, techo: '#8fa0d8', zocalo: '#1c2a5e', zocaloAlto: 0.45 },
  marcas: { mapa: [0, 2.4, -6], colega: [2.2, 0, -1.5], cable: [0, 1.2, -2], cartel: [0, 1.6, -3], silbato: [0.5, 0.9, 1.5], cablesDos: [-5.3, 0, -1.0], carrete: [3.3, 0.75, -1.5], rackLibre: [-3.3, 0, 0.2] },
  piezas: [
    // ---- pared del fondo ----
    ['centralita_mapa', { en: [0, 2.4, F], id: 'mapa' }],
    ['cartel', { tipo: 'pared', en: [0, 4.55, F], texto: 'LONG DISTANCE', ancho: 3.6, altoCartel: 0.5, fondo: '#d6283a', colorTexto: '#fff6dc' }],
    ['cartel', { tipo: 'pared', en: [-5.3, 4.4, F], texto: '1969', ancho: 2.0, altoCartel: 0.7, fondo: '#ffc531', colorTexto: '#1c2a5e', id: 'cartel1969' }],
    ['centralita_pantallafin', { en: [5.3, 3.3, F], id: 'pantallaFin' }],
    ['reloj_pared', { en: [-6.4, 3.4, F], radio: 0.5, anda: true, marco: '#ff8a1f' }],
    ['cartel', { tipo: 'pared', en: [5.3, 4.55, F], texto: 'TRUNK LINES', ancho: 2.3, altoCartel: 0.5, fondo: '#12489c', colorTexto: '#ffd23f' }],
    ...racks,
    // ---- consolas de operadora ----
    ['centralita_consola', { en: [-4.2, 0, -3.5], semilla: 2 }],
    ['silla_oficina', { en: [-4.2, 0, -2.7], gira: 180, color: '#ff8a1f' }],
    ['centralita_consola', { en: [4.4, 0, -3.5], semilla: 5 }],
    ['silla_oficina', { en: [4.4, 0, -2.7], gira: 180, color: '#ff8a1f' }],
    // ---- el cable, el cartel, los cables dobles ----
    ['centralita_cable', { en: [0, 1.2, -2], id: 'cable' }],
    ['centralita_cartel2600', { en: [0, 1.6, -3], id: 'cartel2600' }],
    ['centralita_cablesdos', { en: [-5.3, 0, -1.0], id: 'cablesDos' }],
    // ---- rack FREE ----
    ['centralita_racklibre', { en: [-3.3, 0, 0.2], id: 'rackLibre' }],
    // ---- mesa del colega: magnetófono y filtros ----
    ['mesa_simple', { en: [3.9, 0, -1.5], ancho: 1.9, fondo: 0.8, color: '#a56c3a' }],
    ['centralita_carrete', { en: [3.55, 0.75, -1.5], id: 'carrete' }],
    ['centralita_filtros', { en: [4.55, 0.75, -1.45], id: 'filtros' }],
    ['libros', { en: [4.7, 0.75, -1.75], n: 3, semilla: 3, escala: 0.6 }],
    // ---- operadora con teléfono y peana del silbato ----
    ['mesa_simple', { en: [-1.4, 0, 1.6], ancho: 1.5, fondo: 0.8, color: '#a56c3a' }],
    ['centralita_telefono', { en: [-1.4, 0.75, 1.6], id: 'telefonoOn' }],
    ['silla_oficina', { en: [-1.4, 0, 2.5], color: '#ff8a1f' }],
    ['mesa_simple', { en: [0.5, 0, 1.5], redonda: true, ancho: 0.62, alto: 0.88, color: '#f4efe0', mantel: '#fff6dc', id: 'peana' }],
    // ---- técnico a la derecha ----
    ['escritorio', { en: [5.0, 0, 2.6], gira: -30 }],
    ['ordenador', { en: [5.0, 0.75, 2.5], gira: -30, texto: 'LINE 4A\nOK', luz: false }],
    ['silla_oficina', { en: [4.5, 0, 3.4], gira: 150, color: '#2a57c9' }],
    // ---- sala ----
    ['alfombra', { en: [0, 0.012, 0.4], ancho: 2.8, largo: 10.5, color: '#23358a', borde: '#ffc531', motivo: '#1a2766' }],
    ['archivador', { en: [7.5, 0, 4.7], gira: -90, color: '#ff9d2e' }],
    ['archivador', { en: [7.5, 0, 5.4], gira: -90, color: '#35b9a8' }],
    ['planta', { en: [-7.0, 0, 5.2], semilla: 3, alto: 1.5 }],
    ['planta', { en: [6.6, 0, 5.4], semilla: 5, alto: 1.4 }],
    ['caja', { en: [-5.4, 0, 3.2], tam: [0.7, 0.55, 0.55], tipo: 'carton' }],
    ['caja', { en: [-5.35, 0.55, 3.2], tam: [0.5, 0.4, 0.45], tipo: 'madera' }],
    ['papelera', { en: [-2.3, 0, 2.3], color: '#ffc531' }],
    ['papelera', { en: [3.6, 0, 3.2], color: '#d6283a' }],
    ['lampara', { tipo: 'techo', en: [-2.8, 5, 0.5], alto: 0.8, color: '#e9ebf0', fuerza: 1.2, alcance: 8 }],
    ['lampara', { tipo: 'techo', en: [2.8, 5, 0.5], alto: 0.8, color: '#e9ebf0', fuerza: 1.2, alcance: 8 }],
    // ---- laterales, primer término y techo ----
    ['monitor_pared', { en: [-7.96, 2.7, -2.5], gira: 90, ancho: 1.9, alto: 1.05, pantalla: 'tabla', fondo: '#10285a', acento: '#5cf2c2', color: '#c42a3a' }],
    ['monitor_pared', { en: [-7.96, 2.7, 1.2], gira: 90, ancho: 1.9, alto: 1.05, pantalla: 'grafica', fondo: '#2a0f4a', acento: '#ffb347', color: '#c42a3a' }],
    ['monitor_pared', { en: [7.96, 2.7, -1.2], gira: -90, ancho: 1.9, alto: 1.05, pantalla: 'tabla', fondo: '#10285a', acento: '#ffb347', color: '#c42a3a' }],
    ['monitor_pared', { en: [7.96, 2.7, 2.2], gira: -90, ancho: 1.9, alto: 1.05, pantalla: 'grafica', fondo: '#0a3a3a', acento: '#5cf2c2', color: '#c42a3a' }],
    ['centralita_consola', { en: [-4.6, 0, 3.6], semilla: 7 }],
    ['silla_oficina', { en: [-4.6, 0, 4.5], gira: 180, color: '#ff8a1f' }],
    ['caja', { en: [2.6, 0, 3.9], tam: [0.7, 0.55, 0.55], tipo: 'madera' }],
    ['caja', { en: [2.65, 0.55, 3.9], tam: [0.5, 0.4, 0.45], tipo: 'carton' }],
    ['caja', { en: [3.3, 0, 3.7], tam: [0.5, 0.45, 0.5], tipo: 'carton' }],
    ['lampara', { tipo: 'pie', en: [-6.6, 0, 2.4], color: '#d6283a', luz: false }],
    ['centralita_tambor', { en: [1.75, 0, 3.0], semilla: 1 }],
    ['centralita_tambor', { en: [-1.9, 0, 4.2], semilla: 2, color: '#2a6cff' }],
    ['centralita_techo', { en: [0, 4.97, 0] }],
    ['centralita_hilos', { en: [0, 0, 0] }],
    // bandejas del techo
    ['centralita_bandeja', { en: [0, 4.35, -3.9] }],
    ['centralita_bandeja', { en: [0, 4.35, 0.2] }],
  ],
  banco: {
    centro: [0, 1.2, -1], amplitud: 14,
    figurantes: [[2.2, 0, -1.5], [-1.4, 0, 2.5]],
    camaras: [
      { pos: [0.4, 2.1, 6.0], mira: [0, 1.9, -6], focal: 24 },
      { a: 'mapa', plano: 'medio' },
      { pos: [3.2, 1.4, 1.4], mira: [3.1, 1.1, -1.5], focal: 35 },
      { a: 'cable', alto: 3.4 },
      { pos: [5.6, 1.8, 1.5], mira: [0, 1.3, -2], focal: 30 },
      { a: 'cartel2600', alto: 3.6 },
      { a: 'rackLibre', plano: 'medio' },
      { pos: [0, 2.0, 6.0], mira: [0, 1.6, -4], focal: 22 },
      { a: 'cablesDos', alto: 4.2 },
      { pos: [0.5, 1.5, 3.8], mira: [0.5, 1.0, 1.5], focal: 40 },
    ],
  },
};
