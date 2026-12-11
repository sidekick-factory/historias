// Banquillo de acusados: cercado de madera con barandilla de balaustres (1,05 m de alto). El origen es donde está de pie el
// acusado (centro del cercado, en el suelo); el frente a +0,65 m en Z, mira a +Z; detrás queda abierto.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_banquillo', {
  mundo: 'comun',
  desc: 'Banquillo de acusados (1,8 × 1,3 m) con frente de paneles, barandilla de balaustres y laterales. El acusado va en el origen.',
  op: { ancho: 1.8, fondo: 1.3, color: '#9c4f1e', madera: '#c0702e' },
}, (o) => {
  const p = new Pieza('juzgado_banquillo');
  const W = o.ancho, D = o.fondo, t = util.tono, zf = 0.65;
  const mad = tex.madera({ color: o.color, metros: 1.2 });
  p.caja({ tam: [W, 0.62, 0.12], en: [0, 0, zf], textura: mad });
  p.caja({ tam: [W - 0.2, 0.34, 0.03], en: [0, 0.14, zf + 0.07], color: t(o.color, 1.15) });
  p.caja({ tam: [W + 0.1, 0.06, 0.2], en: [0, 0.62, zf], color: o.madera });
  for (let i = 0; i < 9; i++) p.cilindro({ radio: 0.025, alto: 0.34, lados: 6, en: [-W / 2 + 0.1 + i * ((W - 0.2) / 8), 0.68, zf], color: t(o.color, 1.2) });
  p.caja({ tam: [W + 0.1, 0.05, 0.14], en: [0, 1.02, zf], color: o.madera });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.12, 0.62, D - 0.1], en: [s * (W / 2), 0, zf - D / 2 + 0.05], textura: mad });
    p.caja({ tam: [0.2, 0.06, D], en: [s * (W / 2), 0.62, zf - D / 2], color: o.madera });
    p.caja({ tam: [0.1, 0.45, 0.1], en: [s * (W / 2), 0.68, zf], color: t(o.color, 0.9) });
  }
  p.caja({ tam: [W - 0.2, 0.06, D - 0.2], en: [0, 0.4, zf - D / 2 - 0.35], color: t(o.color, 0.7), tinta: false, sombra: false });
  return p.fin();
});
