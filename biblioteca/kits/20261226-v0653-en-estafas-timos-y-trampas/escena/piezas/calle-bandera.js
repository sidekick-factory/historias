// Bandera de las barras y estrellas en un asta de 6 m: tela ondulada con un pliegue fijo (no se mueve). Mira a +Z.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('calle_bandera', {
  mundo: 'comun',
  desc: 'Asta de 6 m con la bandera de EE. UU. (1,6 × 1,0 m) desplegada hacia +X.',
  op: { alto: 6, ancho: 1.7, rojo: '#d02a2f', azul: '#1f3f9a' },
}, (o) => {
  const p = new Pieza('calle_bandera');
  const tx = texturaPropia('calle-bandera:' + o.rojo + o.azul, null, [380, 240], (g, w, h) => {
    const fh = h / 13;
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fff6e4' : o.rojo; g.fillRect(0, i * fh, w, fh + 1); }
    g.fillStyle = o.azul; g.fillRect(0, 0, w * 0.42, fh * 7);
    g.fillStyle = '#fff6e4';
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) { g.beginPath(); g.arc(w * 0.42 * (c + 0.5) / 5, fh * 7 * (f + 0.5) / 4, 5, 0, 7); g.fill(); }
  });
  p.cilindro({ radio: 0.05, radio2: 0.035, alto: o.alto, lados: 8, color: '#e8e0c8' });
  p.esfera({ radio: 0.1, en: [0, o.alto + 0.08, 0], color: '#e0a83a' });
  const H = o.ancho * 0.62;
  p.plano({ tam: [o.ancho, H], en: [o.ancho / 2 + 0.05, o.alto - H / 2 - 0.2, 0.03], textura: tx, dobleCara: true, tinta: true, sombra: false });
  return p.fin();
});
