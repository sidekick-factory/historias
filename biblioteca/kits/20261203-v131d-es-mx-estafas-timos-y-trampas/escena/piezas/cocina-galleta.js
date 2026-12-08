// Galleta redonda con pepitas de chocolate (plató cocina). De pie mira a +Z; `tumbada` la deja plana sobre una mesa.
// `mordida` le quita un bocado. El montador puede llevarla a la mano del niño con `lleva`.
//   ['cocina-galleta', { en: [x, 0.95, z], tumbada: true }]
import { Pieza, registrar } from '../motor/src/motor.js';

const CHIPS = [[0.35, 0.3], [-0.4, 0.25], [0.05, -0.1], [-0.2, -0.5], [0.45, -0.35], [-0.5, -0.15], [0.1, 0.55]];

/** Dibuja una galleta en la Pieza `p` (cara a +Z, centro en `en`). La usa también el tarro. */
export function galleta(p, { en = [0, 0, 0], gira = [0, 0, 0], radio = 0.07, color = '#f5b955', mordida = false } = {}) {
  const g = new Pieza('galleta');
  const n = 20, forma = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, r = radio * (1 + (i % 2 ? 0.03 : -0.02));
    let x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (mordida) { const dx = x - radio * 0.85, dy = y - radio * 0.55; const d = Math.hypot(dx, dy); if (d < radio * 0.55) { const k = (radio * 0.55) / d; x = radio * 0.85 + dx * k; y = radio * 0.55 + dy * k; } }
    forma.push([x, y]);
  }
  const grosor = radio * 0.3;
  g.extrusion({ forma, fondo: grosor, bisel: radio * 0.06, color });
  for (const [cx, cy] of CHIPS) {
    if (mordida && Math.hypot(cx - 0.85, cy - 0.55) < 0.6) continue;
    g.esfera({ radio: radio * 0.14, achata: 0.55, en: [cx * radio, cy * radio, grosor / 2 + radio * 0.05], lados: 6, color: '#4a2412', tinta: false, funde: true });
  }
  p.pon(g.fin(), { en, gira });
  return p;
}

registrar('cocina-galleta', { mundo: 'comun', desc: 'Galleta de pepitas de chocolate (0,14 m). De pie mira a +Z; `tumbada` plana (origen en su base).', op: { radio: 0.07, color: '#f5b955', tumbada: false, mordida: false } }, (o) => {
  const p = new Pieza('cocina-galleta');
  if (o.tumbada) galleta(p, { en: [0, o.radio * 0.2, 0], gira: [-90, 0, 0], radio: o.radio, color: o.color, mordida: o.mordida });
  else galleta(p, { en: [0, o.radio, 0], radio: o.radio, color: o.color, mordida: o.mordida });
  return p.fin();
});
