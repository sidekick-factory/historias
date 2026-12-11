// Banco de público de sala de juicios: respaldo alto hacia +Z (la cámara ve el respaldo), asiento hacia -Z, con cojín.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_banca', {
  mundo: 'comun',
  desc: 'Banco de público de iglesia/tribunal (largo 3 m, 0,95 de alto): respaldo de paneles hacia +Z, extremos tallados y cojín de color.',
  op: { largo: 3, color: '#a85a22', cojin: '#2a55c0' },
}, (o) => {
  const p = new Pieza('juzgado_banca');
  const L = o.largo, t = util.tono, c = o.color;
  p.caja({ tam: [L, 0.46, 0.5], en: [0, 0, -0.05], color: t(c, 0.8) });
  p.caja({ tam: [L, 0.06, 0.52], en: [0, 0.46, -0.1], textura: tex.madera({ color: c, metros: 1.2 }) });
  p.caja({ tam: [L - 0.3, 0.05, 0.4], en: [0, 0.52, -0.12], color: o.cojin });
  p.caja({ tam: [L, 0.5, 0.07], en: [0, 0.5, 0.2], textura: tex.madera({ color: t(c, 1.1), metros: 1.2 }) });
  const n = Math.round(L / 0.5);
  for (let i = 0; i < n; i++) p.caja({ tam: [L / n - 0.1, 0.34, 0.03], en: [-L / 2 + (L / n) * (i + 0.5), 0.58, 0.25], color: t(c, 0.72) });
  p.caja({ tam: [L, 0.06, 0.1], en: [0, 0.99, 0.19], color: t(c, 1.15) });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 1.1, 0.58], en: [s * (L / 2 + 0.02), 0, 0], color: t(c, 0.95) });
    p.esfera({ radio: 0.07, en: [s * (L / 2 + 0.02), 1.15, 0.1], lados: 8, color: '#f2b51d' });
  }
  return p.fin();
});
