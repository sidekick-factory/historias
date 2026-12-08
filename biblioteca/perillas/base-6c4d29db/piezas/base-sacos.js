// Parapeto de sacos terreros: hileras al tresbolillo a lo largo de X.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('base_sacos', {
  mundo: 'actual',
  desc: 'Parapeto de sacos terreros (`largo` m a lo largo de X, `filas` hileras de 0,22 m). Centrado.',
  op: { largo: 2.7, filas: 4, color: '#c8b07a', semilla: 1 },
}, (o) => {
  const p = new Pieza('base_sacos');
  const r = util.azar(o.semilla), L = 0.9;
  for (let f = 0; f < o.filas; f++) {
    const n = Math.max(1, Math.round(o.largo / L) - (f % 2)), x0 = -((n - 1) * L) / 2;
    for (let i = 0; i < n; i++) {
      const c = util.tono(o.color, r.entre(0.82, 1.08));
      p.esfera({ radio: 0.3, achata: 0.42, escala: [1.48, 1, 1.0], en: [x0 + i * L + r.entre(-0.03, 0.03), 0.12 + f * 0.22, r.entre(-0.03, 0.03)], gira: r.entre(-4, 4), color: c, lados: 14 });
    }
  }
  return p.fin();
});
