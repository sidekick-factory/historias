// Escotilla estanca de acero con rueda de cierre, para una pared. Trasera en z = 0 (el interior es +Z), base en y = 0 (suelo),
// 0,75 × 1,6 m. partes.rueda (gira en Z), partes.hoja (bisagra a la izquierda; negativo = abre).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('buque_escotilla', { mundo: 'comun', desc: 'Escotilla de acero 0,75×1,6 con marco alto, remaches, bisagras y rueda de cierre. partes.rueda gira en Z; partes.hoja abre con rotation.y negativa.', op: { color: '#6f7f9c', abierta: 0 } }, (o) => {
  const p = new Pieza('buque_escotilla');
  const W = 0.75, H = 1.6, c = o.color;
  // marco (umbral y jambas)
  p.caja({ tam: [0.1, H + 0.1, 0.1], en: [-W / 2 - 0.05, 0, 0.05], color: '#46536f' });
  p.caja({ tam: [0.1, H + 0.1, 0.1], en: [W / 2 + 0.05, 0, 0.05], color: '#46536f' });
  p.caja({ tam: [W + 0.2, 0.1, 0.1], en: [0, H, 0.05], color: '#46536f' });
  p.caja({ tam: [W + 0.2, 0.12, 0.14], en: [0, 0, 0.07], color: '#46536f' });
  const hoja = p.parte('hoja', { en: [-W / 2, 0, 0.06], gira: [0, -o.abierta, 0] });
  hoja.caja({ tam: [W, H, 0.07], en: [W / 2, 0.1, 0], color: c });
  hoja.caja({ tam: [W - 0.14, H - 0.2, 0.03], en: [W / 2, 0.16, 0.05], color: '#7c8cab' });
  for (let k = 0; k < 6; k++) for (const x of [0.06, W - 0.06]) hoja.cilindro({ radio: 0.016, alto: 0.02, en: [x, 0.2 + k * 0.27, 0.04], gira: [90, 0, 0], lados: 6, color: '#3a4560' });
  hoja.caja({ tam: [W - 0.1, 0.04, 0.02], en: [W / 2, 0.15 + (H - 0.2) / 2, 0.075], color: '#46536f' });
  // placa y rueda
  hoja.cartel({ tam: [0.3, 0.1], texto: 'WATERTIGHT', fondo: '#f0b429', colorTexto: '#14151b', en: [W / 2, 1.34, 0.075] });
  const rueda = hoja.parte('rueda', { en: [W / 2, 0.85, 0.12] });
  rueda.tubo({ puntos: Array.from({ length: 18 }, (_, i) => [Math.cos((i / 18) * 6.283) * 0.2, Math.sin((i / 18) * 6.283) * 0.2, 0]), radio: 0.022, cerrado: true, color: '#d6342a' });
  for (let k = 0; k < 4; k++) rueda.caja({ tam: [0.4, 0.025, 0.025], centro: true, en: [0, 0, 0], gira: [0, 0, k * 45], color: '#d6342a' });
  rueda.cilindro({ radio: 0.05, alto: 0.07, en: [0, 0, 0], gira: [90, 0, 0], centro: true, lados: 10, color: '#2a3248' });
  // bisagras
  for (const y of [0.25, 0.8, 1.35]) hoja.cilindro({ radio: 0.03, alto: 0.12, en: [0, y, 0.01], lados: 8, color: '#2a3248' });
  return p.fin();
});
