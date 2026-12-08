// Tira de LED (emite) a lo largo de X, trasera en z = 0: para el borde de una pared.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_led', { mundo: 'actual', desc: 'Tira de LED de pared que emite (a lo largo de X).', op: { largo: 6, color: '#2fe0ff', fuerza: 2.4 } }, (o) => {
  const p = new Pieza('cuarto_led');
  p.caja({ tam: [o.largo, 0.035, 0.02], en: [0, 0, 0], centro: true, color: '#1a1a26' });
  p.caja({ tam: [o.largo - 0.04, 0.018, 0.012], en: [0, 0, 0.012], centro: true, emite: o.color, fuerza: o.fuerza, funde: true, sombra: false });
  return p.fin();
});
