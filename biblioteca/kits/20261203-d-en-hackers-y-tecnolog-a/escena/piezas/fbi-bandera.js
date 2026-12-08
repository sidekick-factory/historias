// Plató fbi · bandera de barras y estrellas en su asta de interior, con la tela ondulada.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texBandera(o) {
  return texturaPropia('fbi_bandera:' + JSON.stringify(o), null, [380, 200], (g, w, h) => {
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fbf7ee' : o.rojo; g.fillRect(0, (i * h) / 13, w, h / 13 + 1); }
    const cw = w * 0.4, ch = (h * 7) / 13;
    g.fillStyle = o.azul; g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#ffffff';
    for (let f = 0; f < 9; f++) for (let c = 0; c < (f % 2 ? 5 : 6); c++) {
      const x = (c + (f % 2 ? 1 : 0.5)) * (cw / 6), y = (f + 0.6) * (ch / 9.4);
      g.beginPath(); g.arc(x, y, 3.6, 0, 7); g.fill();
    }
  });
}

registrar('fbi_bandera', {
  mundo: 'comun',
  desc: 'Plató fbi: bandera de barras y estrellas en asta de interior (2,5 m) con peana y remate dorado; la tela (1,1 × 0,7 m) ondea hacia +X y se ve desde +Z. partes.tela.',
  op: { alto: 2.5, ancho: 1.1, altoTela: 0.7, rojo: '#d62839', azul: '#1f3a93', oro: '#f2c230', asta: '#6e4a2c' },
}, (o) => {
  const p = new Pieza('fbi_bandera');
  const H = o.alto;
  p.cilindro({ radio: 0.2, radio2: 0.16, alto: 0.06, lados: 16, color: o.oro });
  p.cilindro({ radio: 0.07, radio2: 0.05, alto: 0.12, lados: 12, en: [0, 0.06, 0], color: o.asta, funde: true });
  p.cilindro({ radio: 0.025, alto: H - 0.1, lados: 10, en: [0, 0.06, 0], color: o.asta });
  p.esfera({ radio: 0.06, en: [0, H, 0], color: o.oro });
  p.cilindro({ radio: 0.012, radio2: 0, alto: 0.14, lados: 8, en: [0, H + 0.04, 0], color: o.oro, funde: true });
  // tela en cinco tiras en zigzag (onda)
  const tela = p.parte('tela', { en: [0.03, H - 0.1 - o.altoTela / 2, 0] });
  const n = 5, dx = o.ancho / n, amp = 0.07;
  const zs = [0, amp, -amp * 0.3, amp * 0.9, -amp * 0.1, amp * 0.6];
  for (let i = 0; i < n; i++) {
    const x0 = i * dx, x1 = (i + 1) * dx, z0 = zs[i], z1 = zs[i + 1];
    const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0) * 180 / Math.PI;
    tela.plano({ tam: [L + 0.004, o.altoTela - i * 0.012], en: [(x0 + x1) / 2, -i * 0.006, (z0 + z1) / 2], gira: a, textura: texBandera(o), uv: [i / n, 0, 1 / n, 1], dobleCara: true, funde: i > 0 });
  }
  return p.fin();
});
