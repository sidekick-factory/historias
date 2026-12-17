// Pieza de roma: armario de nichos con rollos de papiro (scrinium), de pared. Trasera en z = 0, `en` = centro de la BASE.
// Opciones: ancho 2.2, alto 2.4, color madera, semilla.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const rejilla = (cols, filas, semilla) => texturaPropia(`roma_nichos:${cols}x${filas}:${semilla}`, null, [cols * 120, filas * 120], (g, w, h, r) => {
  g.fillStyle = '#3a2214'; g.fillRect(0, 0, w, h);
  const cw = w / cols, ch = h / filas;
  const cintas = ['#c0392b', '#e5ac2f', '#2f7f8f', '#d9692a'];
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const x = c * cw, y = f * ch;
    g.fillStyle = '#1d0f08'; g.fillRect(x + 7, y + 7, cw - 14, ch - 14);
    const n = 2 + Math.floor(r() * 3);
    for (let k = 0; k < n; k++) {
      const cx = x + cw * (0.2 + 0.6 * ((k + 0.5) / n)) + (r() - 0.5) * 6, cy = y + ch * (0.35 + r() * 0.3), rad = cw * 0.15;
      g.fillStyle = '#e8d4a0'; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill();
      g.strokeStyle = '#a88848'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, rad * 0.55, 0, 7); g.stroke();
      g.strokeStyle = cintas[Math.floor(r() * 4)]; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, rad * 1.02, 0.3, 2.4); g.stroke();
    }
  }
}, semilla);

registrar('roma_nichos', { mundo: 'comun', desc: 'Armario romano de nichos con rollos de papiro (2,2 × 2,4 m, 0,3 de fondo). Mira a +Z, trasera en z = 0.',
  op: { ancho: 2.2, alto: 2.4, color: '#6e4a2c', semilla: 1 } }, (o) => {
  const p = new Pieza('roma_nichos');
  const w = o.ancho, h = o.alto;
  p.caja({ tam: [w, h, 0.3], en: [0, 0, 0.15 - 0.15 + 0.0], color: o.color });
  p.caja({ tam: [w + 0.16, 0.16, 0.38], en: [0, h, 0.04], color: o.color });
  p.caja({ tam: [w + 0.1, 0.12, 0.36], en: [0, -0.0, 0.04], color: '#4a2f1a' });
  p.plano({ tam: [w - 0.16, h - 0.16], en: [0, h / 2, 0.152], textura: rejilla(Math.round(w / 0.45), Math.round(h / 0.4), o.semilla), sombra: false, funde: true });
  return p.fin();
});
