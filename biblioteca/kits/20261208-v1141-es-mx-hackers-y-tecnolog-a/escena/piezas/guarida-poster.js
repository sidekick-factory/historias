// Pósters de cuarto de adolescente de los 80, pegados a la pared (trasera en z = 0, origen en su centro).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texPoster(tipo) {
  return texturaPropia('guarida-poster:' + tipo, null, [256, 360], (g, w, h) => {
    if (tipo === 'ondas') { // sol a rayas sobre rejilla
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a0b5a'); gr.addColorStop(0.6, '#d62a8a'); gr.addColorStop(1, '#2a0b5a');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffe14a'; g.beginPath(); g.arc(w / 2, 170, 86, Math.PI, 0); g.fill();
      g.fillStyle = '#ff5fae'; for (let i = 0; i < 4; i++) g.fillRect(w / 2 - 90, 120 + i * 14, 180, 4 + i * 2);
      g.strokeStyle = '#5cf2ff'; g.lineWidth = 3;
      for (let i = 0; i < 7; i++) { const y = 176 + i * i * 4.5; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(w / 2 + i * 10, 176); g.lineTo(w / 2 + i * 60, h); g.stroke(); }
      g.fillStyle = '#ffffff'; g.font = '900 46px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('BYTE', w / 2, 62);
    } else if (tipo === 'cohete') { // cohete y planeta
      g.fillStyle = '#10205e'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % w, (i * 53) % h, 3, 3);
      g.fillStyle = '#2fd0c0'; g.beginPath(); g.arc(70, 290, 62, 0, 7); g.fill();
      g.strokeStyle = '#ffe14a'; g.lineWidth = 6; g.beginPath(); g.ellipse(70, 290, 96, 20, -0.3, 0, 7); g.stroke();
      g.save(); g.translate(170, 170); g.rotate(0.5);
      g.fillStyle = '#f3f1ea'; g.beginPath(); g.moveTo(0, -90); g.quadraticCurveTo(34, -40, 30, 50); g.lineTo(-30, 50); g.quadraticCurveTo(-34, -40, 0, -90); g.fill();
      g.fillStyle = '#e23b3b'; g.beginPath(); g.moveTo(-30, 20); g.lineTo(-52, 70); g.lineTo(-28, 50); g.fill(); g.beginPath(); g.moveTo(30, 20); g.lineTo(52, 70); g.lineTo(28, 50); g.fill();
      g.fillStyle = '#5cc8ff'; g.beginPath(); g.arc(0, -20, 14, 0, 7); g.fill();
      g.fillStyle = '#ffe14a'; g.beginPath(); g.moveTo(-18, 54); g.lineTo(0, 110); g.lineTo(18, 54); g.fill();
      g.restore();
      g.fillStyle = '#ffe14a'; g.font = '900 40px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('SPACE', w / 2, 54);
    } else { // rayo
      g.fillStyle = '#ffd23f'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1b1530'; g.fillRect(12, 12, w - 24, h - 24);
      g.fillStyle = '#4dc6ff'; g.beginPath(); g.moveTo(150, 60); g.lineTo(70, 200); g.lineTo(130, 200); g.lineTo(96, 320); g.lineTo(196, 160); g.lineTo(136, 160); g.lineTo(176, 60); g.closePath(); g.fill();
      g.fillStyle = '#ff4f9a'; g.font = '900 44px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('ZAP!', w / 2, 52);
    }
  });
}

registrar('guarida_poster', {
  mundo: 'comun',
  desc: 'Póster de papel pegado a la pared (0,6 × 0,84 m): trasera en z = 0, origen en su centro. `tipo`: "ondas", "cohete" o "rayo".',
  op: { ancho: 0.6, tipo: 'ondas', torcido: 0 },
}, (o) => {
  const p = new Pieza('guarida_poster');
  const W = o.ancho, H = W * 1.4;
  p.caja({ tam: [W, H, 0.006], en: [0, 0, 0.003], centro: true, gira: [0, 0, o.torcido], color: '#f3f1ea' });
  p.plano({ tam: [W - 0.02, H - 0.02], en: [0, 0, 0.0075], gira: [0, 0, o.torcido], textura: texPoster(o.tipo), funde: true });
  for (const [sx, sy] of [[-1, 1], [1, 1]]) p.esfera({ radio: 0.012, en: [sx * (W / 2 - 0.03), sy * (H / 2 - 0.03), 0.01], lados: 6, color: '#e23b3b', tinta: false });
  return p.fin();
});
