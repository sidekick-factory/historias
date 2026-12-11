import { Pieza, registrar } from '../motor/src/motor.js';

// Farol de pared de la comisaría: ménsula de hierro, caja de cristal que emite y charco de luz. La espalda en z = 0.
registrar('comisaria_farol', {
  mundo: 'comun',
  desc: 'Farol de hierro colgado de una ménsula sobre la puerta (espalda en z = 0), con luz cálida.',
  op: { color: '#232634', colorLuz: '#ffcf80', fuerza: 3.2, alcance: 11 },
}, (o) => {
  const p = new Pieza('comisaria_farol');
  p.caja({ tam: [0.14, 0.3, 0.06], en: [0, 0.15, 0], color: o.color });
  p.caja({ tam: [0.07, 0.07, 0.7], en: [0, 0.25, 0.35], centro: true, color: o.color, funde: true });
  p.tubo({ puntos: [[0, 0.2, 0.1], [0, 0.4, 0.4], [0, 0.62, 0.7]], radio: 0.025, lados: 6, color: o.color, funde: true });
  p.caja({ tam: [0.36, 0.06, 0.36], en: [0, -0.1, 0.7], color: o.color });
  p.caja({ tam: [0.3, 0.46, 0.3], en: [0, -0.06, 0.7], emite: o.colorLuz, fuerza: 3.4, sombra: false });
  p.cilindro({ radio: 0.28, radio2: 0.04, alto: 0.2, lados: 4, en: [0, 0.41, 0.7], gira: [0, 45, 0], color: o.color });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.03, 0.48, 0.03], en: [sx * 0.155, -0.08, 0.7 + sz * 0.155], color: o.color, funde: true });
  p.luz({ en: [0, -0.1, 1.1], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
