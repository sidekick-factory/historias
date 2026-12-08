// Luna grande de atrezo: disco que emite, con halo en dos coronas y unos cráteres de tinta suave. Mira a +Z. Ponla lejos (z ≈ −75).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nieve_luna', {
  mundo: 'naturaleza',
  desc: 'Luna llena de atrezo (radio 5 m por defecto) con halo; para el fondo de las noches. Mira a +Z.',
  op: { radio: 5, color: '#f4f2ff', halo: '#8f9cff' },
}, (o) => {
  const p = new Pieza('nieve_luna', { tinta: 'objeto' });
  const R = o.radio;
  p.cilindro({ radio: R * 2.05, alto: 0.1, lados: 40, gira: [90, 0, 0], centro: true, en: [0, 0, -0.4], color: o.halo, emite: o.halo, fuerza: 0.5, tinta: false, sombra: false });
  p.cilindro({ radio: R * 1.5, alto: 0.1, lados: 40, gira: [90, 0, 0], centro: true, en: [0, 0, -0.2], color: o.halo, emite: '#b9c3ff', fuerza: 0.8, tinta: false, sombra: false });
  p.cilindro({ radio: R, alto: 0.1, lados: 40, gira: [90, 0, 0], centro: true, en: [0, 0, 0], color: o.color, emite: o.color, fuerza: 1.5, sombra: false });
  for (const [x, y, s] of [[-0.35, 0.3, 0.2], [0.3, 0.4, 0.13], [0.1, -0.35, 0.22], [-0.45, -0.25, 0.1], [0.5, -0.1, 0.09]])
    p.cilindro({ radio: R * s, alto: 0.1, lados: 20, gira: [90, 0, 0], centro: true, en: [R * x, R * y, 0.07], color: '#d7d8f2', emite: '#d7d8f2', fuerza: 1.25, tinta: false, sombra: false });
  return p.fin();
});
