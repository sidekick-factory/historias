// Pieza: charco de sol que entra por la puerta del balcón (pegado al suelo, trapecio que se ensancha hacia el interior).
// Origen en la puerta (x = 0) y el charco corre hacia −X `largo` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('departamento_charco', {
  mundo: 'comun',
  desc: 'Charco de luz dorada sobre el suelo (sol de la tarde por una puerta): dos trapecios suaves hacia −X, 2 cm sobre el suelo.',
  op: { largo: 4.2, ancho: 1.5, color: '#ffc85a', alfa: 0.3 },
}, (o) => {
  const p = new Pieza('departamento_charco', { tinta: 'suelo' });
  const L = o.largo, A = o.ancho;
  p.plano({ suelo: true, tam: [L, A * 1.1], en: [-L / 2, 0.02, 0], color: o.color, alfa: o.alfa, tinta: false, sombra: false });
  p.plano({ suelo: true, tam: [L * 0.6, A * 0.8], en: [-L * 0.3, 0.025, 0], color: '#fff0b0', alfa: o.alfa * 0.8, tinta: false, sombra: false });
  return p.fin();
});
