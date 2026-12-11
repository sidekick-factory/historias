// Rótulo de neón: panel oscuro con letras (o estrella / flecha / copa) que brillan, y un marco de tubo luminoso.
// Para fachadas y fondo de Las Vegas. Mira a +Z; con `pie: true` lleva dos postes hasta el suelo; si no, su base va en y = 0
// (póngalo a la altura que quiera con `en`).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function neonTex(o) {
  const ancho = 640, alto = Math.max(96, Math.round(640 * o.alto / o.ancho));
  const clave = ['club_neon', o.texto, o.color, o.color2, o.forma, o.ancho, o.alto, o.fondo].join('|');
  return texturaPropia(clave, null, [ancho, alto], (g, w, h) => {
    g.fillStyle = o.fondo; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineCap = 'round';
    const trazo = (fn) => {
      g.save(); g.shadowColor = o.color; g.shadowBlur = 26; g.strokeStyle = o.color; g.lineWidth = 16; fn(); g.restore();
      g.save(); g.shadowColor = o.color; g.shadowBlur = 10; g.strokeStyle = o.color; g.lineWidth = 11; fn(); g.restore();
      g.save(); g.strokeStyle = o.color2; g.lineWidth = 4; fn(); g.restore();
    };
    if (o.forma === 'estrella') {
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.42;
      trazo(() => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? R * 0.42 : R; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.stroke(); });
    } else if (o.forma === 'flecha') {
      trazo(() => { g.beginPath(); g.moveTo(w * 0.1, h * 0.5); g.lineTo(w * 0.6, h * 0.5); g.moveTo(w * 0.42, h * 0.16); g.lineTo(w * 0.9, h * 0.5); g.lineTo(w * 0.42, h * 0.84); g.stroke(); });
    } else {
      let tam = h * 0.62;
      g.font = `900 ${tam}px Nunito, sans-serif`;
      const m = g.measureText(o.texto).width; if (m > w * 0.88) { tam *= (w * 0.88) / m; g.font = `900 ${tam}px Nunito, sans-serif`; }
      trazo(() => g.strokeText(o.texto, w / 2, h / 2 + tam * 0.04));
    }
  });
}

registrar('club_neon', {
  mundo: 'actual',
  desc: 'Rótulo de neón (ancho 1,6 × alto 0,6): `texto`, `color` (neón), `color2` (núcleo), `forma`: texto | estrella | flecha, `pie` con postes, `luz` charco de color.',
  op: { texto: 'BAR', color: '#ff2fa8', color2: '#ffe9f6', forma: 'texto', ancho: 1.6, alto: 0.6, fondo: '#150a2e', pie: false, luz: false, bombillas: false, fuerza: 1.9 },
}, (o) => {
  const p = new Pieza('club_neon');
  const w = o.ancho, h = o.alto, y0 = o.pie ? 2.0 : 0, d = 0.12;
  if (o.pie) for (const s of [-1, 1]) p.cilindro({ radio: 0.04, alto: y0 + 0.05, en: [s * (w / 2 - 0.12), 0, -0.02], lados: 8, color: '#2a2d3a' });
  p.caja({ tam: [w, h, d], en: [0, y0, 0], color: '#241448' });
  p.plano({ tam: [w - 0.1, h - 0.1], en: [0, y0 + h / 2, d / 2 + 0.006], textura: neonTex(o), emite: true, fuerza: o.fuerza, tinta: false });
  // marco de tubo luminoso
  const m = 0.035, z = d / 2 + 0.02;
  const rect = [[-w / 2 + m, y0 + m], [w / 2 - m, y0 + m], [w / 2 - m, y0 + h - m], [-w / 2 + m, y0 + h - m], [-w / 2 + m, y0 + m]].map(([x, y]) => [x, y, z]);
  p.tubo({ puntos: rect, curva: false, radio: 0.014, lados: 5, emite: o.color, fuerza: 2.4, tinta: false });
  if (o.bombillas) for (let i = 0; i <= Math.round(w / 0.18); i++) for (const yy of [y0 - 0.03, y0 + h + 0.03]) p.esfera({ radio: 0.022, en: [-w / 2 + (i * w) / Math.round(w / 0.18), yy, z], lados: 6, emite: '#ffe27a', fuerza: 2.4, tinta: false });
  if (o.luz) p.luz({ en: [0, y0 + h / 2, 0.9], color: o.color, fuerza: 1.2, alcance: 5 });
  return p.fin();
});
