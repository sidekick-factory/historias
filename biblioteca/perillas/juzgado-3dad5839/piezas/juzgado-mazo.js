// Pieza del plató juzgado: mazo de juez sobre su base (bloque de madera). Mira a +Z (el mango va hacia +X, la cabeza hacia −X
// sobre la base). partes.mazo: pivote en el extremo del mango; rotation.z = −0,6 lo deja levantado (reposo), 0 es el golpe
// sobre la base. Con `escala` 1,5 se ve bien en un primer plano.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado_mazo', {
  mundo: 'comun',
  desc: 'Mazo de juez (cabeza de cilindro, mango) sobre su base de madera. partes.mazo gira en Z: −0,6 levantado, 0 golpe.',
  op: { madera: '#8a4f26', base: '#4a2814', levantado: -0.6 },
}, (o) => {
  const p = new Pieza('juzgado_mazo');
  const L = 0.3, R = 0.05, Y = 0.085;
  p.cilindro({ radio: 0.1, alto: 0.04, lados: 14, en: [-L, 0, 0], color: o.base });
  p.cilindro({ radio: 0.12, alto: 0.015, lados: 14, en: [-L, 0, 0], color: '#c9962f', funde: true });
  const m = p.parte('mazo', { en: [0, Y, 0] });
  m.cilindro({ radio: 0.018, alto: L, lados: 8, gira: [0, 0, 90], en: [-L / 2, 0, 0], centro: true, color: o.madera });
  m.cilindro({ radio: 0.03, alto: 0.07, lados: 8, gira: [0, 0, 90], en: [-0.035, 0, 0], centro: true, color: o.base });
  m.cilindro({ radio: R, alto: 0.2, lados: 14, gira: [90, 0, 0], en: [-L, 0, 0], centro: true, color: o.madera });
  m.cilindro({ radio: R + 0.008, alto: 0.025, lados: 14, gira: [90, 0, 0], en: [-L, 0, 0.1], centro: true, color: '#c9962f' });
  m.cilindro({ radio: R + 0.008, alto: 0.025, lados: 14, gira: [90, 0, 0], en: [-L, 0, -0.1], centro: true, color: '#c9962f' });
  const g = p.fin();
  g.userData.partes.mazo.rotation.z = o.levantado;
  return g;
});
