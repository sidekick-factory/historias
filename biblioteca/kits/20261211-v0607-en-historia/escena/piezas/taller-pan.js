// taller_pan — hogaza de pan con la corteza llena de grietas (la misma textura que el craquelado del cuadro).
// Base a ras de la superficie donde se apoya (0 = encima de la mesa); mide ~0,62 × 0,22 × 0,40 m, a lo largo de X.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('taller_pan', { mundo: 'comun', desc: 'Hogaza de pan agrietada de ~0,6 m con harina en la mesa.', op: { harina: true } }, (o) => {
  const p = new Pieza('taller_pan');
  const t = texturaPropia('taller_pan:corteza2', null, [1024, 512], (c, w, h, r) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4b85c'); gr.addColorStop(0.5, '#dd8c3a'); gr.addColorStop(1, '#9a521e');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 200; i++) { c.fillStyle = r() < 0.55 ? 'rgba(110,50,16,0.16)' : 'rgba(255,225,150,0.16)'; c.beginPath(); c.arc(r() * w, r() * h, 4 + r() * 16, 0, 6.3); c.fill(); }
    // grietas de corteza: surcos que se afinan, con miga clara al fondo y ramas en ángulo recto
    const grieta = (x, y, n, ang, ancho) => {
      for (let s = 0; s < n; s++) {
        const a2 = ang + (r() - 0.5) * 0.6, l = 34 + r() * 46, x2 = x + Math.cos(a2) * l, y2 = y + Math.sin(a2) * l, a = ancho * (1 - s / (n + 1));
        c.lineCap = 'round';
        c.strokeStyle = '#f6dc9a'; c.lineWidth = a + 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
        c.strokeStyle = '#3a1808'; c.lineWidth = a; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
        if (s > 0 && r() < 0.45 && ancho > 3) grieta(x2, y2, Math.max(2, n - s - 1), a2 + (r() < 0.5 ? 1.5 : -1.5), ancho * 0.7);
        x = x2; y = y2; ang = a2;
      }
    };
    for (let i = 0; i < 12; i++) grieta(r() * w, r() * h, 3 + Math.floor(r() * 3), r() * 6.3, 11 + r() * 6);
    for (let i = 0; i < 16; i++) grieta(w * (0.02 + r() * 0.5), h * (0.08 + r() * 0.62), 3 + Math.floor(r() * 3), r() * 6.3, 12 + r() * 6);
    // tres greñas (cortes) claras en diagonal, en el frente (u ≈ 0,25)
    for (let k = 0; k < 3; k++) {
      c.save(); c.translate(w * (0.17 + k * 0.08), h * 0.33); c.rotate(0.55);
      c.fillStyle = '#fff0c4'; c.beginPath(); c.ellipse(0, 0, 95, 15, 0, 0, 6.3); c.fill();
      c.strokeStyle = '#6a3412'; c.lineWidth = 4; c.stroke(); c.restore();
    }
    for (let i = 0; i < 130; i++) { c.fillStyle = 'rgba(255,250,235,0.5)'; c.fillRect(r() * w, r() * h, 3 + r() * 4, 3 + r() * 4); }
  });
  p.esfera({ radio: 0.5, en: [0, 0.1, 0], escala: [0.78, 0.4, 0.42], textura: t, lados: 28, gira: [0, 0, 0] });
  if (o.harina) for (const [x, z, r] of [[-0.26, 0.2, 0.07], [0.3, 0.17, 0.05], [0.05, -0.2, 0.06]]) p.cilindro({ radio: r, alto: 0.003, en: [x, -0.008, z], color: '#f7f2e6', lados: 10, tinta: false, sombra: false });
  return p.fin();
});
