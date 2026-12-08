// calcuta_fulgor: solo una luz puntual (invisible) para dar un charco de luz fría sobre la pila de hielo del barco.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calcuta_fulgor', { mundo: 'comun', desc: 'Luz puntual invisible (charco de luz). `color`, `fuerza`, `alcance`.', op: { color: '#bfeaff', fuerza: 1.6, alcance: 6 } }, (o) => {
  const p = new Pieza('calcuta_fulgor');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
