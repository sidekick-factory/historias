// Reja alta de ventanilla: solo en el arco (de y = 1,9 al remate), para que el cajero de detrás se vea la cara.
// `en` = centro de la ventanilla en su eje (z del tabique).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_reja', {
  mundo: 'comun',
  desc: 'Reja dorada solo en la parte alta del hueco en arco de una ventanilla (y 1,9 a 2,25): deja libre la cara del cajero. Hueco de 1,1 m.',
  op: { color: '#d89a1c' },
}, (o) => {
  const p = new Pieza('banco_reja');
  for (const x of [-0.4, -0.2, 0, 0.2, 0.4]) {
    const tope = 1.7 + Math.sqrt(0.3025 - x * x) - 0.03;
    p.cilindro({ radio: 0.018, alto: tope - 1.9, lados: 6, en: [x, 1.9, 0.02], color: o.color });
  }
  p.caja({ tam: [1.0, 0.05, 0.05], en: [0, 1.87, 0.02], color: o.color });
  return p.fin();
});
