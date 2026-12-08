// Plató cafeteria: una fila de tazas de colores con su asa (para baldas, barras y mesas). A lo largo de X, mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cafeteria_tazas', {
  mundo: 'comun',
  desc: 'Fila de `n` tazas de café de colores (0,11 m de alto) con su asa a la derecha, separadas `separa` m a lo largo de X (centrada). Mira a +Z.',
  op: { n: 4, separa: 0.17, colores: ['#ffffff', '#e23b3b', '#ffd23f', '#ff7fbf', '#5fc4ff'], plato: false, tam: 1 },
}, (o) => {
  const p = new Pieza('cafeteria_tazas');
  const s = o.tam;
  for (let i = 0; i < o.n; i++) {
    const x = (i - (o.n - 1) / 2) * o.separa, c = o.colores[i % o.colores.length];
    if (o.plato) p.cilindro({ radio: 0.075 * s, alto: 0.012 * s, lados: 14, en: [x, 0, 0], color: '#ffffff' });
    const y = o.plato ? 0.012 * s : 0;
    p.cilindro({ radio: 0.045 * s, radio2: 0.052 * s, alto: 0.1 * s, lados: 14, en: [x, y, 0], color: c });
    p.cilindro({ radio: 0.043 * s, alto: 0.004, lados: 14, en: [x, y + 0.095 * s, 0], color: '#5a3320', funde: true, tinta: false });
    p.tubo({ puntos: [[x + 0.045 * s, y + 0.08 * s, 0], [x + 0.08 * s, y + 0.055 * s, 0], [x + 0.047 * s, y + 0.025 * s, 0]], radio: 0.01 * s, lados: 6, color: c, funde: true });
  }
  return p.fin();
});
