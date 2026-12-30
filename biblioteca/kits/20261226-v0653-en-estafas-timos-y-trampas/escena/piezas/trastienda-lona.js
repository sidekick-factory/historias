// Lona de pintor tendida en el suelo, con salpicaduras de pintura roja y negra y marcas de brocha. Plana, 1-2 cm sobre
// el suelo; `ancho` × `largo` m (el largo hacia el fondo). Mira a +Z (se ve desde arriba).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('trastienda_lona', {
  mundo: 'dinero',
  desc: 'Lona de pintor en el suelo con salpicaduras roja y negra (ancho × largo en m).',
  op: { ancho: 2.4, largo: 1.8, color: '#e6d9b8' },
}, (o) => {
  const p = new Pieza('trastienda_lona', { tinta: 'suelo' });
  const t = texturaPropia('trastienda-lona-' + o.color, null, [512, 384], (g, w, h, r) => {
    g.fillStyle = o.color; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(90,60,30,0.12)'; g.lineWidth = 1;
    for (let i = 0; i < w; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }
    for (let i = 0; i < h; i += 8) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    const manchas = ['#c8202a', '#15100d', '#c8202a', '#15100d', '#7a1018'];
    for (let k = 0; k < 16; k++) {
      const x = r() * w, y = r() * h, c = r.elige(manchas), R = r.entre(8, 26);
      g.fillStyle = c; g.beginPath(); g.ellipse(x, y, R, R * r.entre(0.6, 1), r() * 3, 0, 7); g.fill();
      for (let j = 0; j < 7; j++) { const a = r() * 6.28, d = R * r.entre(1.3, 3); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r.entre(1.5, 5), 0, 7); g.fill(); }
    }
    // goteo y brochazos
    for (let k = 0; k < 4; k++) { g.strokeStyle = r.elige(['#c8202a', '#15100d']); g.lineWidth = r.entre(6, 12); g.lineCap = 'round'; g.beginPath(); const x = r() * w * 0.7, y = r() * h; g.moveTo(x, y); g.quadraticCurveTo(x + 60, y + r.entre(-20, 20), x + r.entre(90, 170), y + r.entre(-10, 10)); g.stroke(); }
    g.strokeStyle = 'rgba(60,40,20,0.5)'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
  });
  p.plano({ tam: [o.ancho, o.largo], suelo: true, en: [0, 0.015, 0], textura: t, tinta: false });
  return p.fin();
});
