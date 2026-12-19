// Pieza del plató «taller»: bastidor (decorado plano de TV pintado a mano) de pie, mira a +Z. Origen en el centro de su base.
// tipo: 'luna' (cielo nocturno morado con luna), 'sol' (desierto amarillo con sol y pirámides), 'fachada' (ladrillo rojo con ventanas).
// Se apoya en la pared con `gira: [-6, 0, 0]` en el plató.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

function tex(tipo) {
  return texturaPropia('taller_bastidor:' + tipo, null, [400, 720], (g, w, h, r) => {
    if (tipo === 'luna') {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1a6a'); gr.addColorStop(1, '#8a3fb0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff3b0'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(r() * w, r() * h * 0.7, 2 + r() * 4, 0, 7); g.fill(); }
      g.fillStyle = '#ffe27a'; g.beginPath(); g.arc(w * 0.62, h * 0.2, 80, 0, 7); g.fill();
      g.fillStyle = '#2a1a6a'; g.beginPath(); g.arc(w * 0.62 + 34, h * 0.2 - 12, 68, 0, 7); g.fill();
      g.fillStyle = '#1a1050'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.72); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * (0.68 + r() * 0.1)); g.lineTo(w, h); g.fill();
      g.fillStyle = '#ffd23f'; for (let i = 0; i < 6; i++) g.fillRect(40 + i * 60, h * 0.78 + (i % 2) * 20, 22, 26);
    } else if (tipo === 'sol') {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb43a'); gr.addColorStop(0.6, '#ffe27a'); gr.addColorStop(1, '#f2c26a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ff5a3a'; g.beginPath(); g.arc(w * 0.4, h * 0.27, 90, 0, 7); g.fill();
      g.fillStyle = '#c9632f'; g.beginPath(); g.moveTo(40, h * 0.74); g.lineTo(150, h * 0.5); g.lineTo(260, h * 0.74); g.fill();
      g.fillStyle = '#a24a22'; g.beginPath(); g.moveTo(180, h * 0.78); g.lineTo(300, h * 0.56); g.lineTo(400, h * 0.78); g.fill();
      g.fillStyle = '#d9a24a'; g.beginPath(); g.moveTo(0, h * 0.8); g.quadraticCurveTo(w * 0.3, h * 0.7, w * 0.6, h * 0.82); g.quadraticCurveTo(w * 0.85, h * 0.9, w, h * 0.8); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    } else {
      g.fillStyle = '#c0432f'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#7a2418'; g.lineWidth = 3; for (let y = 0; y < h; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 28 % 2) * 30; x < w; x += 60) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 28); g.stroke(); } }
      for (const [x, y] of [[60, 90], [230, 90], [60, 330], [230, 330]]) { g.fillStyle = '#f2e6c8'; g.fillRect(x - 8, y - 8, 116, 156); g.fillStyle = '#ffd96a'; g.fillRect(x, y, 100, 140); g.fillStyle = '#7a2418'; g.fillRect(x + 46, y, 8, 140); g.fillRect(x, y + 66, 100, 8); }
      g.fillStyle = '#2f3a6a'; g.fillRect(100, 520, 200, 200); g.fillStyle = '#f6c32c'; g.beginPath(); g.arc(270, 630, 12, 0, 7); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.font = '900 30px Nunito, sans-serif'; g.fillText('ESC. ' + (tipo === 'luna' ? '3' : tipo === 'sol' ? '7' : '12'), 14, h - 16);
    for (let i = 0; i < 14; i++) { g.fillStyle = ['#e23b3b', '#f6c32c', '#2f6fd0', '#fff'][i % 4]; g.globalAlpha = 0.6; g.beginPath(); g.arc(r() * w, r() * h, 3 + r() * 6, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  });
}

registrar('taller_bastidor', {
  mundo: 'comun',
  desc: 'Bastidor de TV (decorado plano pintado) de 1,4 × 2,5 m con tablero, marco y pie. tipo: luna | sol | fachada. Mira a +Z; apóyalo en la pared con gira [-6,0,0].',
  op: { tipo: 'luna', ancho: 1.4, alto: 2.5, marco: '#e8d9b0' },
}, (o) => {
  const p = new Pieza('taller_bastidor');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.08, H + 0.08, 0.05], en: [0, 0.03, -0.02], color: o.marco });
  p.plano({ tam: [W, H], en: [0, 0.07 + H / 2, 0.014], textura: tex(o.tipo), letrero: true, sombra: false, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.05, 0.4], en: [s * W * 0.35, 0, -0.1], color: tono(o.marco, 0.7) });
  return p.fin();
});
export default 'taller_bastidor';
