// Pieza del plató secreta: círculo ritual dorado pintado en el suelo de piedra (disco de `radio` m, plano, 1 cm sobre el suelo).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texSigilo(c1, c2, c3) {
  return texturaPropia(`secreta_sigilo:${c1}:${c2}:${c3}`, null, [768, 768], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = w * 0.48;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R);
    gr.addColorStop(0, c3 + 'dd'); gr.addColorStop(0.75, c3 + 'cc'); gr.addColorStop(1, c3 + '00');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.strokeStyle = c1; g.lineWidth = 9;
    for (const r of [0.97, 0.86, 0.62]) { g.beginPath(); g.arc(cx, cy, R * r, 0, 7); g.stroke(); }
    g.lineWidth = 6; g.strokeStyle = c2;
    // estrella de ocho puntas (dos cuadrados)
    for (const rot of [0, Math.PI / 4]) {
      g.beginPath();
      for (let i = 0; i < 4; i++) { const a = rot + (i / 4) * Math.PI * 2 + Math.PI / 4; const x = cx + Math.cos(a) * R * 0.86, y = cy + Math.sin(a) * R * 0.86; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath(); g.stroke();
    }
    // runas entre los dos aros
    g.fillStyle = c1;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, r = R * 0.915;
      g.save(); g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.rotate(a + Math.PI / 2);
      g.fillRect(-3, -12, 6, 24); if (i % 3 === 0) g.fillRect(-10, -3, 20, 6); if (i % 3 === 1) { g.beginPath(); g.moveTo(0, -14); g.lineTo(10, 12); g.lineTo(-10, 12); g.fill(); }
      g.restore();
    }
    // ojo central
    g.strokeStyle = c1; g.lineWidth = 8;
    g.beginPath(); g.moveTo(cx - R * 0.34, cy); g.quadraticCurveTo(cx, cy - R * 0.3, cx + R * 0.34, cy); g.quadraticCurveTo(cx, cy + R * 0.3, cx - R * 0.34, cy); g.stroke();
    g.fillStyle = c1; g.beginPath(); g.arc(cx, cy, R * 0.09, 0, 7); g.fill();
  });
}

registrar('secreta_sigilo', {
  mundo: 'comun',
  desc: 'Círculo ritual (aros, estrella de ocho puntas, runas y un ojo) pintado en dorado sobre violeta, pegado al suelo.',
  op: { radio: 3.2, oro: '#ffc83a', rosa: '#ff7ad9', fondo: '#2a1050' },
}, (o) => {
  const p = new Pieza('secreta_sigilo', { tinta: 'suelo' });
  p.plano({ tam: [o.radio * 2, o.radio * 2], suelo: true, en: [0, 0.012, 0], textura: texSigilo(o.oro, o.rosa, o.fondo), tinta: false, sombra: false, alfa: 0.5 });
  return p.fin();
});
