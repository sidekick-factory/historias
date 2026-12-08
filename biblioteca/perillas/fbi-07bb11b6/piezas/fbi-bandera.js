// Bandera de barras y estrellas en su asta de despacho, con peana y remate dorado.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

const texBandera = () => texturaPropia('fbi_bandera', null, [380, 512], (g, w, h) => {
  // colgada: las barras van en vertical (la bandera cae del travesaño)
  const n = 13, s = w / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#f6f3ea' : '#d0283a'; g.fillRect(i * s, 0, s + 1, h); }
  const cw = s * 7, ch = h * 0.42;
  g.fillStyle = '#2456c8'; g.fillRect(0, 0, cw, ch);
  g.fillStyle = '#ffffff';
  for (let f = 0; f < 9; f++) for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(14 + k * ((cw - 28) / 5) + (f % 2 ? 8 : 0), 14 + f * ((ch - 28) / 8), 4.2, 0, 7); g.fill(); }
});

registrar('fbi_bandera', {
  mundo: 'actual',
  desc: 'Bandera de EE. UU. colgada de un asta de despacho de 2,5 m con peana; la tela cae plegada a la derecha del asta (+X). Mira a +Z.',
  op: { alto: 2.5, ancho: 0.9, largo: 1.25, madera: '#5b3420', oro: '#f2c230' },
}, (o) => {
  const p = new Pieza('fbi_bandera');
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.08, lados: 14, color: o.madera });
  p.cilindro({ radio: 0.025, alto: o.alto - 0.1, en: [0, 0.08, 0], lados: 8, color: o.madera });
  p.esfera({ radio: 0.05, en: [0, o.alto + 0.0, 0], lados: 10, color: o.oro, emite: o.oro, fuerza: 0.15 });
  p.cilindro({ radio: 0.012, alto: o.ancho + 0.08, centro: true, gira: [0, 0, 90], en: [o.ancho / 2, o.alto - 0.12, 0], lados: 6, color: o.oro });
  // tres paños en zigzag (pliegues)
  const t = texBandera(), w3 = o.ancho / 3, yc = o.alto - 0.12 - o.largo / 2;
  for (let i = 0; i < 3; i++) {
    const ang = i % 2 ? -22 : 22;
    p.plano({ tam: [w3 / Math.cos(ang * Math.PI / 180), o.largo], en: [w3 * (i + 0.5), yc, i % 2 ? 0.0 : 0.035], gira: [0, ang, 0], textura: t, uv: [i / 3, 0, 1 / 3, 1], dobleCara: true, funde: i > 0 });
  }
  return p.fin();
});
