// Retrato del «tío muerto» del email: cara redonda blanca de dibujo con bigote enorme y coronita, casaca roja con
// charreteras, en marco dorado con lazo negro de luto en la esquina de arriba a la izquierda y placa «R.I.P.».
// De pared: trasera en z = 0, origen en su centro, mira a +Z. 1,52 × 1,82 m con el marco (escálalo con `escala`).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('palacio-retrato', { mundo: 'comun', desc: 'Retrato del tío muerto (cara de dibujo con bigote y corona) en marco dorado con lazo de luto. Trasera en z=0, origen en el centro.',
  op: { fondo: '#1f7a5a', marco: '#f2c230', casaca: '#d32f2f', piel: '#ffffff', bigote: '#3a2a1a', lazo: '#18141c', placa: 'R.I.P.' } }, (o) => {
  const p = new Pieza('palacio-retrato');
  const W = 1.2, H = 1.5, M = 0.16, D = 0.12;
  // lienzo
  p.caja({ tam: [W, H, 0.03], en: [0, 0, 0.015], centro: true, color: o.fondo });
  p.cilindro({ radio: 0.5, alto: 0.006, gira: [90, 0, 0], centro: true, en: [0, 0.12, 0.034], escala: [1, 1, 1.25], color: '#2f9a72', lados: 28, tinta: false, funde: true });
  // marco dorado con su listón interior y rosetas en las esquinas
  for (const s of [-1, 1]) {
    p.caja({ tam: [W + 2 * M, M, D], en: [0, s * (H / 2 + M / 2), D / 2], centro: true, color: o.marco, emite: o.marco, fuerza: 0.12 });
    p.caja({ tam: [M, H, D], en: [s * (W / 2 + M / 2), 0, D / 2], centro: true, color: o.marco, emite: o.marco, fuerza: 0.12 });
    p.caja({ tam: [W, 0.04, 0.04], en: [0, s * (H / 2 - 0.02), 0.05], centro: true, color: '#c98a1e', funde: true });
    p.caja({ tam: [0.04, H, 0.04], en: [s * (W / 2 - 0.02), 0, 0.05], centro: true, color: '#c98a1e', funde: true });
  }
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1]]) p.esfera({ radio: 0.07, en: [x * (W / 2 + M / 2), y * (H / 2 + M / 2), D + 0.01], color: '#ffd84a', lados: 10 });
  p.esfera({ radio: 0.09, en: [0, H / 2 + M * 0.9, D * 0.6], color: '#ffd84a', lados: 10 });
  // casaca con charreteras, banda y medallas
  const yb = -H / 2;
  p.extrusion({ forma: [[-0.52, yb], [0.52, yb], [0.48, -0.32], [0.36, -0.2], [0.13, -0.15], [-0.13, -0.15], [-0.36, -0.2], [-0.48, -0.32]], fondo: 0.02, en: [0, 0, 0.045], color: o.casaca });
  p.extrusion({ forma: [[-0.12, -0.15], [0.12, -0.15], [0, -0.36]], fondo: 0.012, en: [0, 0, 0.058], color: '#fbf3e0', funde: true });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.11, alto: 0.02, gira: [90, 0, 0], centro: true, escala: [1, 1, 0.55], en: [s * 0.4, -0.25, 0.062], color: o.marco, lados: 14 });
    for (let i = -2; i <= 2; i++) p.caja({ tam: [0.018, 0.08, 0.01], en: [s * 0.4 + i * 0.04, -0.37, 0.062], centro: true, color: '#e8b52a', tinta: false });
  }
  p.caja({ tam: [0.13, 0.95, 0.012], en: [0.02, -0.5, 0.062], gira: [0, 0, 38], centro: true, color: '#2a6fd0' });
  for (const [x, c] of [[-0.24, '#f2c230'], [-0.14, '#e8e8f0'], [0.27, '#f2c230']]) {
    p.caja({ tam: [0.04, 0.07, 0.008], en: [x, -0.5, 0.068], centro: true, color: '#c0392b', tinta: false });
    p.cilindro({ radio: 0.035, alto: 0.012, gira: [90, 0, 0], centro: true, en: [x, -0.57, 0.072], color: c, lados: 12 });
  }
  // cabeza redonda blanca
  const hy = 0.18, R = 0.3;
  p.cilindro({ radio: R, alto: 0.02, gira: [90, 0, 0], centro: true, en: [0, hy, 0.072], color: o.piel, lados: 32 });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.042, alto: 0.01, gira: [90, 0, 0], centro: true, escala: [1, 1, 1.35], en: [s * 0.1, hy + 0.06, 0.086], color: '#15121a', lados: 14, tinta: false });
    p.cilindro({ radio: 0.012, alto: 0.006, gira: [90, 0, 0], centro: true, en: [s * 0.1 + 0.012, hy + 0.08, 0.093], color: '#ffffff', lados: 8, tinta: false });
    p.caja({ tam: [0.13, 0.035, 0.01], en: [s * 0.1, hy + 0.15, 0.086], gira: [0, 0, s * -12], centro: true, color: '#2a1d14', tinta: false });
    p.cilindro({ radio: 0.05, alto: 0.006, gira: [90, 0, 0], centro: true, en: [s * 0.19, hy - 0.06, 0.084], color: '#ff9fb0', lados: 12, tinta: false });
  }
  p.cilindro({ radio: 0.035, alto: 0.008, gira: [90, 0, 0], centro: true, en: [0, hy - 0.02, 0.088], color: '#ffd6c8', lados: 10, tinta: false });
  // bigote enorme de manillar
  const mitad = [[0, -0.02], [0.07, 0.0], [0.15, -0.01], [0.23, -0.05], [0.31, -0.02], [0.36, 0.05], [0.34, 0.1], [0.3, 0.09], [0.31, 0.04], [0.27, 0.0], [0.22, -0.11], [0.14, -0.13], [0.06, -0.1], [0, -0.07]];
  const forma = [...mitad, ...mitad.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
  p.extrusion({ forma, fondo: 0.012, en: [0, hy - 0.06, 0.092], color: o.bigote });
  // coronita ladeada
  p.extrusion({ forma: [[-0.15, 0], [0.15, 0], [0.17, 0.15], [0.085, 0.07], [0, 0.17], [-0.085, 0.07], [-0.17, 0.15]], fondo: 0.02, en: [0.04, hy + R - 0.05, 0.09], gira: [0, 0, -10], color: o.marco, emite: o.marco, fuerza: 0.15 });
  p.cilindro({ radio: 0.025, alto: 0.01, gira: [90, 0, 0], centro: true, en: [0.04, hy + R + 0.01, 0.103], color: '#e0243c', lados: 10, tinta: false });
  // lazo negro de luto cruzando la esquina de arriba a la izquierda
  const cx = -W / 2 + 0.12, cy = H / 2 - 0.12;
  p.caja({ tam: [0.95, 0.12, 0.03], en: [cx, cy, D + 0.02], gira: [0, 0, 45], centro: true, color: o.lazo });
  p.extrusion({ forma: [[0, 0], [-0.2, 0.12], [-0.22, -0.08]], fondo: 0.03, en: [cx + 0.02, cy - 0.02, D + 0.05], color: o.lazo });
  p.extrusion({ forma: [[0, 0], [0.2, -0.12], [0.08, -0.22]], fondo: 0.03, en: [cx + 0.02, cy - 0.02, D + 0.05], color: o.lazo });
  p.esfera({ radio: 0.055, en: [cx + 0.02, cy - 0.02, D + 0.07], color: '#2a2530', lados: 10 });
  // placa
  p.cartel({ texto: o.placa, tam: [0.46, 0.12], fondo: '#ffe07a', colorTexto: '#3a2416', borde: '#8a5a1a', en: [0, -H / 2 - M / 2, D + 0.006] });
  return p.fin();
});
