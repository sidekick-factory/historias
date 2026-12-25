// Libro de cuentas abierto sobre un atril inclinado: páginas rayadas con columnas rojas y cifras.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function paginas(o) {
  return texturaPropia('oficina_libro:' + o.rojo + o.saldo, null, [512, 384], (g, w, h, r) => {
    g.fillStyle = '#f6ecd0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ead9ae'; g.fillRect(w / 2 - 6, 0, 12, h);
    for (let lado = 0; lado < 2; lado++) {
      const x0 = lado * w / 2 + 18, x1 = (lado + 1) * w / 2 - 18;
      g.strokeStyle = '#7f9fd0'; g.lineWidth = 1.5;
      for (let y = 40; y < h - 14; y += 22) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
      g.strokeStyle = o.rojo; g.lineWidth = 3;
      for (const fx of [0.5, 0.74, 0.9]) { g.beginPath(); g.moveTo(x0 + (x1 - x0) * fx, 14); g.lineTo(x0 + (x1 - x0) * fx, h - 14); g.stroke(); }
      g.beginPath(); g.moveTo(x0, 30); g.lineTo(x1, 30); g.stroke();
      g.fillStyle = '#1b2a6b'; g.font = 'bold 15px serif';
      for (let y = 56; y < h - 20; y += 22) {
        const k = Math.floor(r.entre(2, 9));
        g.fillRect(x0 + 4, y - 9, 20 + r.entre(0, 80), 3);
        for (let c = 0; c < 2; c++) g.fillText(String(Math.floor(r.entre(10, 9999))), x0 + (x1 - x0) * (0.55 + c * 0.2), y - 2 + k * 0);
      }
    }
    g.fillStyle = o.rojo; g.font = 'bold 26px serif'; g.fillText(o.saldo, w / 2 + 40, h - 22);
  });
}

registrar('oficina_libro_cuentas', {
  mundo: 'dinero',
  desc: 'Libro de cuentas abierto en un atril inclinado (0,8 m de ancho, 0,5 de alto): páginas rayadas con cifras, tapas de cuero rojo. Mira a +Z.',
  op: { color: '#a61e2e', rojo: '#d62f2f', saldo: '-$4.000' },
}, (o) => {
  const p = new Pieza('oficina_libro_cuentas');
  const a = p.parte('atril', { en: [0, 0.03, 0], gira: [-38, 0, 0] });
  a.caja({ tam: [0.9, 0.6, 0.03], en: [0, 0, 0], color: '#3a1d0e' });
  a.caja({ tam: [0.86, 0.54, 0.1], en: [0, 0.04, 0.025], color: o.color });
  a.plano({ tam: [0.78, 0.45], en: [0, 0.29, 0.126], textura: paginas(o), funde: true });
  a.caja({ tam: [0.05, 0.5, 0.01], en: [0.36, 0.06, 0.13], color: '#f2c230', funde: true });
  a.caja({ tam: [0.8, 0.03, 0.05], en: [0, -0.01, 0.07], color: '#c98a2c' });
  // pie del atril (cuña)
  p.caja({ tam: [0.82, 0.06, 0.34], en: [0, 0, 0.02], color: '#3a1d0e' });
  return p.fin();
});
