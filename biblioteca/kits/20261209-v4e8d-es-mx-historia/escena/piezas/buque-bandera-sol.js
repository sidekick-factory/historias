// Bandera de guerra del sol naciente (rojo sobre blanco, 16 rayos) colgada de una barra. Trasera en z = 0, origen en el centro de la tela.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('buque_bandera_sol', { mundo: 'comun', desc: 'Bandera del sol naciente de 16 rayos, blanca y roja, con barra y cordones, para una pared (1,5 × 1 m). Origen en el centro de la tela, trasera en z=0.', op: { ancho: 1.5, alto: 1.0, rojo: '#d3122a' } }, (o) => {
  const p = new Pieza('buque_bandera_sol');
  const W = o.ancho, H = o.alto;
  const tx = texturaPropia('buque-sol-' + o.rojo, null, [768, 512], (g, w, h) => {
    g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, w, h);
    const cx = w * 0.42, cy = h / 2, N = 16, L = w * 1.4;
    g.fillStyle = o.rojo;
    for (let i = 0; i < N; i++) {
      const a0 = (i / N) * 6.2832, a1 = a0 + (0.5 / N) * 6.2832;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * L, cy + Math.sin(a0) * L); g.lineTo(cx + Math.cos(a1) * L, cy + Math.sin(a1) * L); g.closePath(); g.fill();
    }
    g.fillStyle = '#fbf8ee'; g.beginPath(); g.arc(cx, cy, h * 0.17, 0, 7); g.fill();
    g.fillStyle = o.rojo; g.beginPath(); g.arc(cx, cy, h * 0.15, 0, 7); g.fill();
    g.strokeStyle = '#6b6f80'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  });
  p.plano({ tam: [W, H], textura: tx, en: [0, 0, 0.012] });
  p.cilindro({ radio: 0.022, alto: W + 0.16, en: [0, H / 2 + 0.03, 0.03], gira: [0, 0, 90], centro: true, lados: 8, color: '#6a5a3a' });
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.04, en: [s * (W / 2 + 0.09), H / 2 + 0.03, 0.03], lados: 8, color: '#d9b45a' });
    p.tubo({ puntos: [[s * W * 0.4, H / 2 + 0.05, 0.03], [s * W * 0.4, H / 2 + 0.2, 0.05]], radio: 0.008, color: '#2a2a35', curva: false });
  }
  return p.fin();
});
