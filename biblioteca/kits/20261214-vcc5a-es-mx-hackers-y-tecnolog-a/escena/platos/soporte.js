// Cubículo de soporte técnico de Intel en una oficina de call center (Santa Clara, EE. UU., 1994): mamparas de colores, mesa con teléfono, luz fluorescente fría.
//
// MARCAS:   tec [0.4,0,-1.8]      el técnico de pie, de cara a la cámara (delante de la mesa)
//           tel [-0.2,0.97,-2.4]  el teléfono grande de atrezo (pie del aparato), sobre una pila de listines, a la izquierda del técnico
//           silla [-0.85,0,-1.45] la silla de oficina vacía, a su lado
//           cartel [0.4,2.3,-2.99] el cartel «SUPPORT» de la pared (centro)
// IDS:      mesa (escritorio), tel (telefono grande, pantalla «ON HOLD»), tel_mesa (teléfono fijo; partes.auricular),
//           cartel (SUPPORT), silla, flexo (lampara_flexo)
// PARTES:   tel_mesa.partes.auricular (el auricular, se puede levantar o girar)
// CÁMARA (plano 6): { a: 'tecnico', plano: 'medio', lado: 10 } con empuje. La franja de subtítulos (y 0.27–0.6 m) solo tiene mesa y cables.
import '../piezas/soporte-mampara.js';
import '../piezas/soporte-telefono_mesa.js';
import '../piezas/soporte-panel_techo.js';
import '../piezas/soporte-corcho.js';
import '../piezas/soporte-sobremesa.js';
import '../piezas/soporte-cables.js';

const MENTA = '#35c9a0', NARANJA = '#ff7a3d', AZUL = '#2f64d6', TINTA = '#3a4256';

