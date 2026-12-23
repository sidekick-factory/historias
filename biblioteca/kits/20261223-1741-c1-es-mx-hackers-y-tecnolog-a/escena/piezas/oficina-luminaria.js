// Luminaria de techo de tubos (panel largo que emite), colgada de dos cables. `en` = el punto del techo; cuelga `cuelga` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_luminaria', {
  mundo: 'actual',
  desc: 'Luminaria alargada de techo (largo a lo largo de Z) con dos tubos que emiten; cuelga de cables desde el techo.',
  op: { largo: 3, ancho: 0.5, cuelga: 0.5, color: '#e9ecf2', luz: '#fffbe8', fuerza: 1.5 },
}, (o) => {
  const p = new Pieza('oficina_luminaria', { tinta: 'edificio' });
  const y = -o.cuelga;
  p.caja({ tam: [o.ancho, 0.08, o.largo], en: [0, y - 0.08, 0], color: o.color });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, 0.02, o.largo - 0.2], en: [s * o.ancho * 0.25, y - 0.095, 0], emite: o.luz, fuerza: o.fuerza, sombra: false, funde: true });
  for (const z of [-o.largo * 0.35, o.largo * 0.35]) p.caja({ tam: [0.02, o.cuelga, 0.02], en: [0, y, z], color: '#5a5f70', sombra: false });
  return p.fin();
});
