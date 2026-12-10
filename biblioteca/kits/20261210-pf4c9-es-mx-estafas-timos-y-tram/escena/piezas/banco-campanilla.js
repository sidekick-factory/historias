// Campanilla de mostrador (timbre de recepción) de latón sobre peana de madera: 0,12 m. Para la repisa de la ventanilla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_campanilla', {
  mundo: 'dinero',
  desc: 'Campanilla de mostrador de latón sobre peana de madera (0,12 m; `tam` la escala).',
  op: { color: '#f2bf3a', peana: '#5a3320' },
}, (o) => {
  const p = new Pieza('banco_campanilla');
  p.cilindro({ radio: 0.075, alto: 0.025, lados: 16, en: [0, 0, 0], color: o.peana });
  p.esfera({ radio: 0.062, media: true, en: [0, 0.025, 0], lados: 16, color: o.color, emite: o.color, fuerza: 0.15 });
  p.cilindro({ radio: 0.008, alto: 0.03, lados: 6, en: [0, 0.085, 0], color: '#3a3d4a', funde: true });
  p.esfera({ radio: 0.016, en: [0, 0.118, 0], lados: 8, color: '#3a3d4a', funde: true });
  return p.fin();
});
