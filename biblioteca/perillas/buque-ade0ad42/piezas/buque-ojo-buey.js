// Ojo de buey de latón para un hueco cuadrado de la pared (lado = 2 × radio × 0,68). Trasera en z = 0, origen en su centro; el interior es +Z.
// El hueco de la pared ha de medir `ladoHueco(radio)` = radio × 1,36 para que el aro lo tape entero.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('buque_ojo_buey', { mundo: 'comun', desc: 'Ojo de buey redondo de latón con tornillos, bisagra y cristal (radio 0,45). Pon un hueco cuadrado de radio×1,36 en la pared. Origen en el centro, trasera en z=0.', op: { radio: 0.45, color: '#c9a24a' } }, (o) => {
  const p = new Pieza('buque_ojo_buey');
  const R = o.radio, ri = R * 0.68, n = 28;
  const circ = (r) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r]);
  p.extrusion({ forma: circ(R), agujeros: [circ(ri)], fondo: 0.1, en: [0, 0, 0.05], color: o.color, bisel: 0.012 });
  p.extrusion({ forma: circ(ri + 0.05), agujeros: [circ(ri)], fondo: 0.04, en: [0, 0, 0.13], color: '#7a5d22', bisel: 0.008 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.2832 + 0.2, r = (R + ri + 0.05) / 2 + 0.02;
    p.cilindro({ radio: 0.026, alto: 0.04, en: [Math.cos(a) * r, Math.sin(a) * r, 0.12], gira: [90, 0, 0], centro: true, lados: 6, color: '#8f6f2a' });
  }
  // bisagra y tuerca de mariposa
  p.caja({ tam: [0.1, 0.07, 0.07], centro: true, en: [0, R + 0.02, 0.1], color: '#8f6f2a' });
  p.caja({ tam: [0.07, 0.1, 0.07], centro: true, en: [R + 0.01, 0, 0.12], color: '#8f6f2a' });
  p.cristal({ tam: [ri * 2, ri * 2], en: [0, 0, 0.06], color: '#8fb2ff', opacidad: 0.16 });
  return p.fin();
});
