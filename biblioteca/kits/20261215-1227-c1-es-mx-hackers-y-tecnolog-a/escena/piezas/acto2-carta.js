// acto2_carta: la carta del Club del Caos (un sobre blanco con un sello rojo) para lanzarla a la papelera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('acto2_carta', { mundo: 'actual', desc: 'Sobre de carta (0,26 x 0,17 m), plano, con sello rojo.', op: { color: '#f4efe0' } }, (o) => {
  const p = new Pieza('acto2_carta');
  p.caja({ tam: [0.26, 0.02, 0.17], en: [0, 0, 0], centro: true, color: o.color });
  p.caja({ tam: [0.07, 0.024, 0.06], en: [0.07, 0, -0.03], centro: true, color: '#c8321f', funde: true });
  p.caja({ tam: [0.12, 0.024, 0.008], en: [-0.04, 0, 0.03], centro: true, color: '#7a7466', funde: true });
  p.caja({ tam: [0.10, 0.024, 0.008], en: [-0.05, 0, 0.05], centro: true, color: '#7a7466', funde: true });
  return p.fin();
});
