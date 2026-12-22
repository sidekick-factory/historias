// Muro blanco recién enlucido con su caballete y tablón de yesero (3,2 m de ancho, 2,3 de alto). Mira a +Z; en reposo el
// enlucido está completo (el plano puede revelar el revoco con `escala` en la parte `capa`, que es la mano de yeso).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('obra_muroyeso', { mundo: 'comun', desc: 'Muro de ladrillo enlucido de yeso blanco con caballete, tablón y llana (3,2 × 2,3 m).', op: { ancho: 3.2, alto: 2.3, yeso: '#fbf7ee' } }, (o) => {
  const p = new Pieza('obra_muroyeso', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.2, 0.18, 0.5], en: [0, 0, 0], color: '#a69d8c' });
  p.caja({ tam: [W, H, 0.3], en: [0, 0.18, 0], textura: tex.ladrillo({ color: '#bf8052', junta: '#6e5545', metros: 1.6 }) });
  const capa = p.parte('capa', { en: [0, 0, 0] });
  capa.caja({ tam: [W - 0.05, H - 0.3, 0.06], en: [0, 0.18, 0.17], textura: tex.enlucido({ color: o.yeso, metros: 2 }) });
  // borde de brocha irregular: tres manchas de yeso a medio extender arriba
  capa.caja({ tam: [W * 0.4, 0.32, 0.055], en: [-W * 0.27, H - 0.12, 0.17], color: tono(o.yeso, 0.97) });
  capa.caja({ tam: [W * 0.25, 0.22, 0.055], en: [W * 0.3, H - 0.02, 0.17], color: tono(o.yeso, 0.97) });
  // caballetes y tablón con yeso
  for (const x of [-W / 2 + 0.2, W / 2 - 0.2]) { p.caja({ tam: [0.08, 0.9, 0.08], en: [x, 0, 0.9], gira: [0, 0, 8], color: '#8a5a34' }); p.caja({ tam: [0.08, 0.9, 0.08], en: [x, 0, 1.3], gira: [0, 0, -8], color: '#8a5a34' }); }
  p.caja({ tam: [W - 0.2, 0.06, 0.55], en: [0, 0.86, 1.1], textura: tex.tablones({ color: '#b98a55', tablas: 3, vertical: false, metros: 1.4 }) });
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.07, lados: 14, en: [-0.45, 0.92, 1.1], color: '#fbf7ee' });
  p.caja({ tam: [0.3, 0.01, 0.12], en: [0.5, 0.925, 1.05], color: '#a9afb8' });
  return p.fin();
});
