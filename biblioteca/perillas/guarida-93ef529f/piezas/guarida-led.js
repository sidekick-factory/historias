// Tira de LED que emite, a lo largo de X (el centro en `en`).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_led', { mundo: 'comun', desc: 'Tira de LED emisiva de `largo` m a lo largo de X.', op: { largo: 4, color: '#ff4fd8', fuerza: 2.2, luz: false } }, (o) => {
  const p = new Pieza('guarida_led');
  p.caja({ tam: [o.largo, 0.035, 0.03], en: [0, -0.0175, 0], color: '#1a1030', sombra: false });
  p.caja({ tam: [o.largo - 0.04, 0.02, 0.01], en: [0, -0.01, 0.018], color: o.color, emite: o.color, fuerza: o.fuerza, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, -0.2, 0.4], color: o.color, fuerza: 1, alcance: 3 });
  return p.fin();
});
