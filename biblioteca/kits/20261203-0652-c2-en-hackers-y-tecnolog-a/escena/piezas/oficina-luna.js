// Resplandor azul de la ciudad nocturna que entra por la ventana: una luz puntual fría (el charco azul de la noche).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_luna', {
  mundo: 'comun',
  desc: 'Luz puntual azul de noche (sin geometría).',
  op: { color: '#6f8fff', fuerza: 1.3, alcance: 5.5 },
}, (o) => {
  const p = new Pieza('oficina_luna');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
