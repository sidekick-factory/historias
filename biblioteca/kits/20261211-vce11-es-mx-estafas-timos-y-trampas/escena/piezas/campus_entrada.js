// Entrada principal de una torre: puertas de cristal, marquesina de color y dos pilares. Espalda en z = 0, mira a +Z.
// Sobresale 1,8 m; el acento (`color`) pinta la marquesina.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campus_entrada', {
  mundo: 'comun',
  desc: 'Entrada de oficinas de 2,4 m de hueco con puertas de cristal y marquesina de color (1,8 m de vuelo).',
  op: { ancho: 2.4, color: '#e23b8a' },
}, (o) => {
  const p = new Pieza('campus_entrada', { tinta: 'edificio' });
  const W = o.ancho;
  p.caja({ tam: [W + 2.0, 0.12, 2.0], en: [0, 0, 0.9], color: '#d6d1e2' });                 // losa
  p.caja({ tam: [W + 0.3, 2.9, 0.14], en: [0, 0.12, 0.02], color: '#252d4a' });               // marco oscuro
  for (const s of [-1, 1]) {                                                                   // dos puertas de cristal
    p.cristal({ tam: [W / 2 - 0.06, 2.55], en: [s * (W / 4), 0.12 + 1.275, 0.12], color: '#a9e4ff', opacidad: 0.55 });
    p.caja({ tam: [0.05, 2.55, 0.05], en: [s * (W / 2 - 0.02), 0.12, 0.1], color: '#c9d3e6', funde: true });
    p.caja({ tam: [0.04, 0.6, 0.04], en: [s * 0.14, 1.0, 0.16], color: '#d8dce6', funde: true });
  }
  p.caja({ tam: [W, 0.05, 0.05], en: [0, 1.3, 0.11], color: '#c9d3e6', funde: true });
  // interior iluminado
  p.caja({ tam: [W - 0.2, 2.4, 0.03], en: [0, 0.14, 0.06], color: '#ffe9c0', emite: '#ffe9c0', fuerza: 0.6, tinta: false, sombra: false });
  // marquesina y pilares
  p.caja({ tam: [W + 1.6, 0.22, 1.85], en: [0, 3.05, 0.95], color: o.color });
  p.caja({ tam: [W + 1.6, 0.08, 1.85], en: [0, 3.27, 0.95], color: tono(o.color, 1.25), funde: true });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.07, alto: 3.05, lados: 10, en: [s * (W / 2 + 0.6), 0.12, 1.75], color: '#e9ebf2' });
  // maceteros a los lados
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.3, radio2: 0.26, alto: 0.5, lados: 10, en: [s * (W / 2 + 1.25), 0, 0.7], color: '#f2efe6' });
    p.esfera({ radio: 0.34, lados: 8, en: [s * (W / 2 + 1.25), 0.78, 0.7], color: '#3fa84a' });
  }
  return p.fin();
});
