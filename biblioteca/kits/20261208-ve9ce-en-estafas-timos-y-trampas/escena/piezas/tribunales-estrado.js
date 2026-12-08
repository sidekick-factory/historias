// Estrado de juez del plató «tribunales»: tarima de 0,3 m, mesa de madera roja con balanza dorada al frente, sillón de
// respaldo alto detrás y montañas de legajos a los dos lados del tablero (el centro queda libre para la cara del juez).
// El juez va detrás de la mesa, de pie sobre la tarima: en [x, y + 0.3, z - 0.55].
//   ['tribunales-estrado', { en: [x, y, z], id: 'estrado1', papeles: 1.3, semilla: 2 }]
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';
import { pilaPapeles } from './tribunales-papeles.js';

const ORO = '#f2c230';

registrar('tribunales-estrado', {
  mundo: 'comun',
  desc: 'Estrado de juez: tarima, mesa roja con balanza dorada, sillón alto y torres de legajos sobre el tablero.',
  op: { ancho: 2.4, color: '#9b3a24', terciopelo: '#2f5fbf', papeles: 1.2, semilla: 1 },
}, (o) => {
  const p = new Pieza('tribunales-estrado');
  const W = o.ancho, c = o.color, T = 0.3, H = 1.05, D = 0.7;
  // tarima
  p.caja({ tam: [W + 0.4, T, 1.7], en: [0, 0, -0.35], color: tono(c, 0.7) });
  p.caja({ tam: [W + 0.5, 0.06, 1.8], en: [0, T - 0.02, -0.35], color: tono(c, 0.55) });
  // mesa: frente con molduras y panel
  p.caja({ tam: [W, H, D], en: [0, T, 0.1], color: c });
  p.caja({ tam: [W + 0.16, 0.08, D + 0.14], en: [0, T + H, 0.1], color: tono(c, 0.75) });
  p.caja({ tam: [W - 0.3, H - 0.32, 0.04], en: [0, T + 0.16, 0.47], color: tono(c, 1.15) });
  p.caja({ tam: [W + 0.06, 0.1, D + 0.06], en: [0, T, 0.1], color: tono(c, 0.7), funde: true });
  // balanza dorada en el frente
  const yb = T + H * 0.55, zb = 0.5;
  p.cilindro({ radio: 0.03, alto: 0.32, en: [0, yb - 0.18, zb], color: ORO, lados: 6 });
  p.caja({ tam: [0.5, 0.035, 0.03], en: [0, yb + 0.13, zb], color: ORO, funde: true });
  for (const sx of [-1, 1]) {
    p.extrusion({ forma: [[-0.1, 0], [0.1, 0], [0, 0.17]], fondo: 0.02, en: [sx * 0.24, yb - 0.06, zb], color: ORO, funde: true });
    p.cilindro({ radio: 0.1, radio2: 0.07, alto: 0.03, en: [sx * 0.24, yb - 0.07, zb], color: ORO, funde: true });
  }
  // sillón de respaldo alto
  p.caja({ tam: [0.95, 2.1, 0.16], en: [0, T, -1.05], color: tono(c, 0.6) });
  p.caja({ tam: [0.75, 1.55, 0.04], en: [0, T + 0.4, -0.96], color: o.terciopelo, funde: true });
  p.esfera({ radio: 0.12, en: [-0.48, T + 2.15, -1.05], color: ORO });
  p.esfera({ radio: 0.12, en: [0.48, T + 2.15, -1.05], color: ORO });
  p.extrusion({ forma: [[-0.48, 0], [0.48, 0], [0, 0.32]], fondo: 0.16, en: [0, T + 2.1, -1.05], color: tono(c, 0.6), funde: true });
  // montañas de papeles a los lados del tablero
  const yt = T + H + 0.08;
  pilaPapeles(p, { x0: -W / 2 + 0.45, y0: yt, z0: 0.12, torres: 2, alto: o.papeles, ancho: 0.8, fondo: 0.55, semilla: o.semilla, pergaminos: 1 });
  pilaPapeles(p, { x0: W / 2 - 0.45, y0: yt, z0: 0.12, torres: 2, alto: o.papeles * 1.2, ancho: 0.8, fondo: 0.55, semilla: o.semilla + 7, pergaminos: 1 });
  // un tintero con pluma en el centro, bajo
  p.cilindro({ radio: 0.06, alto: 0.08, en: [0.12, yt, 0.3], color: '#22242e', lados: 10 });
  p.tubo({ puntos: [[0.12, yt + 0.06, 0.3], [0.16, yt + 0.25, 0.28], [0.22, yt + 0.38, 0.26]], radio: 0.012, color: '#f6f3ea', lados: 5 });
  return p.fin();
});
