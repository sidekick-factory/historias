// Isla de arena del atolón: laguna clara, orilla de arena mojada y arena seca encima. Superficie de arena en y = 0,02; el mar va en y = -0,22.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function blob(rx, rz, n, sem, rug) {
  const f = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + rug * (Math.sin(a * 3 + sem) * 0.5 + Math.sin(a * 5 + sem * 2.3) * 0.3 + Math.sin(a * 2 + sem * 0.7) * 0.4);
    f.push([Math.cos(a) * rx * r, Math.sin(a) * rz * r]);
  }
  return f;
}

registrar('midway_isla', { mundo: 'comun', desc: 'Islote de arena de ~14x10 m con laguna turquesa y orilla de arena mojada; superficie en y=0,02.', op: { rx: 7, rz: 5, arena: '#ecd9a0', orilla: '#c9a96a', laguna: '#46d4d0' } }, (o) => {
  const p = new Pieza('midway_isla', { tinta: 'suelo' });
  const forma = (k, s) => blob(o.rx * k, o.rz * k, 40, s, 0.06);
  // laguna: aguas someras claras alrededor (justo sobre el mar)
  p.extrusion({ forma: forma(1.5, 1.1), fondo: 0.02, en: [0, -0.2, -0.5], gira: [-90, 0, 0], color: o.laguna, sombra: false, tinta: false });
  p.extrusion({ forma: forma(1.28, 1.1), fondo: 0.02, en: [0, -0.17, -0.5], gira: [-90, 0, 0], color: tono(o.laguna, 1.18), sombra: false, tinta: false });
  // arena mojada (orilla) y arena seca
  p.extrusion({ forma: forma(1.06, 1.1), fondo: 0.3, en: [0, -0.25, -0.5], gira: [-90, 0, 0], color: o.orilla, tinta: false });
  p.extrusion({ forma: forma(0.95, 1.1), fondo: 0.3, en: [0, -0.19, -0.5], gira: [-90, 0, 0], color: tono(o.orilla, 0.9), tinta: false });
  p.extrusion({ forma: forma(0.86, 1.1), fondo: 0.3, en: [0, -0.13, -0.5], gira: [-90, 0, 0], color: o.arena, tinta: false });
  // montículos de arena y matas
  for (const [x, z, r, a] of [[-4.6, -3.2, 1.5, 0.35], [4.4, -3.6, 1.8, 0.3], [5.8, 1.2, 1.1, 0.3], [-5.6, 1.8, 1.2, 0.3], [0.5, -4.4, 1.6, 0.3]]) {
    p.esfera({ radio: r, achata: a, media: true, en: [x, 0.0, z], lados: 14, color: tono(o.arena, 1.04), tinta: false });
  }
  for (const [x, z, s] of [[-6.1, -0.6, 1], [5.9, -1.7, 1.2], [-3.4, -4.1, 0.9], [3.0, 2.9, 0.8], [-2.2, 3.4, 1]]) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + s;
      p.cilindro({ radio: 0.04, radio2: 0.005, alto: 0.55 * s, en: [x + Math.cos(a) * 0.1, 0.0, z + Math.sin(a) * 0.1], gira: [Math.sin(a) * 28, 0, -Math.cos(a) * 28], lados: 4, color: i % 2 ? '#5aa23a' : '#7cbc3c', tinta: false });
    }
  }
  // huellas / conchas / piedrecillas (detalle de primer término)
  for (const [x, z, c] of [[-2.5, 2.6, '#f4f0e6'], [2.1, 3.1, '#f2b6a0'], [0.4, 3.5, '#f4f0e6'], [3.9, 1.6, '#9a8a70'], [-4.1, 0.6, '#8a7c66']]) {
    p.esfera({ radio: 0.07, achata: 0.5, en: [x, 0.03, z], lados: 6, color: c });
  }
  return p.fin();
});
