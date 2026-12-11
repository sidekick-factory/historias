import { Pieza, registrar } from '../motor/src/motor.js';

// Farola de gas berlinesa de 3,6 m: fuste de hierro con base y collar, linterna de cristal que emite sobre una cruceta.
registrar('comisaria_gas', {
  mundo: 'comun',
  desc: 'Farola de gas de 1906 (3,6 m) con linterna que emite y charco de luz cálida.',
  op: { alto: 3.6, color: '#1d2230', colorLuz: '#ffd48a', fuerza: 2.6, alcance: 12, luz: true },
}, (o) => {
  const p = new Pieza('comisaria_gas');
  const h = o.alto;
  p.cilindro({ radio: 0.2, radio2: 0.12, alto: 0.55, lados: 8, color: o.color });
  p.cilindro({ radio: 0.14, radio2: 0.14, alto: 0.07, lados: 8, en: [0, 0.55, 0], color: '#3a4160', funde: true });
  p.cilindro({ radio: 0.065, radio2: 0.045, alto: h - 0.75, lados: 8, en: [0, 0.62, 0], color: o.color, funde: true });
  p.caja({ tam: [0.9, 0.04, 0.04], en: [0, h - 0.7, 0], centro: true, color: o.color, funde: true });   // cruceta del farolero
  p.caja({ tam: [0.34, 0.06, 0.34], en: [0, h - 0.65, 0], color: o.color });
  p.caja({ tam: [0.3, 0.5, 0.3], en: [0, h - 0.6, 0], emite: o.colorLuz, fuerza: 3.4, sombra: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.03, 0.52, 0.03], en: [sx * 0.165, h - 0.61, sz * 0.165], color: o.color, funde: true });
  p.cilindro({ radio: 0.3, radio2: 0.03, alto: 0.22, lados: 4, en: [0, h - 0.1, 0], gira: [0, 45, 0], color: o.color });
  p.esfera({ radio: 0.04, en: [0, h + 0.14, 0], color: o.color });
  if (o.luz) p.luz({ en: [0, h - 0.45, 0.3], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
