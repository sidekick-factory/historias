// Luz de luna/cielo que entra por la ventana (solo un charco de luz azulada, sin geometría).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_luna', { mundo: 'actual', desc: 'Luz azulada que entra por una ventana (sin geometría).', op: { fuerza: 0.8, alcance: 4, color: '#9db4ff' } }, (o) => {
  const p = new Pieza('oficina_luna');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
