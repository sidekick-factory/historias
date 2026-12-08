// Montón de carpetas de cartulina (expedientes) con el sello rojo «CLASSIFIED» en la de arriba.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

const texExpediente = (texto) => texturaPropia('fbi_expediente:' + texto, null, [320, 240], (g, w, h) => {
  g.fillStyle = '#e9c98a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f6f3ea'; g.fillRect(24, 20, 140, 26);
  g.fillStyle = 'rgba(40,40,70,0.6)'; g.fillRect(32, 30, 100, 6);
  g.save(); g.translate(w / 2, h * 0.6); g.rotate(-0.18);
  g.strokeStyle = '#d0283a'; g.lineWidth = 7; g.strokeRect(-130, -32, 260, 64);
  g.fillStyle = '#d0283a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 40px Nunito, sans-serif'; g.fillText(texto, 0, 3);
  g.restore();
});

registrar('fbi_carpetas', {
  mundo: 'actual',
  desc: 'Montón de `n` carpetas de expediente (0,32 × 0,24 m) con papeles asomando; la de arriba lleva un sello rojo con `texto`.',
  op: { n: 5, texto: 'CLASSIFIED', color: '#e2bf7e', semilla: 2 },
}, (o) => {
  const p = new Pieza('fbi_carpetas');
  const r = azar(o.semilla), cols = [o.color, '#d6a85e', '#9cc1e6', o.color, '#e6d9b8'];
  let y = 0;
  for (let i = 0; i < o.n; i++) {
    const g = r.entre(-12, 12), x = r.entre(-0.02, 0.02), z = r.entre(-0.015, 0.015);
    if (r() < 0.6) p.caja({ tam: [0.3, 0.006, 0.22], en: [x + 0.03, y + 0.008, z - 0.01], gira: g + 6, color: '#f6f3ea' });
    p.caja({ tam: [0.32, 0.016, 0.24], en: [x, y, z], gira: g, color: cols[i % cols.length], funde: i > 0 });
    y += 0.02;
    if (i === o.n - 1) p.plano({ tam: [0.31, 0.23], suelo: true, en: [x, y - 0.0035, z], gira: [0, g, 0], textura: texExpediente(o.texto), tinta: false, sombra: false });
  }
  return p.fin();
});
