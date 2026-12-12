// Vigas de madera cruzando el techo de una tienda (de pared a pared a lo largo de X) para romper un techo liso.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('licoreria_vigas', {
  mundo: 'actual',
  desc: 'Tres vigas de madera oscura a lo largo de X (ancho 8 m) pegadas al techo: `alto` es la altura del techo; `zs` sus posiciones en Z.',
  op: { ancho: 7.9, alto: 3, zs: [-2, 0, 2], color: '#7a4220' },
}, (o) => {
  const p = new Pieza('licoreria_vigas', { tinta: 'edificio' });
  for (const z of o.zs) {
    p.caja({ tam: [o.ancho, 0.14, 0.2], en: [0, o.alto - 0.14, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.03, 0.26], en: [0, o.alto - 0.16, z], color: '#3a1f0e', funde: true });
  }
  return p.fin();
});
