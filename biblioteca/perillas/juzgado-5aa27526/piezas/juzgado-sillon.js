// Sillón alto del juez, de cuero rojo con tachuelas doradas. Mira a +Z. Base en y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_sillon', {
  mundo: 'comun',
  desc: 'Sillón de juez de respaldo alto y curvo (0,95 m de ancho, 1,75 de alto) en cuero rojo con tachuelas doradas.',
  op: { color: '#c1262d', ancho: 0.95 },
}, (o) => {
  const p = new Pieza('juzgado_sillon');
  const W = o.ancho, t = util.tono, c = o.color;
  p.caja({ tam: [W - 0.2, 0.1, 0.7], en: [0, 0.4, 0.1], color: '#6e3a17' });
  p.caja({ tam: [W - 0.2, 0.12, 0.64], en: [0, 0.5, 0.1], color: t(c, 1.05) });
  const forma = [[-W / 2, 0], [W / 2, 0], [W / 2, 1.3], [W * 0.38, 1.6], [W * 0.18, 1.74], [-W * 0.18, 1.74], [-W * 0.38, 1.6], [-W / 2, 1.3]];
  p.extrusion({ forma, fondo: 0.14, en: [0, 0.4, -0.2], color: t(c, 0.95), bisel: 0.03 });
  const forma2 = forma.map(([x, y]) => [x * 0.8, 0.12 + (y - 0) * 0.84]);
  p.extrusion({ forma: forma2, fondo: 0.05, en: [0, 0.42, -0.11], color: c });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 0.38, 0.62], en: [s * (W / 2 - 0.05), 0.42, 0.1], color: '#6e3a17' });
    p.caja({ tam: [0.14, 0.07, 0.68], en: [s * (W / 2 - 0.05), 0.78, 0.08], color: t(c, 1.0) });
    p.caja({ tam: [0.1, 0.4, 0.1], en: [s * (W / 2 - 0.1), 0, 0.3], color: '#4a2410' });
  }
  for (let i = 0; i < 7; i++) p.esfera({ radio: 0.022, en: [-0.3 + i * 0.1, 1.8, -0.02], lados: 6, color: '#f2b51d', funde: true, tinta: false });
  return p.fin();
});
