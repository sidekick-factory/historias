// prensa-camara: cámara de televisión de estudio de los años 80 sobre trípode (caja con objetivo, visor y luz roja).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('prensa-camara', { mundo: 'comun', desc: 'Cámara de TV de los 80 sobre trípode (1,7 m); el objetivo mira a +Z (gira para apuntar) y la luz roja parpadea.', op: { color: '#4a4f5c', luz: '#ff2a1f' } }, (o) => {
  const p = new Pieza('prensa-camara');
  const M = '#23242c';
  // trípode
  for (const [a, r] of [[0, 0.5], [120, 0.5], [240, 0.5]]) {
    const x = Math.sin(a * Math.PI / 180) * r, z = Math.cos(a * Math.PI / 180) * r;
    p.tubo({ puntos: [[0, 1.05, 0], [x, 0.03, z]], radio: 0.022, color: M });
  }
  p.cilindro({ radio: 0.07, alto: 0.12, lados: 10, en: [0, 1.0, 0], color: M });
  // cuerpo
  p.caja({ tam: [0.36, 0.34, 0.62], en: [0, 1.1, -0.04], color: o.color });
  p.caja({ tam: [0.3, 0.1, 0.5], en: [0, 1.44, -0.08], color: '#363a46' });
  // visor
  p.caja({ tam: [0.22, 0.18, 0.2], en: [0.04, 1.46, -0.3], color: M });
  p.caja({ tam: [0.14, 0.12, 0.02], en: [0.04, 1.49, -0.41], color: '#79e0ff', emite: '#79e0ff', fuerza: 0.5 });
  // objetivo grande con parasol
  p.cilindro({ radio: 0.12, alto: 0.34, lados: 14, en: [0, 1.27, 0.27], gira: [90, 0, 0], color: '#2f323c', centro: true });
  p.cilindro({ radio: 0.17, radio2: 0.12, alto: 0.2, lados: 14, en: [0, 1.27, 0.5], gira: [90, 0, 0], color: '#1b1c22', centro: true });
  p.cilindro({ radio: 0.09, alto: 0.02, lados: 14, en: [0, 1.27, 0.6], gira: [90, 0, 0], color: '#6fb6ff', emite: '#6fb6ff', fuerza: 0.3, centro: true });
  // luz roja (tally)
  p.esfera({ radio: 0.035, en: [0.12, 1.4, 0.3], color: o.luz, emite: o.luz, fuerza: 2.2 });
  // asa de apuntar
  p.tubo({ puntos: [[0, 1.05, -0.05], [0, 0.95, -0.5], [0.04, 0.9, -0.8]], radio: 0.015, color: M });
  return p.fin();
});
