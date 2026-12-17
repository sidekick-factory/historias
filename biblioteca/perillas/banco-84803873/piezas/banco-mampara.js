import { Pieza, registrar } from '../motor/src/motor.js';

// Mampara de ventanilla de una caja de ahorros de los 80: paneles de cristal con montantes dorados, repisa de paso y
// un hueco libre en medio (`hueco: [x0, x1]`) para que el empleado y su caja se vean sin cristal por delante.
registrar('banco-mampara', {
  mundo: 'dinero',
  desc: 'Mampara de mostrador (largo m) con un hueco libre en el centro; base en y=0 (se pone sobre la encimera).',
  op: { largo: 5.6, alto: 0.95, hueco: [-1.6, 2.2], oro: '#c9962f' },
}, (o) => {
  const p = new Pieza('banco-mampara');
  const L = o.largo, H = o.alto, [h0, h1] = o.hueco;
  const tramos = [[-L / 2, h0], [h1, L / 2]].filter(([a, b]) => b - a > 0.2);
  for (const [a, b] of tramos) {
    const w = b - a, n = Math.max(1, Math.round(w / 0.9));
    for (let i = 0; i <= n; i++) p.caja({ tam: [0.05, H, 0.05], en: [a + 0.025 + (i * (w - 0.05)) / n, 0, 0], color: o.oro });
    p.caja({ tam: [w, 0.06, 0.07], en: [(a + b) / 2, H, 0], color: o.oro });
    p.caja({ tam: [w, 0.04, 0.07], en: [(a + b) / 2, 0.2, 0], color: o.oro });
    p.cristal({ tam: [w - 0.05, H - 0.26, 1], en: [(a + b) / 2, 0.2 + (H - 0.26) / 2 + 0.03, 0], opacidad: 0.26 });
    p.caja({ tam: [Math.min(0.6, w * 0.6), 0.03, 0.22], en: [(a + b) / 2, 0.02, 0.02], color: o.oro });
  }
  return p.fin();
});
