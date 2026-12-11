// plaza_bici — bicicleta holandesa (1,8 m de largo, mira a +X, de perfil desde +Z), con cesta. Para apoyar contra muros o pretiles.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('plaza_bici', { mundo: 'comun', desc: 'Bicicleta holandesa de perfil con cesta y sillín (1,8 m de largo, mira a +X).', op: { color: '#c9202e', cesta: '#9a6535' } }, (o) => {
  const p = new Pieza('plaza_bici');
  const R = 0.36, circ = (cx, cy) => Array.from({ length: 16 }, (_, i) => [cx + Math.cos((i / 16) * 6.283) * R, cy + R + 0.02 + Math.sin((i / 16) * 6.283) * R, 0]);
  const ruedas = [-0.62, 0.62];
  for (const x of ruedas) { p.tubo({ puntos: circ(x, 0), radio: 0.03, lados: 6, cerrado: true, color: '#2a2a35' }); p.cilindro({ radio: 0.05, alto: 0.06, lados: 8, centro: true, en: [x, R + 0.02, 0], gira: [90, 0, 0], color: '#9aa0ac' }); }
  const y0 = R + 0.02;
  const t = (a, b, r = 0.025, c = o.color) => p.tubo({ puntos: [a, b], radio: r, lados: 6, color: c, curva: false });
  t([-0.62, y0, 0], [-0.1, y0, 0]); t([-0.1, y0, 0], [0.12, y0 + 0.56, 0]); t([-0.62, y0, 0], [-0.1, y0 + 0.55, 0]); t([-0.1, y0, 0], [-0.1, y0 + 0.55, 0]); t([-0.1, y0 + 0.55, 0], [0.12, y0 + 0.56, 0]); t([0.12, y0 + 0.56, 0], [0.62, y0, 0]);
  t([0.12, y0 + 0.56, 0], [0.14, y0 + 0.74, 0], 0.025, '#2a2a35'); t([0.0, y0 + 0.78, 0], [0.26, y0 + 0.78, 0], 0.025, '#2a2a35');
  p.caja({ tam: [0.26, 0.06, 0.12], en: [-0.12, y0 + 0.57, -0.06], color: '#2a2a35' });
  p.caja({ tam: [0.3, 0.2, 0.34], en: [0.66, y0 + 0.78, -0.17], color: o.cesta });
  return p.fin();
});
