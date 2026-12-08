// Teléfono antiguo de pared (de manivela, años veinte): caja de roble con dos campanillas de latón, bocina delante,
// repisa y auricular colgado de su horquilla a la izquierda, con su cordón. 0,3 × 0,72 m.
// Espalda en z = 0, origen en el centro de la base de la caja.   ['oficina-telefono', { en: [x, 1.05, zPared + 0.01], id: 'telefono' }]
// Partes: auricular (pivote en la horquilla: rotation.z lo descuelga; position lo saca), campanas (rotation.z = ±0.12
// alternando lo hace sonar), manivela (rotation.x gira).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const LATON = '#f2b83a', NEGRO = '#22202a';

registrar('oficina-telefono', { mundo: 'comun', desc: 'Teléfono de pared de manivela (0,3 × 0,72 m): campanillas, bocina y auricular colgado. Espalda en z = 0. partes.auricular, campanas, manivela.', op: { color: '#a5602e' } }, (o) => {
  const p = new Pieza('oficina-telefono');
  const mad = tex.madera({ color: o.color, metros: 0.4 });
  // tabla trasera y caja
  p.caja({ tam: [0.34, 0.78, 0.025], en: [0, -0.04, 0.0125], textura: mad, tinte: '#d8c0a8' });
  p.caja({ tam: [0.3, 0.6, 0.16], en: [0, 0.04, 0.025 + 0.08], textura: mad, funde: true });
  p.caja({ tam: [0.24, 0.24, 0.01], en: [0, 0.38, 0.19], textura: mad, tinte: '#c9a58a', funde: true });          // tapa de las campanas
  // repisa inclinada de escribir abajo
  p.caja({ tam: [0.32, 0.025, 0.14], en: [0, 0.02, 0.24], gira: [12, 0, 0], textura: mad });
  // bocina: brazo y embudo negro
  p.cilindro({ radio: 0.018, alto: 0.1, lados: 10, en: [0, 0.3, 0.24], gira: [90, 0, 0], centro: true, color: NEGRO });
  p.cilindro({ radio: 0.03, radio2: 0.065, alto: 0.07, lados: 16, en: [0, 0.3, 0.315], gira: [90, 0, 0], centro: true, color: NEGRO, funde: true });
  p.cilindro({ radio: 0.042, alto: 0.01, lados: 16, en: [0, 0.3, 0.348], gira: [90, 0, 0], centro: true, color: '#0d0a12', tinta: false });
  // campanillas de latón arriba (parte: se agitan cuando suena)
  const c = p.parte('campanas', { en: [0, 0.52, 0.2] });
  for (const s of [-1, 1]) c.esfera({ radio: 0.06, media: true, lados: 16, en: [s * 0.07, 0, 0], gira: [90, 0, 0], color: LATON, emite: LATON, fuerza: 0.15 });
  c.esfera({ radio: 0.015, lados: 8, en: [0, 0, 0.01], color: NEGRO });
  // manivela a la derecha
  const m = p.parte('manivela', { en: [0.155, 0.2, 0.1] });
  m.cilindro({ radio: 0.025, alto: 0.03, lados: 10, en: [0, 0, 0], gira: [0, 0, 90], centro: true, color: LATON });
  m.caja({ tam: [0.015, 0.12, 0.015], en: [0.02, 0, 0], color: '#c9ced8' });
  m.cilindro({ radio: 0.014, alto: 0.05, lados: 8, en: [0.045, 0.12, 0], gira: [0, 0, 90], centro: true, color: NEGRO });
  // horquilla a la izquierda
  p.caja({ tam: [0.06, 0.02, 0.025], en: [-0.18, 0.44, 0.11], color: LATON });
  // auricular colgado (pivote en la horquilla)
  const a = p.parte('auricular', { en: [-0.205, 0.44, 0.11] });
  a.cilindro({ radio: 0.02, alto: 0.2, lados: 10, en: [0, -0.24, 0], color: NEGRO });
  a.cilindro({ radio: 0.02, radio2: 0.042, alto: 0.06, lados: 14, en: [0, -0.04, 0], color: NEGRO, funde: true });
  // cordón del auricular a la caja
  p.tubo({ puntos: [[-0.205, 0.2, 0.11], [-0.23, 0.05, 0.12], [-0.19, -0.02, 0.13], [-0.15, 0.08, 0.13]], radio: 0.007, color: '#3a2a22' });
  return p.fin();
});
