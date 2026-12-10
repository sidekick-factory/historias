// Sala de la compañía de teléfonos (planos 11, 13, 18). Sala 10 × 7 m: fondo en z = −3,5. Mapa del mundo al fondo a la
// derecha con la traza; panel de clavijas al fondo a la izquierda, reloj encima.
import '../piezas/centralita-mapa.js';
import '../piezas/centralita-panel.js';
import '../piezas/laboratorio-terminal.js';

const F = -3.49;
export default {
  luz: 'interior_frio',
  sala: { ancho: 10, fondo: 7, alto: 3.6, pared: '#5d86c9', suelo: { tipo: 'baldosa', color: '#c9c3b8' }, techo: '#d9dde6', zocalo: '#2c3f6f', zocaloAlto: 0.16 },
  marcas: { tec1: [-1.6, 0, 1.0], tec2: [1.2, 0, 1.4], panel_ini: [-4.3, 0, -2.4], panel_fin: [-1.9, 0, -2.4], mapa: [1.3, 1.9, F] },
  piezas: [
    ['centralita_mapa', { en: [1.3, 1.95, F], id: 'mapa' }],
    ['centralita_panel', { en: [-3.1, 0, F], id: 'panel' }],
    ['reloj_pared', { en: [-3.1, 2.85, F], id: 'reloj_central', radio: 0.36, anda: true }],
    ['cartel', { tipo: 'pared', en: [1.3, 3.45 - 0.1, F], texto: 'TRACE ROOM', ancho: 1.8, altoCartel: 0.3, fondo: '#a9372b', colorTexto: '#fff6dc' }],
    ['archivador', { en: [4.5, 0, -3.1] }],
    ['archivador', { en: [4.5, 0, -2.4] }],
    ['planta', { en: [4.4, 0, 2.6], semilla: 3 }],
    ['lampara', { tipo: 'techo', en: [-2, 3.6, -0.5], alto: 0.7, color: '#e9ebf0', fuerza: 1.2, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [2, 3.6, -0.5], alto: 0.7, color: '#e9ebf0', fuerza: 1.2, alcance: 7 }],
    // mesas de técnicos
    ['mesa_simple', { en: [-3.4, 0, 1.6], color: '#9a6a3c' }],
    ['laboratorio_terminal', { en: [-3.5, 0.75, 1.5], texto: 'TRACE:\nTYMNET >>\nBREMEN?' }],
    ['silla_oficina', { en: [-3.4, 0, 2.2], color: '#2a57c9' }],
    ['mesa_simple', { en: [3.4, 0, 1.4], color: '#9a6a3c' }],
    ['laboratorio_terminal', { en: [3.35, 0.75, 1.3], texto: 'LINE 7\nHOLDING\n...' }],
    ['silla_oficina', { en: [3.4, 0, 2.0], color: '#2a57c9' }],
    ['libros', { en: [3.85, 0.75, 1.55], n: 3, semilla: 5, escala: 0.7 }],
    ['papelera', { en: [-2.4, 0, 2.0] }],
    ['papelera', { en: [2.3, 0, 1.9] }],
    ['caja', { en: [4.4, 0, 0.3], tam: [0.6, 0.5, 0.5], tipo: 'carton' }],
    ['regleta', { en: [-1.0, 0.01, 0.4] }],
  ],
  banco: {
    centro: [0, 0, -1], amplitud: 10,
    figurantes: [[-1.6, 0, 1.0], [1.2, 0, 1.4]],
    camaras: [
      { pos: [0.4, 1.7, 6.2], mira: [0.8, 1.6, -3.4], focal: 26 },
      { a: 'mapa', plano: 'medio', desplaza: [-0.25, 0], lado: 0 },
      { pos: [-1.2, 1.5, 2.6], mira: [-3.3, 1.4, -3.3], focal: 28 },
    ],
  },
};