export default {
  luz: 'interior_frio',
  sala: {
    ancho: 7, fondo: 6, alto: 3,
    pared: '#f5a25e',
    suelo: { tipo: 'baldosa', color: '#4d78a8' },
    techo: '#e8eef6',
    zocalo: '#2b3a63', zocaloAlto: 0.14,
  },
  marcas: {
    centro: [0.3, 0, -2],
    tec: [0.4, 0, -1.8],
    tel: [-0.2, 0.97, -2.4],
    silla: [-0.85, 0, -1.45],
    cartel: [0.4, 2.3, -2.99],
  },
  piezas: [
    // --- el cubículo: tres mamparas de colores
    ['soporte_mampara', { en: [0, 0, -2.88], largo: 2.6, alto: 1.45, color: MENTA, notas: true }],
    ['soporte_mampara', { en: [-1.35, 0, -1.9], gira: 90, largo: 2.0, alto: 1.5, color: AZUL, notas: false }],
    ['soporte_mampara', { en: [1.65, 0, -1.9], gira: 90, largo: 2.0, alto: 1.5, color: NARANJA, notas: false }],
    // cubículos vecinos (otra fila, se ven por encima y por los lados)
    ['soporte_mampara', { en: [-2.8, 0, -2.88], largo: 2.6, alto: 1.5, color: '#9a5fe0' }],
    ['soporte_mampara', { en: [3.0, 0, -2.88], largo: 2.6, alto: 1.5, color: '#f2c230' }],
    ['soporte_mampara', { en: [0.5, 0, 1.6], largo: 3.2, alto: 1.5, color: '#2fa5e0' }],
    // --- pared del fondo
    ['cartel', { tipo: 'pared', id: 'cartel', en: [0.4, 2.3, -2.99], texto: 'SOPORTE', ancho: 1.3, altoCartel: 0.46, fondo: '#1f3fa8', colorTexto: '#fff6dc' }],
    ['soporte_corcho', { en: [-0.95, 1.62, -2.98], ancho: 1.0, alto: 0.7 }],
    ['reloj_pared', { en: [2.1, 2.1, -2.98], radio: 0.24, hora: 4.9, anda: false }],
    ['cuadro', { en: [2.45, 1.3, -2.98], ancho: 0.8, alto: 0.6, tipo: 'abstracto', marco: '#2b3a63', semilla: 3 }],
    ['cuadro', { en: [-2.1, 1.9, -2.98], ancho: 0.8, alto: 0.6, tipo: 'paisaje', marco: '#2b3a63', semilla: 5 }],
    ['soporte_panel_techo', { en: [0.3, 3, -1.6], largo: 1.2, ancho: 0.6, luz: true }],
    ['soporte_panel_techo', { en: [0.3, 3, -3.0 + 0.3], largo: 1.2, ancho: 0.6 }],
    ['soporte_panel_techo', { en: [-2.1, 3, -1.6], largo: 1.2, ancho: 0.6 }],
    ['soporte_panel_techo', { en: [2.5, 3, -1.6], largo: 1.2, ancho: 0.6 }],
    // --- la mesa de trabajo
    ['escritorio', { id: 'mesa', en: [-0.3, 0, -2.45], ancho: 1.5, fondo: 0.75, color: '#f1e6cc', patas: '#3a4256' }],
    ['ordenador', { en: [-0.6, 0.75, -2.55], pantalla: 'texto', texto: 'TICKET #4195835  ABIERTO', acento: '#ffd23a', fondo: '#10204a', ancho: 0.5, color: '#d9d2bf', torre: false, luz: false }],
    ['libros', { en: [-0.2, 0.75, -2.4], n: 5, apilados: true, semilla: 9 }],
    ['telefono', { id: 'tel', en: [-0.2, 0.97, -2.4], alto: 0.5, color: '#22242e', pantalla: 'texto', texto: 'EN ESPERA', acento: '#ff9a3d', fondo: '#10204a', luz: true }],
    ['soporte_telefono_mesa', { id: 'tel_mesa', en: [-0.85, 0.75, -2.2], color: '#f0eadb', gira: 8 }],
    ['soporte_sobremesa', { en: [0.12, 0.75, -2.2], gira: -6 }],
    ['lampara_flexo', { id: 'flexo', en: [0.33, 0.75, -2.65], color: NARANJA, luz: true, fuerza: 1.4, gira: 20 }],
    ['libros', { en: [-0.95, 0.75, -2.6], n: 4, apilados: true, semilla: 4 }],
    ['soporte_cables', { en: [-0.3, 0, -2.0], largo: 1.6, alto: 0.75 }],
    // --- junto a la mesa
    ['silla_oficina', { id: 'silla', en: [-0.85, 0, -1.45], gira: 18, color: '#8f5be0' }],
    ['archivador', { en: [0.97, 0, -2.6], color: '#b7c2d6', cajones: 4 }],
    ['maceta', { en: [0.97, 1.32, -2.6], alto: 0.55, color: '#45b356', tiesto: '#ff7a3d', semilla: 2 }],
    ['papelera', { en: [0.7, 0, -2.2], color: '#2f64d6', papeles: 5 }],
    ['planta', { en: [1.35, 0, -2.5], alto: 1.2, maceta: '#c96f4a', semilla: 3 }],
    ['caja', { en: [-1.1, 0, -2.5], tam: [0.5, 0.4, 0.4], tipo: 'carton' }],
    ['estante', { en: [1.4, 1.7, -2.98], ancho: 0.9, lleno: true, semilla: 2 }],
    ['regleta', { en: [-0.8, 0.02, -2.75] }],
    ['impresora', { en: [1.1, 0, -1.2], gira: -20 }],
  ],
  multitudes: {},
  banco: {
    centro: [0.3, 0, -2],
    amplitud: 5,
    figurantes: [[0.4, 0, -1.8], [2.2, 0, -0.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 10, focal: 35 },
    ],
    corto: {
      reparto: {
        figurante1: { ropa: { color: '#4aa8e8' }, sombrero: 'auriculares', pelo: 'flequillo' },
        figurante2: { cuerpo: 'tunica', ropa: { color: '#7d8497' } },
      },
    },
  },
};
