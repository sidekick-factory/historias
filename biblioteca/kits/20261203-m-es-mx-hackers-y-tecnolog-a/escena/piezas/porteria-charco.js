// Charco de luz translúcido pegado al suelo (la luz que se derrama de una puerta abierta). Origen: centro; el charco va hacia +Z desde `en`.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('porteria_charco', {
  mundo: 'comun',
  desc: 'Rectángulo de luz translúcido sobre el suelo.',
  op: { ancho: 2, fondo: 2, color: '#fff0a8', opacidad: 0.3 },
}, (o) => {
  const p = new Pieza('porteria_charco', { tinta: 'suelo' });
  p.cristal({ tam: [o.ancho, o.fondo], suelo: true, en: [0, 0, 0], color: o.color, opacidad: o.opacidad, sombra: false, tinta: false });
  return p.fin();
});
