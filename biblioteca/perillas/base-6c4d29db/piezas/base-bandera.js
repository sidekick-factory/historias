// Mástil con la bandera de EE. UU. (1,9 × 1 m), la tela hacia +X y de cara a +Z.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const usa = () => texturaPropia('base-bandera-usa', null, [570, 300], (g, w, h) => {
  for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#c8202e'; g.fillRect(0, (i * h) / 13, w, h / 13 + 1); }
  const cw = w * 0.4, ch = (h * 7) / 13; g.fillStyle = '#2a3a8c'; g.fillRect(0, 0, cw, ch);
  g.fillStyle = '#ffffff';
  for (let f = 0; f < 9; f++) for (let c = 0; c < (f % 2 ? 5 : 6); c++) {
    const x = (c + (f % 2 ? 1 : 0.5)) * (cw / 6), y = (f + 0.7) * (ch / 10);
    g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? 3 : 7.5; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill();
  }
});

registrar('base_bandera', {
  mundo: 'actual',
  desc: 'Mástil de `alto` m con la bandera de EE. UU. (1,9 × 1 m) ondeando un poco hacia +X; de cara a +Z.',
  op: { alto: 7 },
}, (o) => {
  const p = new Pieza('base_bandera');
  p.cilindro({ radio: 0.22, alto: 0.3, lados: 10, color: '#9a9ca6' });
  p.cilindro({ radio: 0.05, radio2: 0.035, alto: o.alto, lados: 8, color: '#d9dbe2' });
  p.esfera({ radio: 0.09, en: [0, o.alto + 0.06, 0], color: '#f2c230' });
  // tela en tres paños con un pliegue suave
  const t = usa(), y = o.alto - 0.55, tramos = [[0, 0.65, 10], [0.65, 1.3, -12], [1.3, 1.9, 8]];
  let x = 0.04, z = 0;
  for (const [u0, u1, g] of tramos) {
    const ancho = u1 - u0, rad = (g * Math.PI) / 180, cx = x + Math.cos(rad) * ancho / 2, cz = z - Math.sin(rad) * ancho / 2;
    p.plano({ tam: [ancho, 1.0], en: [cx, y, cz], gira: [0, g, 0], textura: t, uv: [u0 / 1.9, 0, ancho / 1.9, 1], dobleCara: true, funde: u0 > 0 });
    x += Math.cos(rad) * ancho; z -= Math.sin(rad) * ancho;
  }
  return p.fin();
});
