// Nave semicilíndrica de chapa (tipo Quonset): el testero con su portón mira a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('base_hangar', {
  mundo: 'actual',
  desc: 'Nave semicilíndrica de chapa (radio 4, 12 m de fondo), testero a +Z con portón y número pintado.',
  op: { radio: 4, fondo: 12, color: '#7f8a63', testero: '#bfa974', texto: 'B-12' },
}, (o) => {
  const p = new Pieza('base_hangar', { tinta: 'edificio' });
  const R = o.radio, D = o.fondo, arco = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; arco.push([Math.cos(a) * R, Math.sin(a) * R]); }
  p.extrusion({ forma: arco, fondo: D, textura: tex.chapa({ color: o.color, paneles: 1, metros: 1.2 }) });
  const t = arco.map(([x, y]) => [x * 0.985, y * 0.985]);
  p.extrusion({ forma: t, fondo: 0.1, en: [0, 0, D / 2 + 0.02], color: o.testero });
  p.caja({ tam: [3.0, 3.0, 0.08], en: [0, 0, D / 2 + 0.08], color: '#5a5f52' });
  for (let k = 1; k < 6; k++) p.caja({ tam: [3.0, 0.04, 0.03], en: [0, k * 0.5, D / 2 + 0.13], color: util.tono('#5a5f52', 0.7), funde: true });
  for (const s of [-1, 1]) p.plano({ tam: [0.8, 0.6], en: [s * 2.4, 2.2, D / 2 + 0.08], color: '#27365a', tinta: false });
  if (o.texto) p.cartel({ texto: o.texto, tam: [1.1, 0.45], en: [0, 3.35, D / 2 + 0.09], fondo: o.testero, colorTexto: '#2a2a1a', borde: o.testero });
  return p.fin();
});
