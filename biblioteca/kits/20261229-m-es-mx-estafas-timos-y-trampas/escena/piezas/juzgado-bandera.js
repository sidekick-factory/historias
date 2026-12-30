// Pieza del plató juzgado: bandera de EE. UU. (13 franjas rojas y blancas, cantón azul con estrellas) en un asta con remate
// dorado y peana. La tela sale hacia +X en cuatro tramos con pliegues. Mira a +Z. partes.tela (mece sola).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texTramo(i, n) {
  return texturaPropia(`juzgado-bandera:${i}:${n}`, null, [256, 340], (g, w, h) => {
    const W = w * n;
    g.save(); g.translate(-i * w, 0);
    const fh = h / 13;
    for (let k = 0; k < 13; k++) { g.fillStyle = k % 2 === 0 ? '#c8202f' : '#fbf7ee'; g.fillRect(0, k * fh, W, fh + 1); }
    const cw = W * 0.42, ch = fh * 7;
    g.fillStyle = '#1f3a8f'; g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#ffffff';
    for (let r = 0; r < 9; r++) {
      const m = r % 2 === 0 ? 6 : 5;
      for (let c = 0; c < m; c++) {
        const x = (r % 2 === 0 ? c + 0.5 : c + 1) * cw / 6, y = (r + 0.5) * ch / 9;
        g.beginPath(); g.arc(x, y, Math.max(2, ch / 44), 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();
    g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(i % 2 ? 0 : w - 12, 0, 12, h);
  });
}

registrar('juzgado_bandera', {
  mundo: 'comun',
  desc: 'Bandera de EE. UU. en asta de 3,4 m con remate dorado: la tela (1,3 × 0,85 m, con pliegues) sale hacia +X desde y = 3,25. Mira a +Z.',
  op: { alto: 3.4, ancho: 1.3, alto_tela: 0.85, mece: true },
}, (o) => {
  const p = new Pieza('juzgado_bandera');
  p.cilindro({ radio: 0.2, alto: 0.1, lados: 12, en: [0, 0, 0], color: '#3d2314' });
  p.cilindro({ radio: 0.035, alto: o.alto, lados: 8, en: [0, 0.1, 0], color: '#6b4226' });
  p.esfera({ radio: 0.07, en: [0, o.alto + 0.12, 0], color: '#f2c230' });
  const tela = p.parte('tela', { en: [0.03, o.alto - 0.08, 0] });
  const n = 4, w = o.ancho / n;
  const ang = [0.22, -0.28, 0.25, -0.2];
  let x = 0, z = 0;
  for (let i = 0; i < n; i++) {
    const a = ang[i];
    tela.plano({ tam: [w, o.alto_tela], en: [x + Math.cos(a) * w / 2, -o.alto_tela / 2 - i * 0.025, z - Math.sin(a) * w / 2], gira: [0, a * 180 / Math.PI, 0], textura: texTramo(i, n), dobleCara: true, sombra: false, tinta: i === 0 });
    x += Math.cos(a) * w; z -= Math.sin(a) * w;
  }
  p.anima((t, g) => { if (o.mece) g.userData.partes.tela.rotation.y = Math.sin(t * 1.3) * 0.04; });
  return p.fin();
});
