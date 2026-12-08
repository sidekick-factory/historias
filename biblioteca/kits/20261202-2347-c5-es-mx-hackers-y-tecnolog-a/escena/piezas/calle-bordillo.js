// Plató calle: bordillo de acera, a lo largo de X (centrado en `en`), 15 cm de alto.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('calle_bordillo', { mundo: 'actual', desc: 'Bordillo de hormigón a lo largo de X (`largo` m, 0,25 de ancho, 0,15 de alto).', op: { largo: 40, color: '#e4ded3' } }, (o) => {
  const p = new Pieza('calle_bordillo', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, 0.15, 0.25], textura: tex.hormigon({ color: o.color }) });
  return p.fin();
});
