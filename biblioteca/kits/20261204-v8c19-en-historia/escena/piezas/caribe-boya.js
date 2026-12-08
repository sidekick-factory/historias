// Boya de rayas flotando (0,6 m), con su ancla de sombra: esfera blanca y roja y un palito con bandera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('caribe_boya', { mundo: 'comun', desc: 'Boya de rayas (0,7 m) para el mar; `en` y = nivel del agua.', op: { color: '#e8392f' } }, (o) => {
  const p = new Pieza('caribe_boya');
  p.esfera({ radio: 0.32, en: [0, 0.12, 0], lados: 12, color: '#fff4d6' });
  p.cilindro({ radio: 0.325, radio2: 0.325, alto: 0.16, lados: 12, en: [0, 0.1, 0], color: o.color, tinta: false });
  p.cilindro({ radio: 0.03, alto: 0.8, lados: 6, en: [0, 0.4, 0], color: '#4a3a2a' });
  p.caja({ tam: [0.32, 0.2, 0.02], en: [0.17, 1.0, 0], color: '#ffd23f' });
  return p.fin();
});
