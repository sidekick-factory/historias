// Piezas propias del plató «tribunal»: la tribuna del juez (frente de madera con molduras) y el sello de la pared.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tribunal_tribuna', {
  mundo: 'actual',
  desc: 'Tribuna del juez (3,4 × 0,8 m, tablero a 0,78 m): frente de paneles de madera con molduras doradas y tablero grueso. El público delante (+Z); `en` = centro de la base.',
  op: { largo: 3.4, fondo: 0.8, alto: 0.78, color: '#b5581f', tablero: '#7a3513', oro: '#f2c230' },
}, (o) => {
  const p = new Pieza('tribunal_tribuna');
  const L = o.largo, D = o.fondo, H = o.alto, fz = D / 2;
  p.caja({ tam: [L, H - 0.08, D - 0.06], color: o.color });
  p.caja({ tam: [L + 0.16, 0.09, D + 0.16], en: [0, H - 0.09, 0], color: o.tablero });
  p.caja({ tam: [L + 0.06, 0.07, 0.04], en: [0, 0.0, fz - 0.01], color: o.tablero });
  const n = Math.max(3, Math.round(L / 0.85)), w = (L - 0.24) / n - 0.1;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + 0.17 + w / 2 + i * (w + 0.1);
    p.caja({ tam: [w, H - 0.32, 0.03], en: [x, 0.12, fz - 0.015], color: '#d06a28' });
    p.caja({ tam: [w - 0.14, H - 0.46, 0.02], en: [x, 0.19, fz + 0.0], color: '#9a4518' });
  }
  p.caja({ tam: [L + 0.04, 0.035, 0.03], en: [0, H - 0.2, fz + 0.01], color: o.oro, funde: true });
  return p.fin();
});

registrar('tribunal_sello', {
  mundo: 'actual',
  desc: 'Sello de justicia para pared (disco dorado de 1,4 m con aro azul y estrella); trasera en z = 0, origen en su centro. Mira a +Z.',
  op: { radio: 0.7, oro: '#f2c230', azul: '#1f3f9a' },
}, (o) => {
  const p = new Pieza('tribunal_sello', { tinta: 'edificio' });
  const r = o.radio;
  p.cilindro({ radio: r, alto: 0.05, gira: [90, 0, 0], centro: true, color: o.oro, lados: 28, en: [0, 0, 0.025] });
  p.cilindro({ radio: r * 0.82, alto: 0.03, gira: [90, 0, 0], centro: true, color: o.azul, lados: 28, en: [0, 0, 0.06] });
  p.cilindro({ radio: r * 0.58, alto: 0.03, gira: [90, 0, 0], centro: true, color: '#fff3d0', lados: 28, en: [0, 0, 0.09] });
  // estrella de cinco puntas (extrusión)
  const pts = [];
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * 0.22 : r * 0.5; pts.push([Math.cos(a) * k, Math.sin(a) * k]); }
  p.extrusion({ forma: pts, fondo: 0.03, color: '#c0392b', en: [0, 0, 0.1] });
  return p.fin();
});
