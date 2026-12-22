// Pieza «muelle_reja»: reja de hierro de la cárcel (2,4 m de ancho, 2,7 de alto) con dos barrotes doblados hacia fuera,
// por donde se cuela el fugado. Origen en el centro de la base; mira a +Z. partes.barrote_izq / barrote_der (los doblados).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('muelle_reja', {
  mundo: 'comun',
  desc: 'Reja de cárcel de 2,4 × 2,7 m con dos barrotes doblados (hueco para colarse).',
  op: { ancho: 2.4, alto: 2.7, color: '#23252f' },
}, (o) => {
  const p = new Pieza('muelle_reja');
  const W = o.ancho, H = o.alto, c = o.color, c2 = '#6b7188';
  // marco: dos postes gruesos, travesaño alto y bajo, remate de lanzas
  for (const s of [-1, 1]) p.caja({ tam: [0.13, H + 0.1, 0.13], en: [s * (W / 2 - 0.06), 0, 0], color: c });
  for (const y of [0.22, 1.25, H - 0.12]) p.caja({ tam: [W, 0.09, 0.07], en: [0, y, -0.02], color: c2 });
  const n = 13, x0 = -W / 2 + 0.2, paso = (W - 0.4) / (n - 1), doblados = [5, 7];
  for (let i = 0; i < n; i++) {
    if (doblados.includes(i)) continue;
    const x = x0 + i * paso;
    p.cilindro({ radio: 0.022, alto: H - 0.08, lados: 6, en: [x, 0.02, 0], color: c, funde: true });
    p.cilindro({ radio: 0.04, radio2: 0.002, alto: 0.16, lados: 5, en: [x, H - 0.06, 0], color: c2, funde: true });
  }
  // los dos barrotes doblados, abiertos hacia los lados y un poco hacia delante
  for (const [i, s, nombre] of [[5, -1, 'barrote_izq'], [7, 1, 'barrote_der']]) {
    const x = x0 + i * paso, b = p.parte(nombre, { en: [0, 0, 0] });
    b.tubo({ puntos: [[x, 0.02, 0], [x, 0.7, 0], [x + s * 0.2, 1.25, 0.1], [x + s * 0.34, 1.75, 0.2], [x + s * 0.28, 2.2, 0.16]], radio: 0.026, lados: 6, color: c, curva: true });
  }
  return p.fin();
});
