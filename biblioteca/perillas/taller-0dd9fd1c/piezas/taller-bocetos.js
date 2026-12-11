// taller_bocetos — racimo de hojas de dibujo y estudios clavados en la pared (trasera en z = 0, origen en el centro del racimo).
// Ocupa ~1,3 × 1,0 m. Pegadas a 1 cm de la pared.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('taller_bocetos', { mundo: 'comun', desc: 'Hojas de bocetos y estudios clavadas a la pared (racimo de ~1,3 × 1 m).', op: { n: 6 } }, (o) => {
  const p = new Pieza('taller_bocetos');
  const hoja = (k) => texturaPropia('taller_bocetos:h' + k, null, [192, 256], (c, w, h, r) => {
    c.fillStyle = ['#f7f1e1', '#efe6cf', '#f4f4ee'][k % 3]; c.fillRect(0, 0, w, h);
    c.strokeStyle = ['#2a2230', '#5a3a2a', '#2a3a6a'][k % 3]; c.lineWidth = 3; c.lineCap = 'round';
    if (k % 2) { c.beginPath(); c.arc(w * 0.5, h * 0.36, w * 0.2, 0, 6.3); c.stroke(); c.beginPath(); c.moveTo(w * 0.5, h * 0.56); c.lineTo(w * 0.5, h * 0.82); c.moveTo(w * 0.28, h * 0.66); c.lineTo(w * 0.72, h * 0.66); c.stroke(); }
    else { for (let i = 0; i < 9; i++) { let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 4; s++) { x += (r() - 0.5) * w * 0.7; y += (r() - 0.5) * h * 0.4; c.lineTo(x, y); } c.stroke(); } c.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.5); }
  });
  const pos = [[-0.5, 0.3, 4], [-0.15, 0.35, -6], [0.25, 0.28, 7], [0.55, 0.3, -3], [-0.35, -0.3, -5], [0.1, -0.28, 5], [0.45, -0.3, -8], [-0.7, -0.25, 3]];
  for (let i = 0; i < o.n; i++) {
    const [x, y, a] = pos[i % pos.length], w = 0.36, h = 0.48;
    p.plano({ tam: [w, h], en: [x, y, 0.012 + i * 0.001], gira: [0, 0, a], textura: hoja(i) });
    p.esfera({ radio: 0.014, en: [x, y + h * 0.43, 0.02 + i * 0.001], color: i % 2 ? '#d62f3a' : '#2a55d6', lados: 6, tinta: false });
  }
  return p.fin();
});
