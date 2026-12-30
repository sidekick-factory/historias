// Artesonado de vigas para el techo del despacho (el origen es el centro del techo, en y = su altura).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_techo', {
  mundo: 'comun',
  desc: 'Vigas de madera cruzadas que cuelgan del techo de una sala (centradas en `en`, que es la altura del techo).',
  op: { ancho: 7, fondo: 6, color: '#7a3b1b', vigas: 4 },
}, (o) => {
  const p = new Pieza('oficina_techo', { tinta: 'edificio' });
  for (let i = 0; i < o.vigas; i++) {
    const z = -o.fondo / 2 + (o.fondo / (o.vigas + 1)) * (i + 1);
    p.caja({ tam: [o.ancho, 0.22, 0.26], en: [0, -0.22, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.04, 0.3], en: [0, -0.24, z], color: '#d9972a', funde: true });
  }
  p.caja({ tam: [0.24, 0.16, o.fondo], en: [-o.ancho / 2 + 1.2, -0.16, 0], color: o.color });
  p.caja({ tam: [0.24, 0.16, o.fondo], en: [o.ancho / 2 - 1.2, -0.16, 0], color: o.color });
  return p.fin();
});
