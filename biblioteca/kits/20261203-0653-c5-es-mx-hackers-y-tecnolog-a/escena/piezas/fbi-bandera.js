import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const texBandera = texturaPropia('fbi_bandera_tex', null, [256, 160], (g, w, h) => {
  const rojo = '#c3222f', blanco = '#f6f3ea';
  const fr = h / 13;
  for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? blanco : rojo; g.fillRect(0, i * fr, w, fr + 1); }
  g.fillStyle = '#26408f'; g.fillRect(0, 0, w * 0.42, fr * 7);
  g.fillStyle = '#ffffff';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { g.beginPath(); g.arc(12 + c * 20 + (r % 2) * 10, 12 + r * 17, 3.2, 0, 6.3); g.fill(); }
});

// Bandera de las barras y estrellas en asta con base, colgando hacia abajo y un poco recogida. Mira a +Z.
registrar('fbi_bandera', { mundo: 'actual', desc: 'Bandera en asta con pie (alto 2,3 m), tela de 1,1 x 0,7.', op: { alto: 2.3, largo: 1.1, lado: 1 } }, (o) => {
  const p = new Pieza('fbi_bandera');
  p.cilindro({ radio: 0.2, alto: 0.06, lados: 14, color: '#2c2e3a' });
  p.cilindro({ radio: 0.022, alto: o.alto, lados: 8, color: '#b88a2a' });
  p.esfera({ radio: 0.045, en: [0, o.alto + 0.04, 0], lados: 8, color: '#f2c230' });
  const al = o.largo * 0.64, L = o.lado < 0 ? -1 : 1;
  p.caja({ tam: [o.largo, 0.03, 0.03], en: [L * (o.largo / 2 + 0.02), o.alto - 0.1, 0.02], color: '#b88a2a', tinta: false });
  p.plano({ tam: [o.largo, al], en: [L * (o.largo / 2 + 0.03), o.alto - 0.12 - al / 2, 0.03], textura: texBandera, dobleCara: true });
  return p.fin();
});
