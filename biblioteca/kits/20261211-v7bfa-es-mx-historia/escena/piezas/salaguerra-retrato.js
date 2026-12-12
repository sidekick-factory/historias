// Retrato enmarcado del dictador alemán (caricatura de dibujos, sin ningún símbolo) con una X negra encima. Trasera en z = 0, origen en el centro.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function pinta(g, w, h) {
  const tinta = '#1d1520';
  g.fillStyle = '#35566a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#44697e'; g.beginPath(); g.ellipse(w / 2, h * 0.42, w * 0.46, h * 0.4, 0, 0, 7); g.fill();
  // hombros: guerrera gris pardo
  g.fillStyle = '#7d7466'; g.strokeStyle = tinta; g.lineWidth = 7; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(20, h); g.lineTo(40, h * 0.8); g.quadraticCurveTo(110, h * 0.68, 205, h * 0.68); g.lineTo(307, h * 0.68); g.quadraticCurveTo(402, h * 0.68, 472, h * 0.8); g.lineTo(492, h); g.closePath(); g.fill(); g.stroke();
  // solapas y camisa
  g.fillStyle = '#5e574b'; g.beginPath(); g.moveTo(205, h * 0.68); g.lineTo(256, h * 0.9); g.lineTo(180, h); g.lineTo(110, h); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(307, h * 0.68); g.lineTo(256, h * 0.9); g.lineTo(332, h); g.lineTo(402, h); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f2ede0'; g.beginPath(); g.moveTo(205, h * 0.68); g.lineTo(256, h * 0.78); g.lineTo(307, h * 0.68); g.lineTo(256, h * 0.9); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3b2f2a'; g.beginPath(); g.moveTo(256, h * 0.78); g.lineTo(240, h * 0.9); g.lineTo(256, h); g.lineTo(272, h * 0.9); g.closePath(); g.fill();
  // botones dorados
  g.fillStyle = '#f2c230'; for (const [x, y] of [[150, h * 0.93], [362, h * 0.93]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.stroke(); }
  // cuello y cabeza
  g.fillStyle = '#e8b890'; g.lineWidth = 7;
  g.beginPath(); g.rect(212, h * 0.55, 88, h * 0.16); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(256, h * 0.4, 112, 128, 0, 0, 7); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(256 + s * 114, h * 0.42, 17, 28, 0, 0, 7); g.fill(); g.stroke(); }
  // flequillo
  g.fillStyle = '#3a2a1c'; g.beginPath(); g.moveTo(146, h * 0.37); g.quadraticCurveTo(150, h * 0.16, 256, h * 0.15); g.quadraticCurveTo(370, h * 0.16, 372, h * 0.34); g.quadraticCurveTo(330, h * 0.27, 300, h * 0.31); g.quadraticCurveTo(260, h * 0.36, 215, h * 0.28); g.quadraticCurveTo(180, h * 0.25, 146, h * 0.37); g.closePath(); g.fill(); g.stroke();
  // cejas, ojos, nariz, bigote, boca
  g.strokeStyle = '#2a1c10'; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.moveTo(180, h * 0.355); g.lineTo(235, h * 0.37); g.moveTo(277, h * 0.37); g.lineTo(334, h * 0.355); g.stroke();
  g.strokeStyle = tinta; g.lineWidth = 6; g.fillStyle = '#fff';
  for (const x of [208, 304]) { g.beginPath(); g.ellipse(x, h * 0.405, 23, 16, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = tinta; g.beginPath(); g.arc(x + 3, h * 0.405, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; }
  g.strokeStyle = '#a2704c'; g.lineWidth = 7; g.beginPath(); g.moveTo(256, h * 0.41); g.quadraticCurveTo(272, h * 0.47, 252, h * 0.485); g.stroke();
  g.fillStyle = tinta; g.beginPath(); g.moveTo(228, h * 0.505); g.quadraticCurveTo(256, h * 0.49, 284, h * 0.505); g.lineTo(276, h * 0.53); g.quadraticCurveTo(256, h * 0.515, 236, h * 0.53); g.closePath(); g.fill();
  g.strokeStyle = tinta; g.lineWidth = 6; g.beginPath(); g.moveTo(236, h * 0.565); g.quadraticCurveTo(256, h * 0.575, 278, h * 0.562); g.stroke();
}

registrar('salaguerra_retrato', {
  mundo: 'comun', desc: 'Retrato del dictador alemán (dibujos, sin símbolos) con marco de madera oscura y una X negra encima (1 × 1,25 m). Trasera en z=0, origen en el centro. `x: false` quita la X.', op: { ancho: 1.0, alto: 1.25, x: true },
}, (o) => {
  const p = new Pieza('salaguerra_retrato');
  const W = o.ancho, H = o.alto, g = 0.08;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.05], en: [0, 0, 0.025], centro: true, color: '#4a2c1a' });
  p.caja({ tam: [W + 0.03, H + 0.03, 0.02], en: [0, 0, 0.055], centro: true, color: '#d8a935', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.067], textura: texturaPropia('salaguerra:retrato', null, [512, 640], pinta), funde: true });
  if (o.x) {
    const L = Math.hypot(W, H) * 1.02, a = (Math.atan2(H, W) * 180) / Math.PI;
    p.caja({ tam: [L, 0.11, 0.02], en: [0, 0, 0.1], centro: true, gira: [0, 0, a], color: '#0d0a12' });
    p.caja({ tam: [L, 0.11, 0.02], en: [0, 0, 0.104], centro: true, gira: [0, 0, -a], color: '#0d0a12', funde: true });
  }
  return p.fin();
});
