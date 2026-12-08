// Cámara de televisión de estudio sobre trípode (1,7 m); el objetivo mira a +Z. Para el primer término.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('ring_camaratv', { mundo: 'comun', desc: 'Cámara de TV sobre trípode con piloto rojo (1,7 m). Mira a +Z.', op: { color: '#2a2d42' } }, (o) => {
  const p = new Pieza('ring_camaratv');
  for (const [dx, dz] of [[-0.45, -0.3], [0.45, -0.3], [0, 0.5]]) p.tubo({ puntos: [[0, 1.15, 0], [dx, 0, dz]], radio: 0.03, lados: 5, curva: false, color: '#15172a' });
  p.cilindro({ radio: 0.09, alto: 0.2, en: [0, 1.15, 0], lados: 8, color: '#9aa3b8' });
  p.caja({ tam: [0.42, 0.4, 0.8], en: [0, 1.35, 0], color: o.color });
  p.cilindro({ radio: 0.14, alto: 0.4, en: [0, 1.55, 0.58], gira: [90, 0, 0], centro: true, lados: 12, color: '#12131f' });
  p.cilindro({ radio: 0.11, alto: 0.04, en: [0, 1.55, 0.8], gira: [90, 0, 0], centro: true, lados: 12, color: '#8fc2ff', emite: '#8fc2ff', fuerza: 1.2 });
  p.cilindro({ radio: 0.2, alto: 0.3, en: [0, 1.4, -0.55], gira: [90, 0, 0], centro: true, lados: 10, color: '#1c1e30' });
  p.esfera({ radio: 0.035, en: [0.12, 1.78, 0.2], color: '#ff2a2a', emite: '#ff2a2a', fuerza: 2.5 });
  return p.fin();
});
