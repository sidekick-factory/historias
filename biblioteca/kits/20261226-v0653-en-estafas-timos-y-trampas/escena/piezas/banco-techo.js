// Techo del hall de un banco (artesonado crema con vigas), pegado a las paredes del plató `banco` (8,8 × 12 m, a 4,4 m).
// No arroja sombra, así el sol entra por las ventanas y la sala sigue cerrada de arriba.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('banco_techo', {
  mundo: 'dinero',
  desc: 'Techo del hall de banco (8,8 × 12 m a 4,4 m): crema con vigas verdes; no arroja sombra.',
  op: { ancho: 8.8, fondo: 12, alto: 4.4, color: '#f6e6bb', viga: '#2f8a64' },
}, (o) => {
  const p = new Pieza('banco_techo', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.ancho + 0.5, o.fondo + 0.5], en: [0, o.alto, 0], gira: [180, 0, 0], color: o.color, sombra: false });
  for (let z = -10.5; z <= 10.5; z += 1.5) {
    p.caja({ tam: [o.ancho, 0.22, 0.34], en: [0, o.alto - 0.22, z], color: o.viga, sombra: false });
    p.caja({ tam: [o.ancho, 0.03, 0.4], en: [0, o.alto - 0.24, z], color: '#e0a83a', sombra: false });
  }
  return p.fin();
});
