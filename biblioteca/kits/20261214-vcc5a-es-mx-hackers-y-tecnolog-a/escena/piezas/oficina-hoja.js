// Hoja de papel apoyada en una tablilla inclinada, con la cifra del resultado bueno tachada con rotulador rojo.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
registrar('oficina_hoja', { mundo: 'actual', desc: 'Hoja (0,26 x 0,34 m) en tablilla inclinada hacia la cámara con una cifra escrita y tachada; mira a +Z.', op: { texto: '1.33382', tachado: true, inclina: 24 } }, (o) => {
  const p = new Pieza('oficina_hoja');
  const t = texturaPropia('oficina_hoja:' + o.texto + o.tachado, null, [256, 320], (g, w, h) => {
    g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#9ac4f0'; g.lineWidth = 2; for (let y = 50; y < h; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = '#ff9a9a'; g.beginPath(); g.moveTo(34, 0); g.lineTo(34, h); g.stroke();
    g.fillStyle = '#1b2f9a'; g.font = '900 46px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(o.texto, w / 2 + 10, 150);
    g.fillStyle = '#5a68b0'; g.font = '900 22px Nunito, sans-serif'; g.fillText('4195835 / 3145727', w / 2 + 10, 90);
    if (o.tachado) { g.strokeStyle = '#e8202a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, 176); g.lineTo(w - 14, 128); g.stroke(); }
  });
  const a = o.inclina;
  p.caja({ tam: [0.3, 0.02, 0.1], en: [0, 0, -0.04], color: '#8a5a33' });
  p.caja({ tam: [0.28, 0.36, 0.012], en: [0, 0.02, -0.02], gira: [-a, 0, 0], color: '#b87a3c' });
  p.plano({ tam: [0.26, 0.325], en: [0, 0.2, 0.025], gira: [-a, 0, 0], textura: t, sombra: false });
  return p.fin();
});
