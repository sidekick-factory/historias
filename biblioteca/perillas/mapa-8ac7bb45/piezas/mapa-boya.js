// Plató mapa: boya roja y blanca que sostiene el cable sobre el mar. Su anilla (por donde pasa el cable) queda en y = 0,5.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mapa_boya', { mundo: 'comun', desc: 'Boya roja con franja blanca (0,8 m) medio hundida; anilla arriba en y = 0,5 por donde pasa el cable.',
  op: { color: '#e8392f', franja: '#fff6dc' } }, (o) => {
  const p = new Pieza('mapa_boya');
  p.esfera({ radio: 0.4, en: [0, 0.06, 0], achata: 0.8, color: o.color });
  p.cilindro({ radio: 0.405, alto: 0.12, lados: 16, en: [0, 0.02, 0], color: o.franja, funde: true });
  p.cilindro({ radio: 0.04, alto: 0.2, lados: 6, en: [0, 0.3, 0], color: '#3a3d4a' });
  p.torno({ perfil: [[0.07, 0], [0.1, 0.04], [0.07, 0.08]], en: [0, 0.46, 0], gira: [90, 0, 0], color: '#3a3d4a', funde: true });
  return p.fin();
});
