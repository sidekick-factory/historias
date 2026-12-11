// Panelado de pared de tribunal: bastidor de madera con paneles hundidos en dos filas, pilastras y cornisa dorada.
// Trasera en z = 0, mira a +Z, base en y = 0.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_panelado', {
  mundo: 'comun',
  desc: 'Panel de pared de nogal para el fondo de una sala de juicios: ancho × alto m, filas de paneles con relieve, pilastras laterales y friso dorado arriba.',
  op: { ancho: 3.2, alto: 3.6, color: '#8a3f17', filas: 2 },
}, (o) => {
  const p = new Pieza('juzgado_panelado', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, t = util.tono, c = o.color;
  p.caja({ tam: [W, H, 0.1], textura: tex.madera({ color: c, metros: 1.4 }) });
  const cols = Math.max(1, Math.round(W / 0.8)), pw = (W - 0.5) / cols;
  const fh = (H - 0.6 - 0.25) / o.filas;
  for (let f = 0; f < o.filas; f++) for (let i = 0; i < cols; i++) {
    const x = -W / 2 + 0.25 + pw * (i + 0.5), y = 0.25 + f * fh + fh / 2;
    p.caja({ tam: [pw - 0.1, fh - 0.12, 0.05], centro: true, en: [x, y, 0.07], color: t(c, 1.18) });
    p.caja({ tam: [pw - 0.3, fh - 0.32, 0.03], centro: true, en: [x, y, 0.1], color: t(c, 0.85) });
  }
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.18, H, 0.18], en: [s * (W / 2 - 0.09), 0, 0.04], color: t(c, 1.05) });
    p.caja({ tam: [0.26, 0.12, 0.24], en: [s * (W / 2 - 0.09), H - 0.12, 0.05], color: '#f2b51d' });
  }
  p.caja({ tam: [W + 0.1, 0.1, 0.22], en: [0, H - 0.35, 0.08], color: t(c, 0.9) });
  p.caja({ tam: [W + 0.1, 0.05, 0.25], en: [0, H - 0.2, 0.09], color: '#f2b51d', tinta: false });
  return p.fin();
});
