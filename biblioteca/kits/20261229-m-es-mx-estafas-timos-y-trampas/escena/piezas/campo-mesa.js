// Pieza «campo-mesa»: mesa de feria de Oscar con mantel de cuadros rojos y blancos que cuelga por delante y por los lados.
// 1,9 × 0,95 m, tablero a 0,80 m. El frente mira a +Z (el público); el origen es el centro de la base.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function cuadros(c1, c2) {
  return texturaPropia(`campo:cuadros:${c1}:${c2}`, 0.5, 128, (g, w, h) => {
    g.fillStyle = c2; g.fillRect(0, 0, w, h);
    g.fillStyle = c1; g.globalAlpha = 0.9; g.fillRect(0, 0, w / 2, h); g.globalAlpha = 1;
    g.fillStyle = tono(c1, 0.8); g.fillRect(0, 0, w / 2, h / 2);
    g.fillStyle = tono(c1, 1.0); g.fillRect(w / 2, h / 2, w / 2, h / 2);
  });
}

registrar('campo-mesa', { mundo: 'comun', desc: 'Mesa de feria con mantel de cuadros (1,9×0,95 m, tablero a 0,8 m), el mantel cuelga hasta 0,3 m del suelo.', op: { ancho: 1.9, fondo: 0.95, color: '#2a63c9', color2: '#fbf4e4' } }, (o) => {
  const p = new Pieza('campo-mesa');
  const W = o.ancho, D = o.fondo, T = 0.8, caida = 0.45;
  const tela = cuadros(o.color, o.color2);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.08, T, 0.08], en: [sx * (W / 2 - 0.1), 0, sz * (D / 2 - 0.1)], textura: tex.madera({ color: '#8a5a33' }) });
  p.caja({ tam: [W + 0.08, 0.05, D + 0.08], en: [0, T - 0.05, 0], textura: tela });
  p.caja({ tam: [W + 0.08, caida, 0.025], en: [0, T - 0.05 - caida, D / 2 + 0.03], textura: tela });
  for (const sx of [-1, 1]) p.caja({ tam: [0.025, caida, D + 0.08], en: [sx * (W / 2 + 0.03), T - 0.05 - caida, 0], textura: tela });
  return p.fin();
});
