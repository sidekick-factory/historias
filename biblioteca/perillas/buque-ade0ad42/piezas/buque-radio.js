// Radio militar grande para una mesa: chasis verde, dial redondo con aguja, mandos, válvulas que brillan y bobinas de cobre.
// Más el manipulador de morse delante (palanca = partes.palanca; `transmite: true` la hace teclear sola). Mira a +Z; base en y = 0.
// partes: aguja (gira en Z), palanca (gira en X; positivo = pulsada).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('buque_radio', { mundo: 'comun', desc: 'Radio militar de 1 m con dial, válvulas brillantes, bobinas de cobre y manipulador de morse delante (z=+0,45). partes.aguja y partes.palanca. transmite: true = la palanca teclea sola.', op: { color: '#3f5a4a', transmite: false } }, (o) => {
  const p = new Pieza('buque_radio');
  const W = 1.0, H = 0.5, D = 0.42, Y = 0.04;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.08, Y, 0.08], en: [sx * 0.43, 0, sz * 0.15], color: '#15171d' });
  p.caja({ tam: [W, H, D], en: [0, Y, 0], color: o.color });
  p.caja({ tam: [W - 0.06, H - 0.07, 0.02], en: [0, Y + 0.035, D / 2 + 0.005], color: '#1b1f27' });
  // dial grande
  const zD = D / 2 + 0.03, yD = Y + 0.26;
  p.cilindro({ radio: 0.18, alto: 0.014, en: [-0.2, yD, zD], gira: [90, 0, 0], centro: true, lados: 24, color: '#c9922c' });
  p.cilindro({ radio: 0.155, alto: 0.02, en: [-0.2, yD, zD + 0.004], gira: [90, 0, 0], centro: true, lados: 24, color: '#f2e6b8', funde: true });
  for (let i = 0; i <= 24; i++) {
    const a = (-30 + (i / 24) * 240) * Math.PI / 180, r = 0.125, g = (i % 4 === 0);
    p.caja({ tam: [0.008, g ? 0.04 : 0.025, 0.004], centro: true, en: [-0.2 + Math.cos(a) * r, yD + Math.sin(a) * r, zD + 0.016], gira: [0, 0, (a * 180) / Math.PI - 90], color: '#2a2018', funde: true });
  }
  p.cilindro({ radio: 0.02, alto: 0.03, en: [-0.2, yD, zD + 0.02], gira: [90, 0, 0], centro: true, lados: 10, color: '#2a2018' });
  const aguja = p.parte('aguja', { en: [-0.2, yD, zD + 0.03] });
  aguja.caja({ tam: [0.008, 0.14, 0.004], en: [0, -0.02, 0], color: '#e5232f', emite: '#ff4a3a', fuerza: 0.8 });
  // mandos
  for (const [x, y] of [[0.08, 0.40], [0.22, 0.40], [0.36, 0.40]]) {
    p.cilindro({ radio: 0.042, alto: 0.04, en: [x, Y + y - 0.04, D / 2 + 0.04], gira: [90, 0, 0], centro: true, lados: 14, color: '#0f1116' });
    p.cilindro({ radio: 0.03, alto: 0.02, en: [x, Y + y - 0.04, D / 2 + 0.06], gira: [90, 0, 0], centro: true, lados: 14, color: '#b8bcc8', funde: true });
    p.caja({ tam: [0.008, 0.03, 0.01], centro: true, en: [x, Y + y - 0.025, D / 2 + 0.072], color: '#e5232f', funde: true });
  }
  for (const [x, c] of [[0.1, '#32ff9a'], [0.2, '#ffb02e'], [0.3, '#ff3d3d']]) {
    p.esfera({ radio: 0.022, en: [x, Y + 0.17, D / 2 + 0.04], lados: 8, color: c, emite: c, fuerza: 2 });
  }
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.025, 0.05, 0.03], centro: true, en: [0.08 + i * 0.1, Y + 0.08, D / 2 + 0.04], gira: [0, 0, i % 2 ? 18 : -18], color: '#c8ccd6' });
  // válvulas brillantes y bobinas arriba
  for (let i = 0; i < 4; i++) {
    const x = -0.42 + i * 0.1;
    p.cilindro({ radio: 0.034, alto: 0.1, en: [x, Y + H, -0.1], lados: 10, color: '#ffb458', emite: '#ffa23a', fuerza: 1.5 });
    p.esfera({ radio: 0.034, en: [x, Y + H + 0.1, -0.1], lados: 10, color: '#ffc477', emite: '#ffa23a', fuerza: 1.5, funde: true });
    p.cilindro({ radio: 0.04, alto: 0.02, en: [x, Y + H, -0.1], lados: 10, color: '#15171d' });
  }
  for (const x of [0.2, 0.4]) {
    p.cilindro({ radio: 0.05, alto: 0.04, en: [x, Y + H, -0.06], lados: 12, color: '#ece4d0' });
    p.cilindro({ radio: 0.075, alto: 0.2, en: [x, Y + H + 0.04, -0.06], lados: 14, color: '#d07c3a' });
    for (let k = 0; k < 5; k++) p.cilindro({ radio: 0.078, alto: 0.012, en: [x, Y + H + 0.07 + k * 0.035, -0.06], lados: 14, color: '#8f4a1f', funde: true });
    p.cilindro({ radio: 0.058, alto: 0.025, en: [x, Y + H + 0.24, -0.06], lados: 12, color: '#ece4d0' });
  }
  p.tubo({ puntos: [[0.4, Y + H + 0.26, -0.06], [0.42, Y + H + 0.5, -0.14], [0.2, Y + H + 0.62, -0.2]], radio: 0.008, color: '#14151b' });
  // manipulador de morse
  const zK = 0.5;
  p.caja({ tam: [0.2, 0.03, 0.26], en: [0.28, 0, zK], color: '#1d2028' });
  p.caja({ tam: [0.05, 0.05, 0.05], en: [0.28, 0.03, zK - 0.08], color: '#8a6a2a' });
  p.cilindro({ radio: 0.015, alto: 0.03, en: [0.28, 0.03, zK + 0.06], lados: 8, color: '#c9a24a' });
  const pal = p.parte('palanca', { en: [0.28, 0.075, zK - 0.08] });
  pal.caja({ tam: [0.02, 0.014, 0.22], en: [0, -0.007, 0], color: '#d9b45a' });
  pal.esfera({ radio: 0.03, en: [0, 0.025, 0.19], lados: 10, color: '#11131a' });
  p.tubo({ puntos: [[0.2, 0.03, zK - 0.1], [0.12, 0.01, zK - 0.25], [0.2, Y + 0.03, 0.2]], radio: 0.009, color: '#14151b' });
  p.anima((t, g) => {
    const pa = g.userData.partes;
    if (pa.aguja) pa.aguja.rotation.z = -0.9 + 0.15 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 5.3);
    if (pa.palanca && o.transmite) pa.palanca.rotation.x = (Math.sin(t * 21) + Math.sin(t * 8.3) > 0.5) ? 0.14 : 0;
  });
  return p.fin();
});
