// Teléfono de sobremesa de los 90 (con auricular y teclado de botones), rojo, de 0,22 m.
import { Pieza, registrar } from '../motor/src/motor.js';
registrar('oficina_telefono', { mundo: 'actual', desc: 'Teléfono fijo de sobremesa de 1994 (0,24 m) con auricular encima; mira a +Z.', op: { color: '#d92b2b' } }, (o) => {
  const p = new Pieza('oficina_telefono');
  p.caja({ tam: [0.24, 0.05, 0.22], color: o.color });
  p.caja({ tam: [0.22, 0.05, 0.14], en: [0, 0.05, 0.03], gira: [-12, 0, 0], color: o.color, funde: true });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) p.caja({ tam: [0.028, 0.012, 0.022], en: [(c - 1) * 0.04, 0.085 - r * 0.004, 0.0 + r * 0.026 - 0.01], gira: [-12, 0, 0], color: '#f4f0e0', funde: true });
  // auricular
  p.caja({ tam: [0.24, 0.04, 0.06], en: [0, 0.098, -0.05], color: tono2(o.color) });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.034, alto: 0.05, lados: 10, en: [s * 0.1, 0.092, -0.05], color: tono2(o.color), funde: true });
  return p.fin();
});
function tono2(c) { return c === '#d92b2b' ? '#b81f1f' : c; }
