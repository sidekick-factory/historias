// Bolas de papel arrugado por el suelo (formularios tirados que no entraron en la papelera).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salon_bolas', { mundo: 'comun', desc: 'Tres o cuatro bolas de papel arrugado sobre el suelo (en un radio de 0,4 m).',
  op: { n: 3, color: '#fbf7ec', semilla: 1 } }, (o) => {
  const p = new Pieza('salon_bolas');
  let s = o.semilla * 9301 + 49297;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    const a = r() * Math.PI * 2, d = 0.1 + r() * 0.3, rad = 0.06 + r() * 0.03;
    p.esfera({ radio: rad, achata: 0.85, en: [Math.cos(a) * d, rad * 0.85, Math.sin(a) * d], color: o.color, plana: true });
  }
  return p.fin();
});
