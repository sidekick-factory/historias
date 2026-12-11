// museo_cornisa — moldura de yeso corrida a lo largo de X (trasera en z=0) con friso: para el borde alto de una pared. `largo` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('museo_cornisa', { mundo: 'comun', desc: 'Cornisa de yeso (0,3 m de alto, vuela 0,18) a lo largo de X; origen en la base y el centro, trasera en z=0.', op: { largo: 9, color: '#e8dcc4', friso: '#c9962f' } }, (o) => {
  const p = new Pieza('museo_cornisa', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, 0.12, 0.08], en: [0, 0.18, 0.04], color: o.color });
  p.caja({ tam: [o.largo, 0.09, 0.15], en: [0, 0.09, 0.075], color: o.color });
  p.caja({ tam: [o.largo, 0.05, 0.19], en: [0, 0.0, 0.095], color: o.color });
  p.caja({ tam: [o.largo, 0.025, 0.1], en: [0, 0.08, 0.12], color: o.friso, funde: true });
  return p.fin();
});
