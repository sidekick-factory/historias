// Escupidera de latón de los años veinte (0,3 m), al pie del mostrador.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('banco_escupidera', {
  mundo: 'dinero',
  desc: 'Escupidera de latón (0,3 m): panza ancha, cuello estrecho y boca acampanada.',
  op: { color: '#e0a83a' },
}, (o) => {
  const p = new Pieza('banco_escupidera');
  p.torno({ perfil: [[0.001, 0.0], [0.12, 0.0], [0.16, 0.06], [0.155, 0.14], [0.08, 0.2], [0.07, 0.23], [0.14, 0.29], [0.13, 0.3]], lados: 18, color: o.color });
  p.cilindro({ radio: 0.11, alto: 0.01, lados: 16, en: [0, 0.27, 0], color: '#3a2418', tinta: false, funde: true });
  return p.fin();
});
