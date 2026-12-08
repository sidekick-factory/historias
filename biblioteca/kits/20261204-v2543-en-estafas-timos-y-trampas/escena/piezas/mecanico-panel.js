// Panel perforado de pared con las herramientas colgadas y su silueta pintada (llaves, martillos, desarmadores, pinzas).
import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';

const perforado = (color) => texturaPropia('mecanico-panel-' + color, 0.5, 256, (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(20,20,30,0.55)';
  const n = 10;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.beginPath(); g.arc((i + 0.5) * w / n, (j + 0.5) * h / n, w * 0.012, 0, Math.PI * 2); g.fill(); }
});

registrar('mecanico_panel', {
  mundo: 'comun',
  desc: 'Panel perforado de herramientas para la pared (`ancho` × `alto`): llaves de mayor a menor, martillos, desarmadores de colores y pinzas, cada una sobre su silueta. Trasera en z = 0, origen en su centro; mira a +Z.',
  op: { ancho: 2.4, alto: 1.2, color: '#f2e6c8', marco: '#3a3f52', semilla: 1 },
}, (o) => {
  const p = new Pieza('mecanico_panel');
  const W = o.ancho, H = o.alto, z = 0.035, metal = '#c9ced8';
  p.caja({ tam: [W + 0.08, H + 0.08, 0.03], centro: true, en: [0, 0, 0.015], color: o.marco });
  p.caja({ tam: [W, H, 0.02], centro: true, en: [0, 0, 0.03], textura: perforado(o.color), funde: true });
  const sil = '#2b2e3a';
  // fila de arriba: llaves de mayor a menor
  const nLl = Math.max(4, Math.round(W / 0.28));
  for (let i = 0; i < nLl; i++) {
    const x = -W / 2 + 0.18 + i * 0.12, L = 0.42 - i * 0.022, y = H / 2 - 0.08 - L / 2;
    if (x > -W * 0.02) break;
    p.caja({ tam: [0.05, L + 0.03, 0.004], centro: true, en: [x, y, z - 0.008], color: sil, tinta: false });
    p.caja({ tam: [0.032, L, 0.02], centro: true, en: [x, y, z], color: metal });
    p.cilindro({ radio: 0.035, alto: 0.02, centro: true, gira: [90, 0, 0], en: [x, y + L / 2, z], color: metal, lados: 10, funde: true });
    p.cilindro({ radio: 0.03, alto: 0.02, centro: true, gira: [90, 0, 0], en: [x, y - L / 2, z], color: metal, lados: 6, funde: true });
  }
  // martillos
  for (const [x, c] of [[W * 0.1, '#e23b3b'], [W * 0.22, '#ffb21a']]) {
    const y = H / 2 - 0.36;
    p.caja({ tam: [0.05, 0.4, 0.025], centro: true, en: [x, y, z], color: c });
    p.caja({ tam: [0.2, 0.07, 0.04], centro: true, en: [x, y + 0.22, z], color: '#5d6578' });
  }
  // desarmadores de colores
  const cols = ['#e23b3b', '#ffd23f', '#2fa866', '#3d7fd9', '#ff7a1a'];
  for (let i = 0; i < 5; i++) {
    const x = W * 0.32 + i * 0.07, y = H / 2 - 0.3;
    if (x > W / 2 - 0.05) break;
    p.cilindro({ radio: 0.022, alto: 0.12, centro: true, en: [x, y + 0.06, z], color: cols[i], lados: 8 });
    p.cilindro({ radio: 0.007, alto: 0.16, centro: true, en: [x, y - 0.08, z], color: metal, lados: 6 });
  }
  // fila de abajo: pinzas, una sierra y un rollo de cinta
  const yb = -H / 2 + 0.28;
  for (const x of [-W * 0.36, -W * 0.27]) {
    p.caja({ tam: [0.04, 0.3, 0.02], centro: true, en: [x - 0.03, yb, z], gira: [0, 0, 6], color: '#e23b3b' });
    p.caja({ tam: [0.04, 0.3, 0.02], centro: true, en: [x + 0.03, yb, z], gira: [0, 0, -6], color: '#e23b3b' });
    p.caja({ tam: [0.05, 0.12, 0.025], centro: true, en: [x, yb + 0.2, z], color: metal });
  }
  p.extrusion({ forma: [[-0.35, -0.06], [0.2, -0.06], [0.2, 0.06], [-0.35, 0.02]], fondo: 0.012, en: [-W * 0.05, yb, z], color: metal });
  p.caja({ tam: [0.16, 0.13, 0.03], centro: true, en: [-W * 0.05 + 0.27, yb, z], color: '#3d7fd9' });
  p.cilindro({ radio: 0.08, alto: 0.05, centro: true, gira: [90, 0, 0], en: [W * 0.22, yb, z + 0.01], color: '#ffd23f', lados: 14 });
  p.cilindro({ radio: 0.04, alto: 0.052, centro: true, gira: [90, 0, 0], en: [W * 0.22, yb, z + 0.01], color: '#2b2e3a', lados: 10, funde: true });
  p.tubo({ puntos: [[W * 0.33, yb + 0.15, z], [W * 0.42, yb + 0.05, z + 0.03], [W * 0.35, yb - 0.12, z + 0.02], [W * 0.44, yb - 0.2, z]], radio: 0.018, color: '#ff7a1a' });
  return p.fin();
});
