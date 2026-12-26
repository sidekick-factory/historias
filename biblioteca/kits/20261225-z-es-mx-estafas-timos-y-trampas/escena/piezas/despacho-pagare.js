// Pagaré de papel crema SIN FIRMAR sobre una mesa (0,40 × 0,56 m, tumbado): línea de firma vacía y lacre sin usar.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texPagare() {
  return texturaPropia('desp_pagare', null, [320, 448], (g, w, h, r) => {
    g.fillStyle = '#f6e8c0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#a7792d'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    g.lineWidth = 2; g.strokeRect(20, 20, w - 40, h - 40);
    g.fillStyle = '#6b3a1e'; g.font = '900 46px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('PAGARÉ', w / 2, 82);
    g.fillStyle = '#8a6a42'; for (let i = 0; i < 9; i++) g.fillRect(40, 118 + i * 26, (w - 80) * (i === 8 ? 0.55 : r.entre(0.86, 1)), 9);
    g.fillStyle = '#6b3a1e'; g.font = '900 30px Nunito, sans-serif'; g.textAlign = 'left'; g.fillText('FIRMA', 42, h - 84);
    g.strokeStyle = '#3a2a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(40, h - 52); g.lineTo(w - 120, h - 52); g.stroke();
  });
}

registrar('desp_pagare', {
  mundo: 'dinero',
  desc: 'Pagaré sin firmar (0,40 × 0,56 m), tumbado sobre una mesa, con lacre rojo sin estampar. Se lee desde +Z.',
  op: { ancho: 0.4 },
}, (o) => {
  const p = new Pieza('desp_pagare');
  const W = o.ancho, H = W * 1.4;
  p.caja({ tam: [W, 0.004, H], en: [0, 0, 0], color: '#efdfae' });
  const h = p.parte('hoja', { en: [0, 0.012, 0], gira: [-90, 0, 0] });
  h.plano({ tam: [W, H], en: [0, 0, 0], textura: texPagare(), sombra: false });
  p.cilindro({ radio: W * 0.1, alto: 0.012, lados: 14, en: [W * 0.3, 0.004, H * 0.3], color: '#b3202c' });
  p.cilindro({ radio: W * 0.06, alto: 0.004, lados: 12, en: [W * 0.3, 0.016, H * 0.3], color: '#d9483d', funde: true });
  return p.fin();
});
