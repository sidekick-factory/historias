// Vigas de techo de la sala: n vigas de madera atravesadas en X con filete dorado. `en` = centro, a la altura del techo (cuelgan hacia abajo).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('juzgado_vigas', {
  mundo: 'comun',
  desc: 'Vigas de techo (n vigas de ancho × 0,35 m a lo largo de X, separadas dz en Z); cuelgan 0,3 m bajo el origen.',
  op: { n: 4, dz: 2, ancho: 10, color: '#7a3a18' },
}, (o) => {
  const p = new Pieza('juzgado_vigas', { tinta: 'edificio' });
  for (let i = 0; i < o.n; i++) {
    const z = (i - (o.n - 1) / 2) * o.dz;
    p.caja({ tam: [o.ancho, 0.3, 0.32], en: [0, -0.3, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.04, 0.36], en: [0, -0.34, z], color: '#f2b51d', tinta: false });
  }
  return p.fin();
});
