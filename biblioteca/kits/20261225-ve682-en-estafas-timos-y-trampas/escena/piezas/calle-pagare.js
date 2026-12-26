// El pagaré de Carnegie: una hoja de 0,5 × 0,7 m con «PAGARÉ», líneas de texto, el sello rojo y la firma «A. Carnegie».
// Tumbado en el suelo mira hacia arriba (con `tumbado: true`); la parte `hoja` se mueve con alFotograma (caída, rebote).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texPagare(firma) {
  return texturaPropia('calle_pagare:' + firma, null, [384, 538], (g, w, h, r) => {
    g.fillStyle = '#f6ecd0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#8a6a3a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
    g.strokeStyle = '#b89a62'; g.lineWidth = 2; g.strokeRect(24, 24, w - 48, h - 48);
    g.fillStyle = '#3a2a1c'; g.textAlign = 'center';
    g.font = '900 62px Georgia, serif'; g.fillText('PAGARÉ', w / 2, 100);
    g.fillStyle = '#6a5a46';
    for (let i = 0; i < 9; i++) g.fillRect(48, 140 + i * 30, (w - 96) * (i === 8 ? 0.55 : r.entre(0.85, 1)), 10);
    g.fillStyle = '#3a2a1c'; g.font = '900 34px Georgia, serif'; g.fillText('$ 1.000.000', w / 2, 440);
    g.strokeStyle = '#1d2a78'; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(52, h - 70); g.bezierCurveTo(70, h - 130, 100, h - 40, 120, h - 90); g.bezierCurveTo(135, h - 120, 150, h - 50, 190, h - 80); g.bezierCurveTo(215, h - 100, 240, h - 60, 300, h - 84); g.stroke();
    g.fillStyle = '#1d2a78'; g.font = 'italic 900 26px Georgia, serif'; g.textAlign = 'left'; g.fillText(firma, 58, h - 38);
  });
}

registrar('calle_pagare', {
  mundo: 'comun',
  desc: 'Pagaré de atrezo (0,5×0,7 m) con «PAGARÉ», sello de lacre y firma «A. Carnegie». `tumbado` lo deja en el suelo; partes.hoja.',
  op: { ancho: 0.5, tumbado: true, firma: 'A. Carnegie' },
}, (o) => {
  const p = new Pieza('calle_pagare');
  const W = o.ancho, H = W * 1.4;
  const h = p.parte('hoja', o.tumbado ? { en: [0, 0.012, H / 2], gira: [-90, 0, 0] } : { en: [0, 0, 0], gira: [-10, 0, 0] });
  h.plano({ tam: [W, H], en: [0, H / 2 + 0.005, 0], textura: texPagare(o.firma), dobleCara: true });
  h.cilindro({ radio: W * 0.1, alto: 0.01, lados: 12, en: [W * 0.3, H * 0.34, 0.002], gira: [90, 0, 0], color: '#c0392b' });
  h.cilindro({ radio: W * 0.055, alto: 0.008, lados: 10, en: [W * 0.3, H * 0.34, 0.012], gira: [90, 0, 0], color: '#e0604f', funde: true });
  return p.fin();
});
