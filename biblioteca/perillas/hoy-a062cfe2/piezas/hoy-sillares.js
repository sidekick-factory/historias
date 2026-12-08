// Restos de la calzada vieja: sillares, tambores de columna y una viga, medio enterrados en la arena.
// Origen en el centro del montón; los bloques asoman entre 0,3 y 0,9 m (se hunden 0,25 m bajo y = 0).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { azar, tono } = util;

registrar('hoy_sillares', {
  mundo: 'medieval',
  desc: 'Montón de sillares viejos, tambores de columna y una viga medio enterrados en la arena (radio ~1,6 m).',
  op: { n: 7, radio: 1.5, alto: 0.9, color: '#e3cfa6', semilla: 1 },
}, (o) => {
  const p = new Pieza('hoy_sillares', { tinta: 'objeto' });
  const r = azar(o.semilla), t = tex.sillares({ color: o.color });
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.283, d = o.radio * Math.sqrt(r()), x = Math.cos(a) * d, z = Math.sin(a) * d, k = r.entre(0.55, 1);
    const h = o.alto * k;
    if (i % 4 === 2) p.cilindro({ radio: 0.38 * k + 0.1, alto: h * 0.8, lados: 12, en: [x, -0.25, z], gira: [r.entre(-14, 14), 0, r.entre(-14, 14)], color: '#eadfc8' });
    else p.caja({ tam: [r.entre(0.6, 1.1), h + 0.25, r.entre(0.45, 0.8)], en: [x, -0.25, z], gira: [r.entre(-6, 6), r() * 90, r.entre(-8, 8)], textura: t, tinte: tono('#ffffff', r.entre(0.9, 1.05)) });
  }
  p.caja({ tam: [0.2, 0.2, 2.1], en: [o.radio * 0.4, 0.1, o.radio * 0.5], gira: [0, 30, 4], color: '#8a5a33' });
  return p.fin();
});
