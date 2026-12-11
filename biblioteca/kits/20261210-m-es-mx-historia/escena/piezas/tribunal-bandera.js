// tribunal_bandera — bandera tricolor holandesa (rojo, blanco, azul) en asta de 2,8 m con base redonda, pomo dorado y
// cordón. La tela (1,4 × 0,9 m, ondulada) sale hacia +X (o −X con `lado: -1`). partes.tela se mece sola (función pura de t).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_bandera', {
  mundo: 'comun',
  desc: 'Bandera tricolor holandesa en asta con base y pomo dorado (2,8 m). La tela sale hacia `lado` (1 = +X, −1 = −X); partes.tela ondea.',
  op: { lado: 1, alto: 2.8, oro: '#e8b230', rojo: '#d6232f', azul: '#2850b0', blanco: '#fbf6e8', ondea: true },
}, (o) => {
  const p = new Pieza('tribunal_bandera');
  const H = o.alto, s = o.lado;
  p.cilindro({ radio: 0.26, radio2: 0.2, alto: 0.12, lados: 16, en: [0, 0, 0], color: '#5a2a12' });
  p.cilindro({ radio: 0.16, radio2: 0.1, alto: 0.1, lados: 16, en: [0, 0.12, 0], color: o.oro });
  p.cilindro({ radio: 0.03, alto: H - 0.2, lados: 8, en: [0, 0.2, 0], color: '#6a3216' });
  p.esfera({ radio: 0.065, en: [0, H, 0], color: o.oro, lados: 10 });
  const W = 1.4, A = 0.3, top = H - 0.2;
  const tela = p.parte('tela', { en: [0, top, 0.02] });
  const franjas = [o.rojo, o.blanco, o.azul];
  const N = 1;
  for (let f = 0; f < 3; f++) for (let i = 0; i < N; i++) {
    const w = W / N;
    tela.caja({ tam: [w + 0.005, A, 0.025], en: [s * (0.04 + (i + 0.5) * w), -(f + 0.5) * A - 0.02, 0], centro: true, color: franjas[f], funde: f > 0 });
  }
  tela.cilindro({ radio: 0.012, alto: W, lados: 6, centro: true, en: [s * (0.04 + W / 2), -0.01, 0], gira: [0, 0, 90], color: o.oro });
  // cordón y borlas
  p.esfera({ radio: 0.045, en: [0, top - 0.5, 0.05], color: o.oro, lados: 6 });
  if (o.ondea) p.anima((t, g) => { g.userData.partes.tela.rotation.y = s * 0.1 * Math.sin(t * 1.7); g.userData.partes.tela.rotation.z = 0.02 * Math.sin(t * 2.3); });
  return p.fin();
});
