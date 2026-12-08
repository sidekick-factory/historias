// Plato de ducha bajo, blanco, con su reborde y el desagüe. Base en y = 0; la superficie en y = `alto`.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bano_plato', { mundo: 'comun', desc: 'Plato de ducha (`ancho` × `fondo`, `alto` 0,1 m) con reborde y desagüe. Se pisa en y = alto.',
  op: { ancho: 1.9, fondo: 1.15, alto: 0.1, color: '#f4f7fb' } }, (o) => {
  const p = new Pieza('bano_plato');
  const { ancho: W, fondo: D, alto: H } = o, r = 0.05;
  p.caja({ tam: [W, H - 0.02, D], en: [0, 0, 0], color: o.color });
  // reborde
  p.caja({ tam: [W, 0.025, r], en: [0, H - 0.025, D / 2 - r / 2], color: '#ffffff' });
  p.caja({ tam: [W, 0.025, r], en: [0, H - 0.025, -D / 2 + r / 2], color: '#ffffff', funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [r, 0.025, D - 2 * r], en: [s * (W / 2 - r / 2), H - 0.025, 0], color: '#ffffff', funde: true });
  p.caja({ tam: [W - 2 * r, 0.006, D - 2 * r], en: [0, H - 0.026, 0], color: '#dde8f2', funde: true });
  // desagüe
  p.cilindro({ radio: 0.06, alto: 0.006, lados: 16, en: [0, H - 0.02, 0.05], color: '#9aa7b8' });
  p.cilindro({ radio: 0.035, alto: 0.007, lados: 16, en: [0, H - 0.019, 0.05], color: '#55627a', funde: true });
  return p.fin();
});
