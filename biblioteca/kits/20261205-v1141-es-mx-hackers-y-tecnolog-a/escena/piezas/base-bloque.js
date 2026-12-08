// Bloque de hormigón tipo «New Jersey» (barrera de control), 2 m a lo largo de X.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('base_bloque', {
  mundo: 'actual',
  desc: 'Barrera de hormigón «New Jersey» de `largo` m a lo largo de X (0,8 m de alto), con franja pintada.',
  op: { largo: 2, color: '#c4c2b8', franja: '#e02b2b' },
}, (o) => {
  const p = new Pieza('base_bloque', { tinta: 'edificio' });
  const perfil = [[-0.3, 0], [0.3, 0], [0.3, 0.08], [0.2, 0.25], [0.1, 0.8], [-0.1, 0.8], [-0.2, 0.25], [-0.3, 0.08]];
  p.extrusion({ forma: perfil, fondo: o.largo, gira: [0, 90, 0], textura: tex.hormigon({ color: o.color, metros: 2 }) });
  p.caja({ tam: [o.largo * 0.96, 0.12, 0.012], en: [0, 0.5, 0.135], gira: [-10, 0, 0], color: o.franja, funde: true });
  return p.fin();
});
