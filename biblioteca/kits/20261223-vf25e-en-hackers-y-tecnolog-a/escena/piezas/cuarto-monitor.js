// Segundo monitor de escritorio, con pósits pegados en el marco y una gráfica de conexiones. Pantalla a +Z. Origen: base del pie.
import { Pieza, texturaPropia, util, registrar } from '../motor/src/motor.js';

function redondo(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y); g.closePath();
}

registrar('cuarto_monitor', {
  mundo: 'actual',
  desc: 'Monitor de escritorio de 0,62 m con gráfica azul y rosa en la pantalla y pósits de colores en el marco. Pantalla a +Z.',
  op: { ancho: 0.62, color: '#2a2d3d', luz: true, colorLuz: '#7fd0ff', fuerza: 1.0, posits: true },
}, (o) => {
  const p = new Pieza('cuarto_monitor');
  const W = o.ancho, H = W * 0.6, y0 = 0.16;
  p.caja({ tam: [0.26, 0.02, 0.18], color: o.color });
  p.caja({ tam: [0.05, 0.14, 0.04], en: [0, 0.02, -0.02], color: '#3c4054', funde: true });
  p.caja({ tam: [W + 0.04, H + 0.04, 0.035], en: [0, y0, -0.02], color: o.color });
  const t = texturaPropia('cuarto_pantalla_graf', null, [512, 320], (g, w, h) => {
    g.fillStyle = '#10234f'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.16)'; g.lineWidth = 2;
    for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(16, i * 50); g.lineTo(w - 16, i * 50); g.stroke(); }
    const r = util.azar(5);
    g.lineJoin = 'round'; g.lineCap = 'round';
    for (const [c, k] of [['#4dd2ff', 0], ['#ff5fa2', 1]]) {
      g.strokeStyle = c; g.lineWidth = 7; g.beginPath();
      let v = 0.35 + k * 0.1;
      for (let i = 0; i <= 14; i++) { v = Math.max(0.1, Math.min(0.9, v + r.entre(-0.15, 0.15) + (i > 9 ? 0.07 * k : 0))); const x = 18 + (i * (w - 36)) / 14, y = h - 20 - v * (h - 60); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    }
    g.fillStyle = '#ffffff'; g.font = '900 30px Nunito, sans-serif'; g.textBaseline = 'top'; g.fillText('CONEXIONES', 20, 12);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.55, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  });
  p.plano({ tam: [W, H], en: [0, y0 + H / 2 + 0.0, 0.0], textura: t, emite: true, fuerza: 1.3 });
  if (o.posits) {
    const notas = [[-W / 2 - 0.005, y0 + H * 0.78, 0.075, '#ffe14d', 8], [-W / 2 + 0.01, y0 + H * 0.45, 0.07, '#ff7ab6', -6], [W / 2 + 0.005, y0 + H * 0.7, 0.08, '#6ee7ff', 5], [W / 2 - 0.01, y0 + H * 0.3, 0.065, '#ffe14d', -9], [0.12, y0 + H + 0.012, 0.06, '#ff7ab6', 4]];
    for (const [x, y, s, c, ang] of notas) {
      p.plano({ tam: [s, s], en: [x, y, 0.006], textura: null, color: c, gira: [0, 0, ang] });
      p.caja({ tam: [s * 0.62, 0.004, 0.002], en: [x, y + s * 0.12, 0.008], color: '#6a5a2a', centro: true, gira: [0, 0, ang], funde: true });
      p.caja({ tam: [s * 0.45, 0.004, 0.002], en: [x, y - s * 0.12, 0.008], color: '#6a5a2a', centro: true, gira: [0, 0, ang], funde: true });
    }
  }
  if (o.luz) p.luz({ en: [0, y0 + H / 2, 0.45], color: o.colorLuz, fuerza: o.fuerza, alcance: 3.2 });
  return p.fin();
});
