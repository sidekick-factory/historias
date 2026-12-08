// Plató cafeteria: cafetera de espresso de barra (0,75 m de ancho) con dos grupos, manómetro, vaporizador y tazas
// calentándose arriba. Se pone SOBRE un mueble (y = encimera). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cafeteria_cafetera', {
  mundo: 'comun',
  desc: 'Cafetera de espresso de barra de 0,75 m: cuerpo cromado con frente de color, dos grupos con portafiltros, manómetro, vaporizador y tazas arriba. Para poner sobre un mueble. Mira a +Z.',
  op: { color: '#e23b3b', cromo: '#d7dde6' },
}, (o) => {
  const p = new Pieza('cafeteria_cafetera');
  const W = 0.75, D = 0.48;
  p.caja({ tam: [W, 0.05, D], en: [0, 0, 0], color: '#3a3d4a' });
  p.caja({ tam: [W, 0.42, D - 0.06], en: [0, 0.05, -0.03], color: o.cromo });
  p.caja({ tam: [W - 0.06, 0.2, 0.02], en: [0, 0.24, D / 2 - 0.05], color: o.color });
  p.caja({ tam: [W + 0.02, 0.04, D - 0.04], en: [0, 0.47, -0.03], color: o.cromo, funde: true });
  // manómetro
  p.cilindro({ radio: 0.055, alto: 0.02, lados: 18, en: [0, 0.34, D / 2 - 0.03], gira: [90, 0, 0], color: '#ffffff' });
  p.caja({ tam: [0.006, 0.04, 0.004], en: [0.01, 0.335, D / 2 - 0.015], gira: [0, 0, -40], color: '#e23b3b', tinta: false });
  // dos grupos con su portafiltros
  for (const sx of [-1, 1]) {
    const x = sx * 0.18;
    p.cilindro({ radio: 0.05, alto: 0.07, lados: 12, en: [x, 0.17, D / 2 - 0.02], color: o.cromo });
    p.cilindro({ radio: 0.055, alto: 0.03, lados: 12, en: [x, 0.14, D / 2 - 0.02], color: '#9aa4b2', funde: true });
    p.caja({ tam: [0.03, 0.03, 0.18], en: [x, 0.14, D / 2 + 0.1], color: '#22242e' });
    // tacita debajo
    p.cilindro({ radio: 0.032, radio2: 0.04, alto: 0.05, lados: 12, en: [x, 0.05, D / 2 - 0.02], color: '#ffffff' });
  }
  // vaporizador
  p.tubo({ puntos: [[W / 2 - 0.05, 0.38, D / 2 - 0.08], [W / 2 + 0.02, 0.36, D / 2 - 0.02], [W / 2 + 0.03, 0.12, D / 2 + 0.02]], radio: 0.012, color: o.cromo });
  // tazas calentándose arriba
  const colores = ['#ffffff', '#ffd23f', '#ff7fbf', '#ffffff', '#5fc4ff'];
  colores.forEach((c, i) => p.cilindro({ radio: 0.045, radio2: 0.04, alto: 0.08, lados: 12, en: [-0.26 + i * 0.13, 0.49, -0.04], gira: [180, 0, 0], escala: 1, color: c }));
  return p.fin();
});
