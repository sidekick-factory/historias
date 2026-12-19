// Escupidera de latón (la «cuspidor» de todo café de 1849), 0,22 m de alto, para el suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cafe_escupidera', { mundo: 'comun', desc: 'Escupidera de latón de boca ancha (0,22 m).', op: { color: '#d9a62c' } }, (o) => {
  const p = new Pieza('cafe_escupidera');
  p.torno({ perfil: [[0.001, 0], [0.1, 0], [0.14, 0.06], [0.12, 0.11], [0.06, 0.15], [0.08, 0.2], [0.17, 0.24], [0.15, 0.24], [0.07, 0.205], [0.001, 0.19]], lados: 14, color: o.color });
  return p.fin();
});
