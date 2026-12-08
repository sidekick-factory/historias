// Carro de herramientas de taller: armario rojo de cajones sobre ruedas, con herramientas encima.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('mecanico_carro', {
  mundo: 'comun',
  desc: 'Carro de herramientas con cajones (0,8 × 1 × 0,5 m) sobre ruedas, con asa lateral y herramientas encima. Los cajones dan a +Z.',
  op: { ancho: 0.8, alto: 1.0, fondo: 0.5, color: '#e23b3b', cajones: 6 },
}, (o) => {
  const p = new Pieza('mecanico_carro');
  const W = o.ancho, H = o.alto, D = o.fondo, y0 = 0.12;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.caja({ tam: [0.04, 0.05, 0.04], en: [sx * (W / 2 - 0.06), 0.07, sz * (D / 2 - 0.06)], color: '#5d6578' });
    p.cilindro({ radio: 0.045, alto: 0.04, centro: true, gira: [90, 0, 0], en: [sx * (W / 2 - 0.06), 0.045, sz * (D / 2 - 0.06)], color: '#1d1f28', lados: 10 });
  }
  p.caja({ tam: [W, H - y0, D], en: [0, y0, 0], color: o.color });
  p.caja({ tam: [W + 0.04, 0.04, D + 0.04], en: [0, H, 0], color: '#2b2e3a' });
  const n = o.cajones, hc = (H - y0 - 0.06) / n;
  for (let i = 0; i < n; i++) {
    const y = y0 + 0.03 + i * hc;
    p.caja({ tam: [W - 0.06, hc - 0.025, 0.01], en: [0, y + 0.012, D / 2 + 0.005], color: util.tono(o.color, 0.82), funde: true });
    p.caja({ tam: [W * 0.6, 0.025, 0.03], en: [0, y + hc - 0.05, D / 2 + 0.02], color: '#c9ced8' });
  }
  // asa
  p.tubo({ puntos: [[W / 2, H - 0.08, -D / 2 + 0.06], [W / 2 + 0.12, H - 0.08, -D / 2 + 0.06], [W / 2 + 0.12, H - 0.08, D / 2 - 0.06], [W / 2, H - 0.08, D / 2 - 0.06]], radio: 0.015, color: '#c9ced8', curva: false });
  // encima: llave, trapo, lata
  p.caja({ tam: [0.36, 0.025, 0.04], en: [-0.12, H + 0.04, 0.08], gira: 20, color: '#c9ced8' });
  p.caja({ tam: [0.26, 0.04, 0.2], en: [0.15, H + 0.04, -0.05], gira: -12, color: '#3d7fd9' });
  p.cilindro({ radio: 0.06, alto: 0.2, en: [0.26, H + 0.04, 0.12], color: '#ffd23f', lados: 12 });
  return p.fin();
});
