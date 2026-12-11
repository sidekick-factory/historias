// taller_rodillo — rodillo de madera de amasar (0,6 m de largo con mangos), tumbado a lo largo de X sobre la mesa.
// Base en y = 0 (apoyado). partes.cuerpo: gira en X (rotation.x) para rodar; el pivote está en el centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taller_rodillo', { mundo: 'comun', desc: 'Rodillo de madera con mangos (0,6 m, tumbado en X). partes.cuerpo gira en x para rodar.', op: { color: '#e0b278', mangos: '#8a4a28' } }, (o) => {
  const p = new Pieza('taller_rodillo');
  const c = p.parte('cuerpo', { en: [0, 0.062, 0] });
  c.cilindro({ radio: 0.062, alto: 0.4, gira: [0, 0, 90], centro: true, color: o.color, lados: 14 });
  for (const s of [-1, 1]) {
    c.cilindro({ radio: 0.026, alto: 0.15, gira: [0, 0, 90], en: [s * 0.27, 0, 0], centro: true, color: o.mangos, lados: 10 });
    c.cilindro({ radio: 0.034, alto: 0.03, gira: [0, 0, 90], en: [s * 0.215, 0, 0], centro: true, color: '#5b3a29', lados: 10 });
    c.esfera({ radio: 0.036, en: [s * 0.35, 0, 0], color: o.mangos, lados: 8 });
  }
  c.cilindro({ radio: 0.064, alto: 0.06, gira: [0, 0, 90], en: [0.05, 0, 0], centro: true, color: '#f5efe2', lados: 14, funde: false });
  return p.fin();
});
