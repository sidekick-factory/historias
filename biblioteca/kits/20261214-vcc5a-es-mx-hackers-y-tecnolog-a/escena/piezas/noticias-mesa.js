// Mesa de presentadora de informativo (2,6 × 0,8 m, tablero a 0,78 m): frente con rótulo luminoso, filo de neón, micrófono,
// papeles y vaso. Mira a +Z; origen en el centro de la base.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('noticias_mesa', { mundo: 'comun', desc: 'Mesa de informativo con frente luminoso, micro de mesa, papeles y vaso (2,6 m).', op: { largo: 2.6, fondo: 0.8, color: '#2b3fd1', neon: '#27e0ff', rotulo: 'NEWS 9' } }, (o) => {
  const p = new Pieza('noticias_mesa');
  const L = o.largo, D = o.fondo, H = 0.78;
  p.caja({ tam: [L, H - 0.06, D - 0.1], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [L + 0.1, 0.06, D], en: [0, H - 0.06, 0], color: '#4b34c9' });
  p.caja({ tam: [L + 0.1, 0.012, 0.03], en: [0, H, D / 2 - 0.0], color: '#27e0ff', emite: '#27e0ff', fuerza: 1.8, sombra: false, tinta: false });
  // frente luminoso: cinta de neón y panel con rótulo
  p.caja({ tam: [L + 0.02, 0.035, 0.03], en: [0, H - 0.1, D / 2 - 0.03], color: o.neon, emite: o.neon, fuerza: 2.0, sombra: false, tinta: false });
  p.caja({ tam: [L + 0.02, 0.035, 0.03], en: [0, 0.06, D / 2 - 0.045], color: '#ff2f4f', emite: '#ff2f4f', fuerza: 1.8, sombra: false, tinta: false });
  p.cartel({ texto: o.rotulo, tam: [1.1, 0.34], en: [0, 0.4, D / 2 - 0.04], fondo: '#e0143a', colorTexto: '#ffffff', borde: '#0b1030' });
  // micro de mesa
  p.cilindro({ radio: 0.05, radio2: 0.04, alto: 0.02, lados: 10, en: [-0.45, H, 0.05], color: '#14161f' });
  p.cilindro({ radio: 0.008, alto: 0.2, lados: 6, en: [-0.45, H + 0.02, 0.05], color: '#14161f', tinta: false });
  p.esfera({ radio: 0.035, en: [-0.45, H + 0.24, 0.05], lados: 10, color: '#c7ccd8' });
  p.cilindro({ radio: 0.008, alto: 0.2, lados: 6, en: [0.5, H + 0.02, 0.1], color: '#14161f', tinta: false });
  p.esfera({ radio: 0.035, en: [0.5, H + 0.24, 0.1], lados: 10, color: '#c7ccd8' });
  p.cilindro({ radio: 0.05, radio2: 0.04, alto: 0.02, lados: 10, en: [0.5, H, 0.1], color: '#14161f' });
  // papeles y vaso
  p.caja({ tam: [0.3, 0.012, 0.22], en: [-0.85, H, 0.02], gira: [0, 12, 0], color: '#fbf6e8' });
  p.caja({ tam: [0.3, 0.012, 0.22], en: [-0.83, H + 0.012, 0.03], gira: [0, -6, 0], color: '#ffffff' });
  p.cilindro({ radio: 0.04, radio2: 0.032, alto: 0.1, lados: 10, en: [0.85, H, 0.05], color: '#e8f4ff' });
  return p.fin();
});
