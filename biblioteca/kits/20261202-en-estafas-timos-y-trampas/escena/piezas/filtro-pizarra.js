// Pizarra de la investigadora (plató «filtro»): 2,4 × 1,5 m sobre patas con ruedas; la cara se lee siempre (no recibe luz).
// Dibujo: fórmula garabateada arriba; barra SMART bajita (verde, «$») y barra DUMB enorme (dorada, «$$$»).
// `en` = centro de la base; mira a +Z. El tablero va de y = 0,85 a 2,35. La barra DUMB queda en x ≈ +0,35, y ≈ 1,45 (local).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texDibujo(o) {
  return texturaPropia('filtro_pizarra:' + JSON.stringify(o), null, [1024, 640], (g, w, h, r) => {
    g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, w, h);
    g.lineCap = 'round'; g.lineJoin = 'round';
    const tinta = '#1f2f5c';
    // fórmula garabateada
    g.fillStyle = tinta; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '900 58px Nunito, sans-serif';
    g.save(); g.translate(40, 62); g.rotate(-0.025); g.fillText(o.formula, 0, 0); g.restore();
    g.strokeStyle = '#e23b3b'; g.lineWidth = 6; g.beginPath(); g.moveTo(44, 108); g.bezierCurveTo(260, 96, 520, 112, 700, 98); g.stroke();
    // ejes
    const X0 = 70, Y0 = 560;
    g.strokeStyle = tinta; g.lineWidth = 9;
    g.beginPath(); g.moveTo(X0, 150); g.lineTo(X0, Y0); g.lineTo(w - 50, Y0); g.stroke();
    g.beginPath(); g.moveTo(X0 - 16, 172); g.lineTo(X0, 148); g.lineTo(X0 + 16, 172); g.stroke();
    const barra = (x0, x1, top, relleno, raya) => {
      g.fillStyle = relleno; g.fillRect(x0, top, x1 - x0, Y0 - top);
      g.save(); g.beginPath(); g.rect(x0, top, x1 - x0, Y0 - top); g.clip();
      g.strokeStyle = raya; g.lineWidth = 8;
      for (let k = -600; k < 600; k += 34) { g.beginPath(); g.moveTo(x0 + k, Y0); g.lineTo(x0 + k + 300, Y0 - 300); g.stroke(); }
      g.restore();
      g.strokeStyle = tinta; g.lineWidth = 8; g.strokeRect(x0, top, x1 - x0, Y0 - top);
    };
    // SMART: bajita
    barra(150, 360, 470, '#38c95a', '#22a344');
    // DUMB: enorme
    barra(560, 860, 215, '#ffc928', '#f0a400');
    g.textAlign = 'center';
    g.font = '900 78px Nunito, sans-serif'; g.fillStyle = '#1d9a3f'; g.fillText('$', 255, 420);
    g.font = '900 104px Nunito, sans-serif'; g.lineWidth = 10; g.strokeStyle = tinta; g.strokeText('$$$', 710, 160); g.fillStyle = '#ffb400'; g.fillText('$$$', 710, 160);
    // círculo rojo alrededor de $$$
    g.strokeStyle = '#e23b3b'; g.lineWidth = 7; g.beginPath(); g.ellipse(712, 160, 165, 62, -0.06, 0.3, Math.PI * 2 + 0.1); g.stroke();
    // etiquetas
    g.font = '900 50px Nunito, sans-serif'; g.fillStyle = tinta;
    g.fillText('SMART', 255, 604); g.fillText('DUMB', 710, 604);
    // flechita de garabato
    g.strokeStyle = '#2468d8'; g.lineWidth = 6; g.beginPath(); g.moveTo(400, 300); g.quadraticCurveTo(470, 240, 535, 290); g.stroke();
    g.beginPath(); g.moveTo(515, 270); g.lineTo(538, 293); g.lineTo(508, 300); g.stroke();
  }, 1);
}

registrar('filtro_pizarra', { mundo: 'comun', desc: 'Pizarra blanca 2,4 × 1,5 m sobre patas con barras SMART ($) y DUMB ($$$) y una fórmula.',
  op: { ancho: 2.4, alto: 1.5, marco: '#c9ced8', formula: 'PROFIT = replies × gullible' } }, (o) => {
  const p = new Pieza('filtro_pizarra');
  const w = o.ancho, h = o.alto, y0 = 0.85, METAL = '#5a6478';
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.06, y0 + h + 0.05, 0.05], en: [s * (w / 2 + 0.04), 0.1, 0], color: METAL });
    p.caja({ tam: [0.08, 0.06, 0.8], en: [s * (w / 2 + 0.04), 0.06, 0], color: METAL, funde: true });
    for (const sz of [-1, 1]) p.esfera({ radio: 0.05, lados: 8, en: [s * (w / 2 + 0.04), 0.05, sz * 0.36], color: '#16161c' });
  }
  p.caja({ tam: [w + 0.06, h + 0.06, 0.05], en: [0, y0 - 0.03, 0], color: o.marco });
  p.plano({ tam: [w - 0.06, h - 0.06], en: [0, y0 + h / 2, 0.028], textura: texDibujo({ formula: o.formula }), letrero: true, sombra: false });
  p.caja({ tam: [w * 0.6, 0.04, 0.1], en: [0, y0 - 0.06, 0.06], color: o.marco });
  ['#e23b3b', '#2468d8', '#2aa84a'].forEach((c, i) => p.caja({ tam: [0.15, 0.03, 0.03], en: [-0.25 + i * 0.22, y0 - 0.02, 0.08], color: c }));
  return p.fin();
});
