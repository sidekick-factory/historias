// Panelado de madera noble para una pared: friso de paneles con moldura hasta `alto` y cornisa dorada con dentículos arriba (`cornisa` = altura de la cornisa, 0 la quita). Espalda en z = 0, mira a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('desp_panelado', {
  mundo: 'comun',
  desc: 'Panelado de madera oscura de pared (largo × alto 0,95 m) con paneles en relieve, rodapié y remate; cornisa dorada con dentículos opcional. Espalda en z=0, mira a +Z.',
  op: { largo: 7, alto: 0.95, color: '#6e3417', oro: '#e8b042', cornisa: 0 },
}, (o) => {
  const p = new Pieza('desp_panelado', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, mad = tex.madera({ color: o.color, metros: 1 });
  p.caja({ tam: [L, H, 0.05], textura: mad });
  p.caja({ tam: [L, 0.13, 0.08], color: tono(o.color, 0.8), funde: true });
  p.caja({ tam: [L, 0.07, 0.1], en: [0, H, 0], color: tono(o.color, 1.15) });
  const n = Math.max(1, Math.round(L / 0.8)), pw = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + (i + 0.5) * pw;
    p.caja({ tam: [pw - 0.2, H - 0.34, 0.03], en: [x, 0.19, 0.04], color: tono(o.color, 1.22), funde: true });
    p.caja({ tam: [pw - 0.32, H - 0.46, 0.03], en: [x, 0.25, 0.058], color: tono(o.color, 0.9), funde: true, tinta: false });
  }
  if (o.cornisa > 0) {
    const y = o.cornisa;
    p.caja({ tam: [L, 0.1, 0.16], en: [0, y, 0], color: o.oro, emite: o.oro, fuerza: 0.1 });
    p.caja({ tam: [L, 0.05, 0.22], en: [0, y - 0.05, 0], color: tono(o.oro, 0.85), funde: true });
    const m = Math.floor(L / 0.11);
    for (let i = 0; i < m; i++) p.caja({ tam: [0.05, 0.05, 0.05], en: [-L / 2 + 0.06 + i * ((L - 0.12) / (m - 1)), y - 0.1, 0.1], color: tono(o.oro, 1.1), funde: true, tinta: false });
  }
  return p.fin();
});
