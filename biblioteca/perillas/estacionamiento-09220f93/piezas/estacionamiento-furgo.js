// Furgoneta de reparto con la carga de cajas «44» apilada en la baca. Es UNA pieza (lleva a las cajas encima), así que
// una sola `id` la mueve entera. Las ruedas siguen en `partes` (rueda_di, rueda_dd, rueda_ti, rueda_td).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './estacionamiento-caja44.js';

registrar('estacionamiento_furgo', {
  mundo: 'actual',
  desc: 'Furgoneta de 5 × 1,9 m (morro a +X) con una pila de cajas «44» sobre el techo y una caja asomando atrás. Ruedas en partes.',
  op: { color: '#fff1d2', rotulo: 'NET 44', colorRotulo: '#e8308f', cajas: true, faros: false },
}, (o) => {
  const p = new Pieza('estacionamiento_furgo');
  const van = hacer('furgoneta', { color: o.color, rotulo: o.rotulo, colorRotulo: o.colorRotulo, faros: o.faros });
  p.pon(van);
  if (o.cajas) {
    // techo: de x = -2.5 a 1.0 (la cabina sube a partir de 1.0)
    p.pon(hacer('estacionamiento_caja44', { tam: 0.85, cols: 4, filas: 3, fondo: 2, semilla: 3 }), { en: [-0.78, 2.22, 0] });
    p.pon(hacer('estacionamiento_caja44', { tam: 0.85, cols: 3, filas: 1, fondo: 2, semilla: 8 }), { en: [-0.95, 2.22 + 3 * 0.85 * 0.85, 0] });
    // cinchas
    for (const x of [-2.0, -0.9, 0.2]) p.caja({ tam: [0.07, 3.0, 1.95], en: [x, 2.2, 0], color: '#e8308f', sombra: false, tinta: false });
  }
  const g = p.fin();
  Object.assign(g.userData.partes, van.userData.partes || {});
  return g;
});
