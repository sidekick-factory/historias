// tribunal_estrado — estrado del juez (6,4 × 2,2 m; plataforma de 0,5 m) con el pupitre central (tablero a 1,25 m),
// dos mesitas de escribano a los lados, el sillón de respaldo alto detrás y un peldaño al frente (+Z).
// Origen: centro de la base en el suelo. Con `en: [0, 0, -3.9]` el frente del pupitre queda en z = -3,05 y el juez en
// [0, 0.5, -3.6] queda justo detrás del pupitre (el mazo en [0.3, 1.25, -3.3] sobre el tablero).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_estrado', {
  mundo: 'comun',
  desc: 'Estrado de juez con pupitre central, mesitas de escribano, sillón de respaldo alto y peldaño. Base 6,4 × 2,2 m, plataforma 0,5 m, tablero 1,25 m.',
  op: { ancho: 6.4, fondo: 2.2, madera: '#6a2a10', claro: '#8c3d17', oro: '#e8b230', cuero: '#8e1a26' },
}, (o) => {
  const p = new Pieza('tribunal_estrado', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = 0.5, F = D / 2;
  // plataforma
  p.caja({ tam: [W, H - 0.05, D], en: [0, 0, 0], color: tono(o.madera, 0.8) });
  p.caja({ tam: [W + 0.08, 0.06, D + 0.08], en: [0, H - 0.06, 0], textura: tex.tablones({ color: o.claro, tablas: 8, metros: 1.2 }) });
  // faldón con paneles resaltados y galón dorado
  for (let i = 0; i < 6; i++) p.caja({ tam: [0.86, 0.3, 0.03], en: [-W / 2 + 0.58 + i * ((W - 1.16) / 5), 0.07, F + 0.005], color: tono(o.claro, 0.92) });
  p.caja({ tam: [W + 0.1, 0.035, 0.06], en: [0, H - 0.1, F + 0.03], color: o.oro });
  p.caja({ tam: [W + 0.1, 0.035, 0.06], en: [0, 0.01, F + 0.03], color: o.oro });
  // peldaño
  p.caja({ tam: [2.4, 0.25, 0.5], en: [0, 0, F + 0.29], textura: tex.tablones({ color: o.claro, tablas: 4, metros: 1 }) });
  p.caja({ tam: [2.4, 0.03, 0.04], en: [0, 0.25, F + 0.52], color: o.oro });
  // pupitre central
  const pz = 0.62, pd = 0.46;
  p.caja({ tam: [3.0, 0.69, pd], en: [0, H, pz], color: o.madera });
  p.caja({ tam: [3.22, 0.07, pd + 0.1], en: [0, H + 0.68, pz], textura: tex.madera({ color: o.claro }) });
  p.caja({ tam: [3.26, 0.035, 0.04], en: [0, H + 0.65, pz + pd / 2 + 0.07], color: o.oro });
  for (const x of [-1.15, -0.62, 0.62, 1.15]) p.caja({ tam: [0.45, 0.46, 0.03], en: [x, H + 0.1, pz + pd / 2 + 0.01], color: tono(o.claro, 1.05) });
  // escudo dorado al frente del pupitre
  p.cilindro({ radio: 0.24, alto: 0.04, lados: 24, en: [0, H + 0.33, pz + pd / 2 + 0.04], gira: [90, 0, 0], centro: true, color: o.oro });
  p.cilindro({ radio: 0.18, alto: 0.05, lados: 24, en: [0, H + 0.33, pz + pd / 2 + 0.05], gira: [90, 0, 0], centro: true, color: '#8e1a26' });
  p.caja({ tam: [0.05, 0.22, 0.03], en: [0, H + 0.33, pz + pd / 2 + 0.08], centro: true, color: o.oro });
  p.caja({ tam: [0.26, 0.03, 0.03], en: [0, H + 0.4, pz + pd / 2 + 0.08], centro: true, color: o.oro });
  // mesitas de escribano
  for (const s of [-1, 1]) {
    const x = s * 2.35;
    p.caja({ tam: [1.3, 0.52, 0.5], en: [x, H, pz], color: o.madera });
    p.caja({ tam: [1.42, 0.05, 0.6], en: [x, H + 0.52, pz], textura: tex.madera({ color: o.claro }) });
    for (let i = -1; i <= 1; i++) p.caja({ tam: [0.32, 0.36, 0.03], en: [x + i * 0.4, H + 0.06, pz + 0.26], color: tono(o.claro, 1.05) });
    p.caja({ tam: [1.44, 0.03, 0.04], en: [x, H + 0.5, pz + 0.31], color: o.oro });
  }
  // sillón de respaldo alto detrás del pupitre
  const cz = -0.32;
  p.caja({ tam: [0.9, 0.42, 0.7], en: [0, H, cz], color: o.madera });
  p.caja({ tam: [0.78, 0.1, 0.6], en: [0, H + 0.42, cz + 0.02], color: o.cuero });
  p.caja({ tam: [1.1, 1.75, 0.1], en: [0, H + 0.2, cz - 0.3], color: tono(o.madera, 0.75) });
  p.caja({ tam: [0.8, 1.45, 0.04], en: [0, H + 0.4, cz - 0.24], color: o.cuero });
  p.caja({ tam: [1.2, 0.1, 0.14], en: [0, H + 1.95, cz - 0.3], color: o.oro });
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.07, en: [s * 0.55, H + 2.0, cz - 0.3], color: o.oro, lados: 8 });
    p.caja({ tam: [0.1, 0.35, 0.55], en: [s * 0.5, H + 0.42, cz + 0.02], color: o.madera });
  }
  return p.fin();
});
