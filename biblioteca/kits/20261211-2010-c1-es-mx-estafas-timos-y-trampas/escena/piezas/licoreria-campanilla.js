// Campanilla de latón sobre una ménsula, para encima de una puerta (espalda en x = 0, el brazo sale hacia +X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('licoreria_campanilla', {
  mundo: 'actual',
  desc: 'Campanilla de puerta de tienda: ménsula que sale de la pared hacia +X (espalda en x = 0) y campana de latón colgada a 0,2 m. partes.campana (pivote en la ménsula: rotation.z para que se mueva).',
  op: { color: '#f2c230' },
}, (o) => {
  const p = new Pieza('licoreria_campanilla');
  p.caja({ tam: [0.04, 0.14, 0.06], en: [0, -0.07, 0], color: '#3a2418' });
  p.caja({ tam: [0.26, 0.03, 0.04], en: [0, 0, 0], color: '#3a2418' });
  const c = p.parte('campana', { en: [0.22, 0, 0] });
  c.cilindro({ radio: 0.006, alto: 0.05, lados: 6, en: [0, -0.05, 0], color: '#3a2418' });
  c.torno({ perfil: [[0.001, 0], [0.075, 0], [0.068, 0.03], [0.052, 0.09], [0.022, 0.13], [0.001, 0.14]], lados: 14, en: [0, -0.19, 0], color: o.color });
  c.esfera({ radio: 0.018, en: [0, -0.2, 0], color: '#8a5a1c' });
  c.caja({ tam: [0.025, 0.1, 0.004], en: [0, -0.31, 0], color: '#d62f2f' });
  return p.fin();
});
