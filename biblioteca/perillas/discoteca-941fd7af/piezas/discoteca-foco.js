// Foco de relleno invisible: solo una luz puntual de color (para que los personajes no se pierdan contra el neón).
import { Pieza, registrar } from '../motor/src/motor.js';
registrar('discoteca_foco', { mundo: 'actual', desc: 'Luz puntual invisible de color.', op: { color: '#7fb0ff', fuerza: 1.5, alcance: 9 } }, (o) => {
  const p = new Pieza('discoteca_foco');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
