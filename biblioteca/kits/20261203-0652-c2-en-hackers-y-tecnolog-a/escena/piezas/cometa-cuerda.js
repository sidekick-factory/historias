// Cuerda de cometa: un cable de 1 m a lo largo de +X (como `cable_rizado`) para `tiende(cuerda, a, b)` de ayudas.js,
// que lo estira de a a b. Delgada (3,5 cm) y crema para que se lea contra el cielo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_cuerda', { mundo: 'comun', desc: 'Cuerda recta de 1 m a lo largo de +X para estirar con tiende(); `grosor` 0,035 m.', op: { grosor: 0.035, color: '#fff3cf' } }, (o) => {
  const p = new Pieza('cometa_cuerda');
  p.caja({ tam: [1, o.grosor, o.grosor], centro: true, en: [0.5, 0, 0], color: o.color, sombra: false });
  return p.fin();
});
