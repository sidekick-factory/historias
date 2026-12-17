// Palanca de emergencia grande sobre un pilar blanco, con baliza roja encima.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const F = 'Nunito, sans-serif';

function placa() {
  return texturaPropia('apple_palanca_placa', null, [512, 640], (g, w, h) => {
    g.fillStyle = '#1c2236'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#eef1f7'; g.beginPath(); g.roundRect(14, 14, w - 28, h - 28, 26); g.fill();
    // cabecera
    g.fillStyle = '#2a5bd6'; g.beginPath(); g.roundRect(34, 34, w - 68, 92, 16); g.fill();
    g.fillStyle = '#ffffff'; g.font = `900 52px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GROUP CALLS', w / 2, 82);
    // ranura en semicírculo derecho (de arriba a abajo)
    const cx = w / 2, cy = 320, R = 176;
    g.lineCap = 'round'; g.strokeStyle = '#1c2236'; g.lineWidth = 46; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); g.stroke();
    g.strokeStyle = '#3b4468'; g.lineWidth = 26; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); g.stroke();
    // marcas ON / OFF
    g.font = `900 46px ${F}`;
    g.fillStyle = '#17a35a'; g.beginPath(); g.arc(cx - 40, cy - R - 2, 16, 0, 7); g.fill(); g.fillText('ON', cx - 118, cy - R + 2);
    g.fillStyle = '#d9262c'; g.beginPath(); g.arc(cx - 40, cy + R + 2, 16, 0, 7); g.fill(); g.fillText('OFF', cx - 124, cy + R + 4);
    // tornillos
    for (const [x, y] of [[40, 160], [w - 40, 160], [40, h - 40], [w - 40, h - 40]]) { g.fillStyle = '#9aa3b8'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  });
}

function peligro() {
  return texturaPropia('apple_palanca_peligro', [0.6, 0.6], [128, 128], (g, w, h) => {
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d1d24';
    for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 32, h); g.lineTo(i * 32 + 16, h); g.lineTo(i * 32 + 16 + h, 0); g.lineTo(i * 32 + h, 0); g.fill(); }
  });
}

registrar('apple_palanca', {
  mundo: 'actual',
  desc: 'Pilar blanco de 1,3 m de ancho y 2,3 de alto con una palanca grande de pared «GROUP CALLS ON/OFF» (espalda en z = 0, frente en z = 0,4; el eje de la palanca a y = 1,3, x = 0). partes.palanca: rotation.z = 0 arriba (ON), −3 abajo (OFF, pulsada). partes.baliza: sirena roja con luz, OCULTA de entrada (visible = true la enciende; parpadeo: visible = Math.floor(t*5)%2 === 0).',
  op: { color: '#f2f4f8' },
}, (o) => {
  const p = new Pieza('apple_palanca');
  p.caja({ tam: [1.3, 2.3, 0.4], en: [0, 0, 0.2], color: o.color });
  p.caja({ tam: [1.36, 0.07, 0.46], en: [0, 2.3, 0.2], color: '#cfd5e2' });
  p.caja({ tam: [1.36, 0.1, 0.46], en: [0, 0, 0.2], color: '#8e97ad' });
  p.plano({ tam: [1.3, 0.34], en: [0, 0.3, 0.402], textura: peligro(), tinta: false, sombra: false });
  p.plano({ tam: [1.2, 1.5], en: [0, 1.3, 0.402], textura: placa(), tinta: false, sombra: false });
  p.cilindro({ radio: 0.09, alto: 0.05, en: [0, 1.3, 0.41], gira: [90, 0, 0], centro: true, lados: 16, color: '#8e97ad' });
  // base de la baliza (apagada) encima del pilar
  p.cilindro({ radio: 0.17, alto: 0.06, en: [0, 2.37, 0.2], lados: 16, color: '#2b2f3c' });
  p.esfera({ radio: 0.15, media: true, en: [0, 2.43, 0.2], color: '#9b2b2b' });
  const pal = p.parte('palanca', { en: [0, 1.3, 0.47] });
  pal.caja({ tam: [0.07, 0.4, 0.06], en: [0, 0, 0], color: '#c9ced8' });
  pal.caja({ tam: [0.1, 0.16, 0.07], en: [0, -0.16, 0], color: '#6a7388' });
  pal.cilindro({ radio: 0.05, alto: 0.1, en: [0, 0.32, 0], gira: [0, 0, 0], lados: 12, color: '#e5252a', funde: false });
  pal.esfera({ radio: 0.1, en: [0, 0.44, 0], color: '#e5252a' });
  const ba = p.parte('baliza', { en: [0, 2.43, 0.2] });
  ba.esfera({ radio: 0.15, media: true, en: [0, 0.005, 0], color: '#ff2d2d', emite: '#ff2d2d', fuerza: 2.4 });
  ba.luz({ en: [0, 0.4, 0.6], color: '#ff3030', fuerza: 1.5, alcance: 7 });
  const g = p.fin();
  g.userData.partes.baliza.visible = false;
  return g;
});
