// Tira de LED que brilla (a lo largo de X, 3 cm de alto, pegada a la pared por su espalda en z = 0). `gira: [0,90,0]` para una pared lateral.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('habitacion_led', { mundo: 'comun', desc: 'Tira de LED emisiva de pared a lo largo de X.', op: { largo: 6, color: '#ff3dd0', fuerza: 2.2 } }, (o) => {
  const p = new Pieza('habitacion_led');
  p.caja({ tam: [o.largo, 0.03, 0.02], en: [0, 0, 0.01], centro: true, color: o.color, emite: o.color, fuerza: o.fuerza, tinta: false, sombra: false });
  return p.fin();
});
