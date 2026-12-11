// Sombrero marrón de fieltro (el del agente) para tapar Sicilia sobre el mapa. Ala 0,5 m, copa 0,18 m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salaguerra_sombrero', {
  mundo: 'comun', desc: 'Sombrero de fieltro marrón con cinta (ala 0,5 m, alto 0,22 m) para ponerlo sobre algo.', op: { color: '#8a5a33', cinta: '#c0392b' },
}, (o) => {
  const p = new Pieza('salaguerra_sombrero');
  p.cilindro({ radio: 0.25, radio2: 0.24, alto: 0.025, lados: 20, color: o.color });
  p.cilindro({ radio: 0.14, radio2: 0.115, alto: 0.2, lados: 16, en: [0, 0.02, 0], color: o.color });
  p.cilindro({ radio: 0.143, radio2: 0.138, alto: 0.045, lados: 16, en: [0, 0.03, 0], color: o.cinta, funde: false });
  p.cilindro({ radio: 0.1, radio2: 0.07, alto: 0.02, lados: 12, en: [0, 0.2, 0], color: '#6d4526' });
  return p.fin();
});
