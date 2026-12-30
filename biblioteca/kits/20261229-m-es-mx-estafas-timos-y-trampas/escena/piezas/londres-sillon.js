// Sillón de despacho dorado con respaldo de arco, tapizado verde botella con botones y brazos con vuelta (0,95 m de ancho, 1,5 m de alto, asiento a 0,5 m). Mira a +Z; se apoya en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

function arco(cx, base, r, n = 14) {
  const pts = [[cx - r, 0], [cx - r, base]];
  for (let i = 1; i < n; i++) { const a = Math.PI - (i / n) * Math.PI; pts.push([cx + Math.cos(a) * r, base + Math.sin(a) * r]); }
  pts.push([cx + r, base], [cx + r, 0]);
  return pts;
}

registrar('londres_sillon', {
  mundo: 'comun',
  desc: 'Sillón dorado de despacho con respaldo de arco tapizado verde, brazos con volutas y patas torneadas; asiento a 0,5 m.',
  op: { oro: '#f0b92c', tela: '#0f7a62', botones: '#ffe28a', ancho: 0.95 },
}, (o) => {
  const p = new Pieza('londres_sillon');
  const W = o.ancho, r = W / 2 - 0.03, base = 0.92;
  // patas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.04, radio2: 0.025, alto: 0.3, lados: 8, en: [sx * (W / 2 - 0.08), 0, sz * 0.3], color: o.oro });
    p.esfera({ radio: 0.055, en: [sx * (W / 2 - 0.08), 0.3, sz * 0.3], color: o.oro, lados: 8 });
  }
  // faldón del asiento + cojín
  p.caja({ tam: [W, 0.16, 0.82], en: [0, 0.3, 0], color: o.oro });
  p.caja({ tam: [W - 0.2, 0.14, 0.66], en: [0, 0.46, 0.04], color: o.tela, funde: false });
  // respaldo en arco: marco dorado y tapizado
  p.extrusion({ forma: arco(0, base, W / 2), fondo: 0.1, en: [0, 0.46, -0.36], color: o.oro });
  p.extrusion({ forma: arco(0, base - 0.02, r - 0.08), fondo: 0.08, en: [0, 0.5, -0.3], color: o.tela, funde: false });
  for (const [x, y] of [[-0.15, 0.95], [0.15, 0.95], [0, 1.15], [-0.15, 1.35], [0.15, 1.35], [0, 0.78]]) p.esfera({ radio: 0.022, en: [x, y, -0.2], color: o.botones, lados: 6, tinta: false });
  p.esfera({ radio: 0.07, en: [0, 0.46 + base + W / 2 + 0.04, -0.31], color: o.oro, lados: 8 });
  // brazos
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.1, 0.3, 0.7], en: [sx * (W / 2 - 0.05), 0.46, 0.04], color: o.oro });
    p.caja({ tam: [0.14, 0.06, 0.7], en: [sx * (W / 2 - 0.05), 0.76, 0.04], color: o.tela, funde: false });
    p.esfera({ radio: 0.065, en: [sx * (W / 2 - 0.05), 0.8, 0.4], color: o.oro, lados: 8 });
  }
  return p.fin();
});
