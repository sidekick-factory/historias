// Cuadro de un acorazado en alta mar (plató washington): óleo de dibujos con cielo de atardecer, mar picado y un buque de
// guerra gris con chimeneas, torres de cañones y bandera; marco dorado ancho. Trasera en z = 0, origen en el centro. 1,3 × 0,9 m.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texBarco() {
  return texturaPropia('washington:cuadro-barco', null, [640, 440], (g, w, h) => {
    const cielo = g.createLinearGradient(0, 0, 0, h * 0.6);
    cielo.addColorStop(0, '#3b6fc4'); cielo.addColorStop(0.6, '#f2b86b'); cielo.addColorStop(1, '#ffe2a0');
    g.fillStyle = cielo; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffeab8'; g.beginPath(); g.arc(w * 0.78, h * 0.5, 36, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.8)';
    for (const [x, y, r] of [[0.2, 0.18, 34], [0.3, 0.2, 26], [0.12, 0.22, 24], [0.6, 0.14, 30], [0.7, 0.16, 22]]) { g.beginPath(); g.ellipse(w * x, h * y, r * 1.8, r * 0.7, 0, 0, 7); g.fill(); }
    // mar
    const mar = g.createLinearGradient(0, h * 0.58, 0, h); mar.addColorStop(0, '#2b7fc0'); mar.addColorStop(1, '#10305f');
    g.fillStyle = mar; g.fillRect(0, h * 0.58, w, h * 0.42);
    // buque
    const y0 = h * 0.62;
    g.strokeStyle = '#1c1f2c'; g.lineWidth = 4; g.lineJoin = 'round';
    const pol = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fill(); g.stroke(); };
    pol('#7d8799', [[w * 0.08, y0 - 22], [w * 0.90, y0 - 30], [w * 0.80, y0 + 20], [w * 0.16, y0 + 20]]);            // casco
    pol('#c9192a', [[w * 0.16, y0 + 12], [w * 0.80, y0 + 12], [w * 0.80, y0 + 20], [w * 0.16, y0 + 20]]);             // línea de flotación
    pol('#a7b0c0', [[w * 0.30, y0 - 22], [w * 0.74, y0 - 26], [w * 0.74, y0 - 50], [w * 0.30, y0 - 46]]);            // cubierta
    pol('#a7b0c0', [[w * 0.46, y0 - 46], [w * 0.58, y0 - 48], [w * 0.58, y0 - 92], [w * 0.46, y0 - 92]]);            // puente
    pol('#5a6272', [[w * 0.44, y0 - 92], [w * 0.60, y0 - 92], [w * 0.58, y0 - 108], [w * 0.46, y0 - 108]]);
    pol('#333845', [[w * 0.36, y0 - 46], [w * 0.41, y0 - 46], [w * 0.405, y0 - 86], [w * 0.365, y0 - 86]]);          // chimeneas
    pol('#333845', [[w * 0.63, y0 - 48], [w * 0.68, y0 - 48], [w * 0.675, y0 - 82], [w * 0.635, y0 - 82]]);
    g.fillStyle = '#e9edf5'; for (const x of [0.365, 0.635]) g.fillRect(w * x, y0 - 82, w * 0.04, 6);
    g.strokeStyle = '#1c1f2c'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w * 0.52, y0 - 108); g.lineTo(w * 0.52, y0 - 150); g.stroke();                              // mástil
    pol('#f6f6f0', [[w * 0.52, y0 - 150], [w * 0.60, y0 - 146], [w * 0.52, y0 - 136]]);
    // torres de cañones
    for (const x of [0.22, 0.30, 0.78]) { pol('#6b7487', [[w * x, y0 - 22], [w * (x + 0.06), y0 - 24], [w * (x + 0.055), y0 - 40], [w * (x + 0.005), y0 - 38]]);
      g.lineWidth = 6; g.beginPath(); g.moveTo(w * (x + 0.05), y0 - 33); g.lineTo(w * (x + 0.12), y0 - 40); g.stroke(); g.lineWidth = 4; }
    // estela y olas
    g.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 16; i++) { const x = w * (0.02 + i * 0.062), y = h * (0.72 + (i % 4) * 0.06); g.beginPath(); g.ellipse(x, y, 34, 7, 0, 0, 7); g.fill(); }
    g.fillStyle = '#10305f'; g.fillRect(0, h * 0.94, w, h * 0.06);
  });
}

registrar('washington_barco', {
  mundo: 'comun',
  desc: 'Cuadro de un acorazado en alta mar al atardecer, con marco dorado ancho (1,3×0,9 m). Trasera en z=0, origen en el centro, mira a +Z.',
  op: { ancho: 1.3, alto: 0.9, marco: '#d9a92f' },
}, (o) => {
  const p = new Pieza('washington_barco');
  const W = o.ancho, H = o.alto, g = 0.1;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.07], en: [0, 0, 0.035], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 1.0, H + g * 1.0, 0.035], en: [0, 0, 0.08], centro: true, color: '#8a5a1c', funde: true });
  p.caja({ tam: [W + g * 0.3, H + g * 0.3, 0.02], en: [0, 0, 0.095], centro: true, color: '#e9c04e', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.108], textura: texBarco(), funde: true });
  return p.fin();
});
