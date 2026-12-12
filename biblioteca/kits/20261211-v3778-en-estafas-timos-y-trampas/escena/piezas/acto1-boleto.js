// Un boleto de lotería suelto (0,30 × 0,20 m) con «$1» grande, de cara a +Z. Origen: su centro, z = 0. (acto1: lluvia del gancho y el «$1» del plano 3)
import { Pieza, registrar } from '../motor/src/motor.js';
registrar('acto1_boleto', {
  mundo: 'actual',
  desc: 'Boleto de lotería suelto de 0,30 × 0,20 m: papel crema, franja naranja, cuatro bolitas y «$1» grande en rojo. Mira a +Z, origen en su centro.',
  op: { texto: '$1', color: '#fff1c9' },
}, (o) => {
  const p = new Pieza('acto1_boleto');
  p.caja({ tam: [0.30, 0.20, 0.012], centro: true, color: o.color });
  p.caja({ tam: [0.285, 0.045, 0.004], en: [0, 0.07, 0.007], centro: true, color: '#f08a1c', funde: true });
  p.cartel({ tam: [0.17, 0.115], texto: o.texto, fondo: o.color, colorTexto: '#d6221c', borde: o.color, en: [-0.045, -0.025, 0.009] });
  const cs = ['#e23b3b', '#2e86de', '#2fae4f', '#f2b705'];
  cs.forEach((c, i) => p.caja({ tam: [0.03, 0.03, 0.004], en: [0.085 + (i % 2) * 0.038 - 0.019, -0.01 - Math.floor(i / 2) * 0.05, 0.007], centro: true, color: c, funde: true }));
  return p.fin();
});
