// Sillón de despacho de cuero burdeos con respaldo alto tapizado y botones dorados (0,95 m de ancho, 1,45 de alto). Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('desp_sillon', {
  mundo: 'comun',
  desc: 'Sillón de despacho de cuero con respaldo alto y botones dorados (0,95 × 1,45 m; asiento a 0,5). Mira a +Z.',
  op: { color: '#a3212f', madera: '#4a2410', oro: '#f0b93a' },
}, (o) => {
  const p = new Pieza('desp_sillon');
  const w = 0.95, d = 0.8;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.07, 0.2, 0.07], en: [sx * (w / 2 - 0.08), 0, sz * (d / 2 - 0.08)], color: o.madera, funde: sx + sz > -2 });
  p.caja({ tam: [w, 0.16, d], en: [0, 0.2, 0], color: o.madera });
  p.caja({ tam: [w - 0.2, 0.15, d - 0.12], en: [0, 0.36, 0.03], color: o.color });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.15, 0.3, d - 0.1], en: [s * (w / 2 - 0.075), 0.36, 0], color: tono(o.color, 0.9) });
    p.cilindro({ radio: 0.085, alto: d - 0.1, lados: 12, gira: [90, 0, 0], centro: true, en: [s * (w / 2 - 0.075), 0.7, 0], color: tono(o.color, 1.05) });
  }
  // respaldo alto con coronación redondeada
  const a = [];
  for (let i = 0; i <= 12; i++) { const t = Math.PI - (i / 12) * Math.PI; a.push([Math.cos(t) * (w / 2 - 0.02), 1.2 + Math.sin(t) * 0.25]); }
  p.extrusion({ forma: [[-(w / 2 - 0.02), 0.5], [w / 2 - 0.02, 0.5], ...a.slice().reverse()], fondo: 0.16, en: [0, 0, -d / 2 + 0.1], color: o.color, bisel: 0.02 });
  p.cilindro({ radio: 0.4, alto: 0.02, lados: 18, gira: [90, 0, 0], centro: true, en: [0, 1.0, -d / 2 + 0.2], escala: [1, 1, 1], color: tono(o.color, 1.12), funde: true });
  for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) p.esfera({ radio: 0.018, en: [c * 0.14 + (r % 2) * 0.07, 0.72 + r * 0.22, -d / 2 + 0.2], lados: 6, color: o.oro, emite: o.oro, fuerza: 0.2, funde: true, tinta: false });
  return p.fin();
});
