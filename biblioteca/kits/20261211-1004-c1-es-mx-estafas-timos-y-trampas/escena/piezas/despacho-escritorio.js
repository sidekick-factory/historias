import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('despacho_escritorio', { mundo: 'comun', desc: 'Gran escritorio de despacho de caoba con dos cajoneras, tapete de cuero, panel tallado al frente (+Z) y tirador de latón: 2,3 × 1,1 m, tablero a 0,78 m.', op: { ancho: 2.3, fondo: 1.1, alto: 0.78, color: '#7b3f1f', cuero: '#1f5a3c', laton: '#d9a21f' } }, (o) => {
  const p = new Pieza('despacho_escritorio');
  const { ancho: W, fondo: D, alto: H } = o, mad = tex.madera({ color: o.color });
  const t = 0.07;
  p.caja({ tam: [W + 0.08, t, D + 0.08], en: [0, H - t, 0], textura: mad });
  p.caja({ tam: [W - 0.4, 0.012, D - 0.4], en: [0, H, 0], color: o.cuero, tinta: false });          // tapete
  p.caja({ tam: [W - 0.34, 0.006, D - 0.34], en: [0, H + 0.006, 0], color: o.laton, tinta: false, funde: true, sombra: false }); // filete
  p.caja({ tam: [W - 0.42, 0.008, D - 0.42], en: [0, H + 0.01, 0], color: o.cuero, tinta: false, funde: true, sombra: false });
  const pw = 0.62;
  for (const s of [-1, 1]) {
    const x = s * (W / 2 - pw / 2 - 0.03);
    p.caja({ tam: [pw, H - t, D - 0.08], en: [x, 0.05, 0], color: tono(o.color, 0.92) });
    p.caja({ tam: [pw + 0.04, 0.07, D - 0.04], en: [x, 0, 0], color: tono(o.color, 0.6), funde: true });
    for (let i = 0; i < 3; i++) {
      const y = 0.18 + i * 0.165;
      p.caja({ tam: [pw - 0.1, 0.14, 0.025], en: [x, y, D / 2 - 0.05], color: tono(o.color, 1.12) });
      p.caja({ tam: [0.16, 0.022, 0.03], en: [x, y + 0.06, D / 2 - 0.03], color: o.laton, emite: o.laton, fuerza: 0.12 });
    }
  }
  // panel central del frente: marco y moldura tallada
  const cw = W - 2 * pw - 0.14;
  p.caja({ tam: [cw, H - t - 0.12, 0.04], en: [0, 0.06, D / 2 - 0.12], color: tono(o.color, 1.02) });
  p.caja({ tam: [cw - 0.14, H - t - 0.28, 0.02], en: [0, 0.14, D / 2 - 0.1], color: tono(o.color, 1.2), funde: true });
  p.cilindro({ radio: 0.05, alto: 0.02, lados: 12, en: [0, 0.38, D / 2 - 0.085], gira: [90, 0, 0], color: o.laton, funde: true });
  return p.fin();
});
