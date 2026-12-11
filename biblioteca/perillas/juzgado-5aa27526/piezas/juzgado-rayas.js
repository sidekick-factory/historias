// Pizarra de tiza sobre caballete con cinco rayas verticales (el recuento de los cinco años). Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texRayas(n) {
  return texturaPropia('juzgado_rayas:' + n, null, [512, 384], (g, w, h) => {
    g.fillStyle = '#1f3a3a'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.ellipse(w * 0.3, h * 0.3, 160, 60, -0.4, 0, 7); g.fill();
    g.strokeStyle = '#fbf8ee'; g.lineWidth = 20; g.lineCap = 'round';
    const x0 = w * 0.17, dx = (w * 0.66) / (n - 1);
    for (let i = 0; i < n; i++) {
      const x = x0 + i * dx, j = ((i * 37) % 7 - 3) * 1.6;
      g.beginPath(); g.moveTo(x - j, h * 0.17); g.lineTo(x + j * 0.5, h * 0.83); g.stroke();
    }
  });
}

registrar('juzgado_rayas', {
  mundo: 'comun',
  desc: 'Pizarra de tiza (1,5 × 1,1 m) sobre caballete de madera con n rayas verticales de tiza; centro de la pizarra a 1,6 m. Mira a +Z.',
  op: { n: 5, ancho: 1.5, alto: 1.1, marco: '#a9612a' },
}, (o) => {
  const p = new Pieza('juzgado_rayas');
  const yc = 1.6, W = o.ancho, H = o.alto, m = 0.07;
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.06, yc + H / 2, 0.06], en: [s * (W / 2 - 0.12), 0, -0.1], gira: [0, 0, s * 4], color: o.marco });
  }
  p.caja({ tam: [0.06, yc + H / 2 - 0.2, 0.06], en: [0, 0, -0.55], gira: [-9, 0, 0], color: o.marco });
  p.caja({ tam: [W + m * 2, m, 0.1], en: [0, yc - H / 2 - m, 0], color: o.marco });
  p.caja({ tam: [W + m * 2, m, 0.1], en: [0, yc + H / 2, 0], color: o.marco });
  for (const s of [-1, 1]) p.caja({ tam: [m, H, 0.1], en: [s * (W / 2 + m / 2), yc - H / 2, 0], color: o.marco });
  p.plano({ tam: [W, H], en: [0, yc, 0.052], textura: texRayas(o.n), letrero: true, sombra: false });
  p.caja({ tam: [W * 0.5, 0.04, 0.09], en: [0, yc - H / 2 - 0.01, 0.07], color: '#6e3a17', funde: true });
  p.caja({ tam: [0.12, 0.03, 0.03], en: [-0.2, yc - H / 2 + 0.03, 0.1], color: '#fbf8ee' });
  return p.fin();
});
