// Bandera de las barras y estrellas en asta de despacho con borla y base (2,4 m). Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texBandera() {
  return texturaPropia('fbi:bandera', null, [390, 256], (g, w, h) => {
    const fh = h / 13;
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#f6f3ea' : '#d62f2f'; g.fillRect(0, i * fh, w, fh + 1); }
    g.fillStyle = '#1f3f9a'; g.fillRect(0, 0, w * 0.4, fh * 7);
    g.fillStyle = '#ffffff';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.arc(14 + c * 24 + (r % 2) * 0, 14 + r * 24 + (r % 2 ? 0 : 0) + r * 0, 4.2, 0, 7); g.fill(); }
  });
}

registrar('fbi_bandera', { mundo: 'comun', desc: 'Bandera de barras y estrellas en asta con base y borla (2,4 m). La tela cuelga mirando a +Z.', op: { ancho: 0.8, largo: 1.2 } }, (o) => {
  const p = new Pieza('fbi_bandera');
  p.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.07, lados: 14, color: '#3a2014' });
  p.cilindro({ radio: 0.025, alto: 2.3, lados: 8, color: '#8a5a33' });
  p.esfera({ radio: 0.05, en: [0, 2.34, 0], color: '#f6c32c' });
  const L = o.largo, A = o.ancho;
  p.caja({ tam: [A + 0.06, 0.03, 0.03], en: [A / 2, 2.12, 0], centro: true, color: '#8a5a33' });
  p.plano({ tam: [A, L * 0.66], en: [A / 2, 2.1 - L * 0.33, 0.02], textura: texBandera(), dobleCara: true });
  p.tubo({ puntos: [[0, 2.1, 0.02], [0.05, 1.96, 0.05], [0.12, 1.9, 0.08]], radio: 0.012, lados: 5, color: '#f6c32c', tinta: false });
  p.esfera({ radio: 0.025, en: [0.12, 1.88, 0.08], color: '#f6c32c' });
  return p.fin();
});
