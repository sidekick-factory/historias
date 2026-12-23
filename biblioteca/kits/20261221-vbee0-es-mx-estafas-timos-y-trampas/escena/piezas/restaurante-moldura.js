// Moldura dorada de pared: tira larga con friso (cornisa, pilastra o friso). A lo largo de X, espalda en z = 0, base en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_moldura', { mundo: 'comun', desc: 'Moldura dorada de pared (cornisa, friso o pilastra): largo × alto × saliente.', op: { largo: 4, alto: 0.25, saliente: 0.14, color: '#e3a92a', color2: '#b97d14' } }, (o) => {
  const p = new Pieza('restaurante_moldura', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, o.alto, o.saliente * 0.6], en: [0, 0, o.saliente * 0.3], color: o.color });
  p.caja({ tam: [o.largo + 0.04, o.alto * 0.3, o.saliente], en: [0, o.alto * 0.7, o.saliente / 2], color: o.color2 });
  p.caja({ tam: [o.largo, o.alto * 0.12, o.saliente * 1.1], en: [0, o.alto * 0.2, o.saliente * 0.55], color: o.color });
  return p.fin();
});
