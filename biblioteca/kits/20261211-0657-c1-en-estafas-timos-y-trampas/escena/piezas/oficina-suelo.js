// Prolongación del suelo de la oficina hacia la cámara (la sala no tiene pared de frente y los planos abiertos
// miran desde más allá de su borde). Plano de baldosa pegado al suelo, de z = 0 a z = largo hacia +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('oficina_suelo', {
  mundo: 'comun',
  desc: 'Suelo de baldosa que continúa la sala hacia +Z (de z = 0 a z = largo).',
  op: { ancho: 10, largo: 10, color: '#aab3c6' },
}, (o) => {
  const p = new Pieza('oficina_suelo', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.largo], suelo: true, en: [0, 0.004, o.largo / 2], textura: tex.baldosa({ color: o.color }) });
  return p.fin();
});
