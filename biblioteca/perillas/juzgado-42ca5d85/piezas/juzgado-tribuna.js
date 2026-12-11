// Mostrador alto del juez: frente con paneles en relieve y filete dorado, tablero con borde saliente, placa y bloque del mazo.
// Base en y = 0 (se pone sobre la tarima), frente a +Z. Alto total `alto`.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_tribuna', {
  mundo: 'comun',
  desc: 'Mostrador del juez (3,6 × 0,9 m, 0,85 de alto) con paneles en relieve, filete dorado, placa «JUDGE» y bloque del mazo a la derecha.',
  op: { largo: 3.6, fondo: 0.9, alto: 0.85, color: '#9c4f1e', madera: '#c0702e' },
}, (o) => {
  const p = new Pieza('juzgado_tribuna');
  const W = o.largo, D = o.fondo, H = o.alto, t = util.tono;
  p.caja({ tam: [W, H - 0.07, D], color: t(o.color, 0.9), textura: tex.madera({ color: o.color, metros: 1.4 }) });
  const n = Math.round(W / 0.9), pw = (W - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + 0.1 + pw * (i + 0.5);
    p.caja({ tam: [pw - 0.1, H - 0.3, 0.05], en: [x, 0.1, D / 2], color: t(o.color, 1.12) });
    p.caja({ tam: [pw - 0.3, H - 0.5, 0.03], en: [x, 0.2, D / 2 + 0.04], color: t(o.color, 0.82) });
  }
  p.caja({ tam: [W + 0.04, 0.035, 0.03], en: [0, H - 0.17, D / 2 + 0.03], color: '#f2b51d', tinta: false });
  p.caja({ tam: [W + 0.22, 0.07, D + 0.2], en: [0, H - 0.07, 0.04], textura: tex.madera({ color: o.madera, metros: 1.2 }) });
  p.cartel({ texto: 'JUDGE', tam: [0.5, 0.14], en: [-0.9, H + 0.08, D / 2 - 0.05], gira: [-18, 0, 0], fondo: '#f2b51d', colorTexto: '#5a2d0e', borde: '#5a2d0e' });
  p.cilindro({ radio: 0.09, radio2: 0.075, alto: 0.05, lados: 10, en: [0.9, H, 0.1], color: '#6e3a17' });
  p.cilindro({ radio: 0.12, alto: 0.02, lados: 12, en: [0.9, H, 0.1], color: '#f2b51d', funde: true });
  return p.fin();
});
