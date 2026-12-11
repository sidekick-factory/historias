// Bolas de papel arrugado tiradas por el suelo (alrededor de una papelera).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_bolas', {
  mundo: 'comun',
  desc: 'Bolas de papel arrugado esparcidas por el suelo en un radio `radio` m. Pegadas al suelo.',
  op: { n: 7, radio: 0.5, semilla: 1 },
}, (o) => {
  const p = new Pieza('piso_bolas');
  let s = o.semilla * 4421 + 7;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.283, d = 0.12 + r() * o.radio, rr = 0.045 + r() * 0.04;
    p.esfera({ radio: rr, en: [Math.cos(a) * d, rr * 0.8, Math.sin(a) * d], escala: [1, 0.9, 1], plana: true, color: r() < 0.25 ? '#ffe9b0' : '#f6f2e4' });
  }
  return p.fin();
});
