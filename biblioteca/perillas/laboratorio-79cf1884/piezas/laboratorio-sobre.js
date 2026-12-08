// Sobre de carta de atrezo (0,5 m) de correo aéreo, tumbado sobre una mesa, con sello y destinatario.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texSobre(texto) {
  return texturaPropia('lab-sobre:' + texto, null, [512, 320], (g, w, h) => {
    g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, w, h);
    for (let x = -h; x < w + h; x += 44) { g.fillStyle = (x / 44) % 2 ? '#d62828' : '#2456c8'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 22, 0); g.lineTo(x + 22 - 16, 16); g.lineTo(x - 16, 16); g.fill(); g.beginPath(); g.moveTo(x, h - 16); g.lineTo(x + 22, h - 16); g.lineTo(x + 6, h); g.lineTo(x - 16, h); g.fill(); }
    g.fillStyle = '#4faa3c'; g.fillRect(w - 112, 34, 74, 88); g.fillStyle = '#fbf7ec'; g.fillRect(w - 104, 42, 58, 72); g.fillStyle = '#4faa3c'; g.beginPath(); g.arc(w - 75, 78, 20, 0, 7); g.fill();
    g.strokeStyle = '#3a3d4a'; g.lineWidth = 4; g.beginPath(); g.arc(w - 150, 78, 30, 0, 7); g.stroke(); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w - 190, 66 + i * 12); g.lineTo(w - 110, 66 + i * 12); g.stroke(); }
    g.fillStyle = '#23324f'; g.textAlign = 'left'; g.textBaseline = 'middle';
    String(texto).split('\n').forEach((l, i) => { g.font = `900 ${i ? 38 : 44}px Nunito, sans-serif`; g.fillText(l, 60, 170 + i * 52); });
  });
}

registrar('laboratorio_sobre', {
  mundo: 'actual',
  desc: 'Sobre de correo aéreo de atrezo (0,5 × 0,3 m) tumbado (la cara con el destinatario mira arriba, el remite hacia +Z). `de_pie: true` lo deja apoyado e inclinado mirando a +Z. partes.carta (todo el sobre: para hacerlo caer o voltearlo).',
  op: { texto: 'MS. B. SHERWIN\nSDINET OFFICE', de_pie: false },
}, (o) => {
  const p = new Pieza('laboratorio_sobre');
  const c = p.parte('carta', { en: [0, o.de_pie ? 0.15 : 0.004, 0], gira: o.de_pie ? [70, 0, 0] : [0, 0, 0] });
  c.caja({ tam: [0.5, 0.012, 0.3], en: [0, 0, 0], color: '#f3ecd8' });
  c.plano({ suelo: true, tam: [0.5, 0.3], en: [0, 0.0135, 0], textura: texSobre(o.texto), funde: true });
  return p.fin();
});
