// Calendario de pared de hoja grande con un día rodeado (por defecto el 12 de mayo). Trasera en z = 0, origen en su centro.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texHoja(mes, dias, primero, marcado) {
  return texturaPropia(`oficina-calendario:${mes}:${dias}:${primero}:${marcado}`, null, [320, 400], (g, w, h) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d62f2f'; g.fillRect(0, 0, w, 84);
    g.fillStyle = '#ffffff'; g.font = '900 52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(mes, w / 2, 44);
    g.fillStyle = '#2a2a3a'; g.font = '700 22px sans-serif';
    ['L', 'M', 'X', 'J', 'V', 'S', 'D'].forEach((d, i) => g.fillText(d, 28 + i * 44, 108));
    for (let d = 1; d <= dias; d++) {
      const k = d - 1 + primero, c = k % 7, f = Math.floor(k / 7), x = 28 + c * 44, y = 148 + f * 52;
      if (d === marcado) {
        g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill();
        g.strokeStyle = '#d62f2f'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 22, 0, 7); g.stroke();
        g.fillStyle = '#b3121f'; g.font = '900 26px sans-serif';
      } else { g.fillStyle = c >= 5 ? '#c0392b' : '#2a2a3a'; g.font = '700 24px sans-serif'; }
      g.fillText(String(d), x, y + 1);
    }
  });
}

registrar('oficina_calendario', {
  mundo: 'actual',
  desc: 'Calendario de pared (0,6 × 0,75 m) con un día marcado; trasera en z = 0, origen en su centro.',
  op: { mes: 'MAYO', dias: 31, primero: 0, marcado: 12, ancho: 0.64 },
}, (o) => {
  const p = new Pieza('oficina_calendario');
  const w = o.ancho, h = w * 1.25;
  p.caja({ tam: [w + 0.04, h + 0.04, 0.02], en: [0, 0, 0.01], centro: true, color: '#3a3d4a' });
  p.plano({ tam: [w, h], en: [0, 0, 0.026], textura: texHoja(o.mes, o.dias, o.primero, o.marcado) });
  p.cilindro({ radio: 0.012, alto: 0.03, centro: true, en: [0, h / 2 + 0.01, 0.03], gira: [90, 0, 0], lados: 8, color: '#c9ced8' });
  return p.fin();
});
