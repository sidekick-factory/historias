// Cartel grande de sala sobre dos postes de madera con remates de oro. `en` = centro de la base; mira a +Z (una sola cara legible).
// Opciones: texto, ancho 1.5, alto 0.95 (del tablero), alzado 1.0 (del suelo al borde inferior del tablero),
//           fondo, colorTexto, marco (color del borde de madera).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('palacio_cartel', { mundo: 'comun', desc: 'Cartel de sala sobre dos postes (1,5 × 0,95 m, tablero a 1 m del suelo). Texto grande que siempre se lee.', op: { texto: 'CARTEL', ancho: 1.5, alto: 0.95, alzado: 1.0, fondo: '#1c3fa0', colorTexto: '#ffe27a', marco: '#5a3418', oro: '#e8b32c' } }, (o) => {
  const p = new Pieza('palacio_cartel');
  const W = o.ancho, H = o.alto, y0 = o.alzado, yc = y0 + H / 2, top = y0 + H + 0.12;
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.055, alto: top, lados: 8, en: [s * (W / 2 + 0.02), 0, -0.04], color: o.marco });
    p.esfera({ radio: 0.085, en: [s * (W / 2 + 0.02), top + 0.05, -0.04], lados: 8, color: o.oro });
    p.cilindro({ radio: 0.12, radio2: 0.08, alto: 0.08, lados: 8, en: [s * (W / 2 + 0.02), 0, -0.04], color: o.marco });
  }
  p.caja({ tam: [W + 0.22, H + 0.22, 0.07], en: [0, yc, 0], centro: true, color: o.marco });
  p.caja({ tam: [W + 0.1, H + 0.1, 0.03], en: [0, yc, 0.045], centro: true, color: o.oro });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, yc, 0.065], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.oro });
  return p.fin();
});
