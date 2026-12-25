// campamento_teodolito: trípode de topógrafo de madera (1,45 m) con su teodolito de latón arriba y una tablilla de mapa
// colgada de una pata. Mira a +Z.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texMapa() {
  return texturaPropia('campamento:mapa', null, [256, 192], (g, w, h, r) => {
    g.fillStyle = '#e8d49a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#8a5a2a'; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12);
    g.strokeStyle = '#5a7a9a'; g.lineWidth = 4; g.beginPath(); g.moveTo(10, 40); g.bezierCurveTo(70, 90, 120, 20, 246, 120); g.stroke();
    g.strokeStyle = '#a0522d'; g.lineWidth = 2;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(150 + k * 3, 120, 30 + k * 12, 18 + k * 8, 0, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = '#c0392b'; g.fillRect(146, 114, 12, 12);
    g.strokeStyle = '#3a5a3a'; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(20 + r() * 80, 140 + r() * 40); g.lineTo(30 + r() * 80, 150 + r() * 30); g.stroke(); }
  });
}

registrar('campamento_teodolito', { mundo: 'comun', desc: 'Trípode de topógrafo con teodolito de latón (1,45 m) y tablilla de mapa colgada.', op: { alto: 1.4 } }, (o) => {
  const p = new Pieza('campamento_teodolito');
  const h = o.alto;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.3;
    p.tubo({ puntos: [[Math.sin(a) * 0.62, 0, Math.cos(a) * 0.62], [Math.sin(a) * 0.04, h, Math.cos(a) * 0.04]], radio: 0.03, lados: 6, curva: false, color: '#9a6a3a' });
    p.cilindro({ radio: 0.04, radio2: 0.012, alto: 0.07, en: [Math.sin(a) * 0.62, 0, Math.cos(a) * 0.62], lados: 6, color: '#3a3a4a' });
  }
  p.cilindro({ radio: 0.1, alto: 0.05, en: [0, h - 0.01, 0], lados: 8, color: '#3a3a4a' });
  p.cilindro({ radio: 0.07, alto: 0.1, en: [0, h + 0.04, 0], lados: 10, color: '#d9a93a' });
  p.cilindro({ radio: 0.12, radio2: 0.12, alto: 0.025, en: [0, h + 0.15, 0], lados: 14, color: '#c9962f' });
  // anteojo de latón
  p.cilindro({ radio: 0.035, alto: 0.34, en: [0, h + 0.3, 0.02], gira: [90, 0, 0], centro: true, lados: 10, color: '#d9a93a' });
  p.cilindro({ radio: 0.045, alto: 0.05, en: [0, h + 0.3, 0.2], gira: [90, 0, 0], centro: true, lados: 10, color: '#2f2a3a' });
  p.cilindro({ radio: 0.03, alto: 0.04, en: [0, h + 0.3, -0.16], gira: [90, 0, 0], centro: true, lados: 8, color: '#2f2a3a' });
  p.caja({ tam: [0.05, 0.14, 0.04], en: [-0.07, h + 0.22, 0.0], centro: true, color: '#d9a93a' });
  p.caja({ tam: [0.05, 0.14, 0.04], en: [0.07, h + 0.22, 0.0], centro: true, color: '#d9a93a' });
  // tablilla de mapa
  p.caja({ tam: [0.62, 0.48, 0.02], en: [0.0, 0.5, 0.42], gira: [-12, 0, 0], centro: true, color: '#8a5a2a' });
  p.plano({ tam: [0.56, 0.42], en: [0.0, 0.5, 0.436], gira: [-12, 0, 0], textura: texMapa(), letrero: true, sombra: false });
  return p.fin();
});
