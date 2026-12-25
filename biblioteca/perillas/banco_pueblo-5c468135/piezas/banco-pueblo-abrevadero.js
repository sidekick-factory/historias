// Abrevadero de madera con agua y un poste para atar caballos (2,2 m de largo a lo largo de X). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('pueblo_abrevadero', {
  mundo: 'comun',
  desc: 'Abrevadero de madera con agua (2,2 m a lo largo de X) y poste para atar caballos.',
  op: { largo: 2.2, color: '#a9703c' },
}, (o) => {
  const p = new Pieza('pueblo_abrevadero');
  const L = o.largo, m = tex.tablones({ color: o.color, tablas: 3, vertical: false, metros: 1.2 });
  p.caja({ tam: [L, 0.6, 0.7], en: [0, 0.1, 0], textura: m });
  p.caja({ tam: [L - 0.16, 0.04, 0.54], en: [0, 0.66, 0], color: '#4a9fe0', emite: '#4a9fe0', fuerza: 0.12, tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.12, 0.2, 0.78], en: [s * (L / 2 - 0.1), 0, 0], color: '#5a3a22' });
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 1.3, 0.14], en: [s * (L / 2 + 0.25), 0, 0.1], color: '#6b4a2f' });
  p.caja({ tam: [L + 0.8, 0.09, 0.09], en: [0, 1.0, 0.1], color: '#5a3a22' });
  return p.fin();
});
