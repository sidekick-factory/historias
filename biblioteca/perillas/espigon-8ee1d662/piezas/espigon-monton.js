// Montón de escombros del espigón: sillares, trozos de columna y vigas.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('espigon_monton', { mundo: 'medieval', desc: 'Montón de escombros (~2 m): piedras facetadas, un tambor de columna y vigas que asoman. `n` piedras, `vigas` número de vigas.', op: { n: 9, vigas: 2, columna: true, semilla: 1, tam: 1 } }, (o) => {
  const p = new Pieza('espigon_monton');
  const r = azar(o.semilla), k = o.tam;
  for (let i = 0; i < o.n; i++) {
    const a = r() * Math.PI * 2, d = r.entre(0, 0.8) * k, h = Math.max(0, 0.55 - d * 0.5) * k;
    if (i % 3 === 2) p.caja({ tam: [0.6 * k, 0.4 * k, 0.45 * k], en: [Math.cos(a) * d, h, Math.sin(a) * d], gira: [r.entre(-12, 12), r() * 90, r.entre(-12, 12)], color: tono('#c9c2b4', r.entre(0.9, 1.1)) });
    else p.esfera({ radio: r.entre(0.3, 0.5) * k, lados: 7, plana: true, en: [Math.cos(a) * d, h + 0.2 * k, Math.sin(a) * d], escala: [1.2, 0.8, 1], gira: [0, r() * 360, 0], color: tono(i % 2 ? '#a8a49a' : '#c7b48f', r.entre(0.85, 1.12)) });
  }
  if (o.columna) p.cilindro({ radio: 0.26 * k, alto: 1.1 * k, en: [0.5 * k, 0.5 * k, 0.25 * k], gira: [8, 20, 90], centro: true, lados: 12, color: '#efe8da' });
  for (let i = 0; i < o.vigas; i++) p.caja({ tam: [0.16 * k, 0.16 * k, 2.1 * k], en: [r.entre(-0.4, 0.4) * k, 0.55 * k, r.entre(-0.3, 0.3) * k], gira: [r.entre(-30, -12), r() * 180, r.entre(-6, 6)], color: tono('#8a5a33', r.entre(0.85, 1.1)) });
  return p.fin();
});
