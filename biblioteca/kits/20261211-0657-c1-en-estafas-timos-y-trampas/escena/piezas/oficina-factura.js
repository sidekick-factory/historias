// Factura de atrezo en inglés (el `contrato` del kit lleva el rótulo en español). Tumbada sobre una mesa por defecto;
// con `tumbado: false` va de pie e inclinada. Papel de 0,42 x 0,59 m (ancho x ancho·1,4), lacre rojo abajo a la derecha.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texFactura(titulo) {
  return texturaPropia('oficina_factura:' + titulo, null, [320, 448], (g, w, h) => {
    g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f3a6e'; g.fillRect(0, 0, w, 64);
    g.fillStyle = '#ffffff'; g.font = `900 ${titulo.length > 9 ? 27 : 38}px Nunito, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(titulo, 18, 34);
    g.fillStyle = '#8d96a8'; g.font = '800 20px Nunito, sans-serif'; g.fillText('No. 0451  ·  NET 30', 20, 92);
    g.fillStyle = '#c9ced8';
    for (let i = 0; i < 9; i++) g.fillRect(20, 126 + i * 24, i % 4 === 3 ? w * 0.55 : w - 40, 8);
    g.fillStyle = '#1f3a6e'; g.fillRect(20, 346, w - 40, 4);
    g.fillStyle = '#23324f'; g.font = '900 24px Nunito, sans-serif'; g.fillText('AMOUNT DUE', 20, 372);
    g.strokeStyle = '#3d7fd9'; g.lineWidth = 4; g.beginPath(); g.moveTo(24, 420); g.bezierCurveTo(60, 380, 80, 440, 120, 410); g.bezierCurveTo(150, 392, 160, 430, 190, 414); g.stroke();
  });
}

registrar('oficina_factura', {
  mundo: 'comun',
  desc: 'Factura (INVOICE) de atrezo con lacre rojo; tumbada sobre una mesa, centrada en su `en`; partes.hoja.',
  op: { ancho: 0.42, tumbado: true, titulo: 'QUANTA INVOICE' },
}, (o) => {
  const p = new Pieza('oficina_factura');
  const W = o.ancho, H = W * 1.4;
  const h = p.parte('hoja', o.tumbado ? { en: [0, 0.012, H / 2], gira: [-90, 0, 0] } : { en: [0, 0, 0], gira: [-10, 0, 0] });
  h.plano({ tam: [W, H], en: [0, H / 2 + 0.005, 0], textura: texFactura(o.titulo), dobleCara: true });
  h.cilindro({ radio: W * 0.11, alto: 0.02, lados: 12, en: [W * 0.28, H * 0.12, 0.002], gira: [90, 0, 0], color: '#c0392b' });
  h.cilindro({ radio: W * 0.06, alto: 0.01, lados: 10, en: [W * 0.28, H * 0.12, 0.022], gira: [90, 0, 0], color: '#e0604f', funde: true });
  return p.fin();
});
