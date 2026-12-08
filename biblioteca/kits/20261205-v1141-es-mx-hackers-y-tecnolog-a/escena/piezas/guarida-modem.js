// Módem de acoplador acústico de los 80: caja con dos ventosas de goma donde se encaja el auricular del teléfono,
// pilotos que parpadean, y el teléfono de sobremesa al lado (con su cable rizado).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('guarida_modem', {
  mundo: 'actual',
  desc: 'Módem de acoplador acústico (0,42 × 0,26 m) con el auricular del teléfono encajado en sus ventosas, pilotos que parpadean (partes.pilotos) y el teléfono al lado. Mira a +Z.',
  op: { color: '#c9c2a8', telefono: '#d23a4a', telefonoAl: true },
}, (o) => {
  const p = new Pieza('guarida_modem');
  p.caja({ tam: [0.42, 0.08, 0.26], color: o.color });
  p.caja({ tam: [0.4, 0.02, 0.06], en: [0, 0.03, 0.131], color: '#2a2630', funde: true });
  for (const x of [-0.12, 0.12]) p.cilindro({ radio: 0.065, radio2: 0.055, alto: 0.05, lados: 14, en: [x, 0.08, -0.02], color: '#24222c' });
  // el auricular encima (de ventosa a ventosa)
  p.caja({ tam: [0.36, 0.05, 0.07], en: [0, 0.13, -0.02], color: o.telefono });
  for (const x of [-0.12, 0.12]) p.cilindro({ radio: 0.055, alto: 0.035, lados: 12, en: [x, 0.1, -0.02], color: o.telefono, funde: true });
  const pil = p.parte('pilotos', { en: [0, 0.04, 0.162] });
  const cols = ['#49ffa1', '#ff3b4a', '#ffe14a', '#49ffa1'];
  cols.forEach((c, i) => pil.esfera({ radio: 0.011, en: [-0.15 + i * 0.05, 0, 0], lados: 6, emite: c, fuerza: 2.6, tinta: false, sombra: false }));
  p.anima((t, g) => { const P = g.userData.partes.pilotos; P.visible = Math.floor(t * 5 + 0.5) % 4 !== 3; });
  if (o.telefonoAl) {
    // base del teléfono con su disco
    p.caja({ tam: [0.22, 0.09, 0.22], en: [0.36, 0, 0.0], gira: [0, -10, 0], color: o.telefono });
    p.cilindro({ radio: 0.07, alto: 0.012, lados: 16, en: [0.36, 0.09, 0.02], color: tono(o.telefono, 1.25), funde: true });
    p.cilindro({ radio: 0.022, alto: 0.016, lados: 10, en: [0.36, 0.1, 0.02], color: '#f3f1ea', funde: true });
    p.tubo({ puntos: [[0.27, 0.06, 0.02], [0.24, 0.05, 0.1], [0.2, 0.03, 0.16], [0.16, 0.08, 0.06], [0.17, 0.13, -0.02]], radio: 0.008, lados: 5, color: tono(o.telefono, 0.8), tinta: false });
  }
  return p.fin();
});
