// Bordillo de piedra a lo largo de X (separa la acera de la calzada) con su cuneta oscura delante (+Z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('chicago_bordillo', { mundo: 'comun', desc: 'Bordillo de piedra a lo largo de X (largo × 0,28 m, 0,12 de alto) con cuneta en +Z.', op: { largo: 60, color: '#b7b0a2', cuneta: '#3a3e52' } }, (o) => {
  const p = new Pieza('chicago_bordillo', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, 0.12, 0.28], en: [0, 0, 0], color: o.color, sombra: false });
  p.plano({ suelo: true, tam: [o.largo, 0.35], en: [0, 0.035, 0.32], color: o.cuneta, sombra: false, tinta: false });
  return p.fin();
});
