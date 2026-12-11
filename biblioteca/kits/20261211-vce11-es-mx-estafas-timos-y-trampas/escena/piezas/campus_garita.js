// Garita de seguridad de acceso (2,4 × 2,4 m, 2,7 de alto) con ventanal, rótulo y barrera con brazo a rayas (a +X).
// partes.brazo gira en Z (0 = bajado; 1,2 rad = levantado).
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campus_garita', {
  mundo: 'comun',
  desc: 'Garita de seguridad con ventanal y barrera de rayas hacia +X; partes.brazo.',
  op: { color: '#f2efe6', color2: '#1fbfa5', texto: 'VISITANTES' },
}, (o) => {
  const p = new Pieza('campus_garita', { tinta: 'edificio' });
  p.caja({ tam: [2.4, 2.4, 2.1], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [2.7, 0.18, 2.4], en: [0, 2.4, 0], color: o.color2 });
  p.caja({ tam: [2.0, 0.9, 0.04], en: [0, 1.15, 1.07], color: '#18213a', funde: true, tinta: false });
  p.cristal({ tam: [2.0, 0.9], en: [0, 1.6, 1.08], color: '#a9e4ff', opacidad: 0.5 });
  p.cartel({ texto: o.texto, tam: [1.6, 0.32], en: [0, 2.15, 1.07], fondo: o.color2, colorTexto: '#ffffff', borde: o.color2 });
  p.caja({ tam: [2.4, 0.9, 0.06], en: [0, 0.2, 1.06], color: tono(o.color, 0.82), funde: true });
  // barrera
  const x0 = 1.8;
  p.cilindro({ radio: 0.22, radio2: 0.2, alto: 1.0, lados: 10, en: [x0, 0, 0.6], color: '#6f7786' });
  const b = p.parte('brazo', { en: [x0, 0.9, 0.6] });
  b.caja({ tam: [4.2, 0.1, 0.1], en: [2.1, 0, 0], centro: true, textura: tex.tela({ color: '#e23b3b', color2: '#ffffff', rayas: 7, metros: 0.6 }) });
  return p.fin();
});
