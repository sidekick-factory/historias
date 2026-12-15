// Radiador de agua de pared (0,9 × 0,6 m), espalda en z = 0, nace a 0,1 m del suelo; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salon_radiador', { mundo: 'comun', desc: 'Radiador de pared de 0,9 × 0,6 m con elementos verticales; espalda en z = 0.',
  op: { ancho: 0.9, alto: 0.6, color: '#f3efe6', tubo: '#b8b2a6' } }, (o) => {
  const p = new Pieza('salon_radiador');
  const n = 9, paso = o.ancho / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [paso * 0.78, o.alto, 0.08], en: [-o.ancho / 2 + paso * (i + 0.5), 0.12, 0.06], color: o.color, funde: i > 0 });
  p.cilindro({ radio: 0.02, alto: 0.12, en: [-o.ancho / 2 - 0.04, 0.0, 0.06], color: o.tubo });
  p.cilindro({ radio: 0.03, alto: 0.05, en: [o.ancho / 2 + 0.03, 0.5, 0.06], color: '#e23b3b' });
  return p.fin();
});
