// Ropa tirada, zapatillas y la mesilla con el despertador del cuarto de Samy (sin naranja: el naranja es de Samy).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_ropa', { mundo: 'comun', desc: 'Ropa tirada en el suelo: unos vaqueros, una camiseta y un calcetín (~0,9 m). Sin naranja.',
  op: { vaqueros: '#2f4f9a', camiseta: '#e9e6f2', calcetin: '#3fb6a8' } }, (o) => {
  const p = new Pieza('cuarto_ropa');
  p.caja({ tam: [0.62, 0.035, 0.26], en: [0, 0, 0], gira: [0, 18, 0], color: o.vaqueros });
  p.caja({ tam: [0.3, 0.05, 0.22], en: [0.22, 0.01, 0.12], gira: [0, -25, 0], color: o.vaqueros, funde: true });
  p.caja({ tam: [0.42, 0.03, 0.4], en: [-0.2, 0.025, 0.28], gira: [0, 35, 0], color: o.camiseta });
  p.caja({ tam: [0.2, 0.03, 0.14], en: [-0.38, 0.03, 0.18], gira: [0, 80, 0], color: o.camiseta, funde: true });
  p.esfera({ radio: 0.5, lados: 8, en: [0.3, 0.035, 0.38], escala: [0.12, 0.06, 0.2], color: o.calcetin });
  return p.fin();
});

registrar('cuarto_zapatillas', { mundo: 'comun', desc: 'Un par de zapatillas de deporte tiradas (30 cm cada una).', op: { color: '#f3f1ea', suela: '#d9d4c4', cordones: '#e0262a' } }, (o) => {
  const p = new Pieza('cuarto_zapatillas');
  const una = (x, z, gi) => {
    const s = new Pieza('zap');
    s.caja({ tam: [0.11, 0.03, 0.3], color: o.suela });
    s.caja({ tam: [0.1, 0.07, 0.19], en: [0, 0.03, -0.04], color: o.color, funde: true });
    s.caja({ tam: [0.1, 0.045, 0.1], en: [0, 0.03, 0.1], color: o.color, funde: true });
    s.caja({ tam: [0.085, 0.012, 0.09], en: [0, 0.098, -0.02], color: o.cordones, funde: true });
    p.pon(s.fin(), { en: [x, 0, z], gira: [0, gi, 0] });
  };
  una(-0.1, 0, 20); una(0.12, 0.08, -50);
  return p.fin();
});

registrar('cuarto_mesilla', { mundo: 'comun', desc: 'Mesilla de noche (0,45×0,4 m, 0,5 de alto) con un despertador digital rojo (`hora`) que emite y un vaso. Mira a +Z.',
  op: { color: '#3b3a5c', hora: '6:40', alto: 0.5 } }, (o) => {
  const p = new Pieza('cuarto_mesilla');
  p.caja({ tam: [0.45, o.alto, 0.4], color: o.color });
  p.caja({ tam: [0.39, 0.15, 0.015], en: [0, 0.08, 0.205], color: '#5a5880' });
  p.caja({ tam: [0.06, 0.016, 0.02], en: [0, 0.14, 0.22], color: '#d8dde6' });
  p.caja({ tam: [0.39, 0.15, 0.015], en: [0, 0.27, 0.205], color: '#5a5880' });
  p.caja({ tam: [0.06, 0.016, 0.02], en: [0, 0.33, 0.22], color: '#d8dde6' });
  // despertador
  p.caja({ tam: [0.2, 0.1, 0.09], en: [-0.06, o.alto, 0], color: '#1b1b22' });
  p.cartel({ texto: o.hora, tam: [0.17, 0.065], en: [-0.06, o.alto + 0.05, 0.047], fondo: '#2a0508', colorTexto: '#ff2a2a', borde: '#1b1b22' });
  p.cilindro({ radio: 0.022, alto: 0.015, lados: 8, en: [-0.15, o.alto + 0.1, 0], color: '#c9d1dc' });
  p.cilindro({ radio: 0.022, alto: 0.015, lados: 8, en: [0.03, o.alto + 0.1, 0], color: '#c9d1dc' });
  p.cilindro({ radio: 0.032, alto: 0.1, radio2: 0.04, lados: 10, en: [0.13, o.alto, 0.03], color: '#bfe2f0' });
  return p.fin();
});
