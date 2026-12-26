// Bandera de EE. UU. de 45 estrellas (la de 1900) en asta de madera con pomo dorado y pie redondo: 2,7 m. Se ve desde +Z.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texBandera(izq) {
  return texturaPropia('desp_bandera_45' + (izq ? 'i' : ''), null, [512, 336], (g, w, h) => {
    if (izq) { g.translate(w, 0); g.scale(-1, 1); }
    const fr = h / 13;
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fff6e6' : '#c8202f'; g.fillRect(0, i * fr, w, fr + 1); }
    const cw = w * 0.42, ch = fr * 7;
    g.fillStyle = '#1f3c9e'; g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#fff6e6';
    for (let f = 0; f < 5; f++) for (let c = 0; c < 9; c++) { if (c % 2 && f === 4) continue; g.beginPath(); g.arc(cw * (0.07 + c * 0.108), ch * (0.12 + f * 0.19) + (c % 2 ? 0 : 0), 6, 0, 7); g.fill(); }
  });
}

registrar('desp_bandera', {
  mundo: 'comun',
  desc: 'Bandera de EE. UU. (45 estrellas) en asta con pie, 2,7 m; la tela cuelga hacia +X (o hacia −X con `izq`) con el borde ondulado. partes.tela.',
  op: { alto: 2.7, ancho: 1.2, izq: false },
}, (o) => {
  const p = new Pieza('desp_bandera');
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.1, lados: 16, color: '#5a2c14' });
  p.cilindro({ radio: 0.022, alto: o.alto - 0.1, lados: 8, en: [0, 0.1, 0], color: '#6b3a1e' });
  p.esfera({ radio: 0.045, en: [0, o.alto + 0.02, 0], lados: 10, color: '#f0b93a', emite: '#f0b93a', fuerza: 0.2 });
  const H = o.ancho * 0.62, W = o.ancho, tela = p.parte('tela', { en: [o.izq ? -0.02 - W : 0.02, o.alto - 0.1 - H, 0.03], gira: [0, o.izq ? 8 : -8, 0] });
  const pts = [];
  const n = 14;
  for (let i = 0; i <= n; i++) pts.push([(i / n) * W, H + 0.04 * Math.sin(i * 0.9)]);
  for (let i = n; i >= 0; i--) pts.push([(i / n) * W, 0.04 * Math.sin(i * 0.9 + 0.5) - 0.02]);
  tela.extrusion({ forma: pts, fondo: 0.012, textura: texBandera(o.izq), en: [0, 0, 0] });
  return p.fin();
});
