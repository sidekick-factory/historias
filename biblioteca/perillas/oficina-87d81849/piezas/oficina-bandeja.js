// Bandeja de correspondencia de dos pisos con papeles. Sobre la mesa; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_bandeja', { mundo: 'comun', desc: 'Bandeja de papeles de dos pisos (0,34 × 0,26 m) con hojas y una carpeta. Sobre la mesa.',
  op: { color: '#3a3d4a' } }, (o) => {
  const p = new Pieza('oficina_bandeja');
  for (const y of [0, 0.1]) {
    p.caja({ tam: [0.34, 0.012, 0.26], en: [0, y, 0], color: o.color });
    for (const s of [-1, 1]) p.caja({ tam: [0.012, 0.05, 0.26], en: [s * 0.165, y, 0], color: o.color, funde: true });
    p.caja({ tam: [0.3, 0.03, 0.22], en: [0, y + 0.012, 0], color: '#fbfaf4', gira: [0, y ? 6 : -4, 0] });
  }
  p.caja({ tam: [0.012, 0.11, 0.012], en: [-0.165, 0.0, -0.12], color: o.color });
  p.caja({ tam: [0.012, 0.11, 0.012], en: [0.165, 0.0, -0.12], color: o.color, funde: true });
  p.caja({ tam: [0.31, 0.012, 0.23], en: [0.01, 0.145, 0.01], gira: [0, -8, 0], color: '#f0b9a0' });
  return p.fin();
});
