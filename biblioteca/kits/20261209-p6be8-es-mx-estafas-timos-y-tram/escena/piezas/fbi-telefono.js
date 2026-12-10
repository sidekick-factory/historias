// Teléfono de sobremesa enorme (0,6 m de ancho), rojo, con disco y auricular. Mira a +Z; el origen es el centro de la base.
// partes.auricular: pivote en el centro de la horquilla (súbelo en y para descolgar).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texDisco() {
  return texturaPropia('fbi:disco', null, [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h); const c = 128;
    g.fillStyle = '#f6f3ea'; g.beginPath(); g.arc(c, c, 124, 0, 7); g.fill();
    g.fillStyle = '#1c1c26'; g.beginPath(); g.arc(c, c, 36, 0, 7); g.fill();
    for (let i = 0; i < 10; i++) { const a = Math.PI * 0.9 + (i / 10) * Math.PI * 1.65; g.fillStyle = '#1c1c26'; g.beginPath(); g.arc(c + Math.cos(a) * 82, c + Math.sin(a) * 82, 17, 0, 7); g.fill(); g.fillStyle = '#f6f3ea'; g.beginPath(); g.arc(c + Math.cos(a) * 82, c + Math.sin(a) * 82, 11, 0, 7); g.fill(); }
  });
}

registrar('fbi_telefono', { mundo: 'comun', desc: 'Teléfono de sobremesa gigante (0,6 m). partes.auricular.', op: { color: '#d62f2f', tam: 1 } }, (o) => {
  const p = new Pieza('fbi_telefono');
  const c = o.color;
  p.caja({ tam: [0.6, 0.1, 0.42], en: [0, 0, 0], color: c });
  p.caja({ tam: [0.54, 0.06, 0.34], en: [0, 0.1, -0.02], color: c, gira: [-14, 0, 0] });
  p.plano({ tam: [0.28, 0.28], en: [0, 0.2, 0.135], gira: [-14, 0, 0], textura: texDisco(), alfa: 0.5, funde: true });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.12, 0.05], en: [sx * 0.22, 0.14, -0.1], color: '#a01f1f' });
  const a = p.parte('auricular', { en: [0, 0.3, -0.06] });
  a.tubo({ puntos: [[-0.27, -0.02, 0], [-0.25, 0.04, 0], [-0.12, 0.075, 0], [0.12, 0.075, 0], [0.25, 0.04, 0], [0.27, -0.02, 0]], radio: 0.035, lados: 8, color: '#1c1c26' });
  for (const sx of [-1, 1]) a.cilindro({ radio: 0.07, alto: 0.1, lados: 12, en: [sx * 0.27, -0.12, 0], color: '#1c1c26' });
  // cable en espiral hasta la base
  p.tubo({ puntos: [[0.27, 0.2, -0.06], [0.34, 0.1, 0.1], [0.4, 0.02, 0.22], [0.5, 0.0, 0.3]], radio: 0.012, lados: 5, color: '#1c1c26', tinta: false });
  return p.fin();
});
