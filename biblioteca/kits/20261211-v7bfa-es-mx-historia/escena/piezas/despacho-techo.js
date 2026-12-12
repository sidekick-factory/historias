// Artesonado de techo: vigas de nogal en rejilla y cornisa dorada. `en` = el techo (y de la cara inferior), centrado; cuelga hacia abajo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('despacho_techo', { mundo: 'comun', desc: 'Artesonado: vigas cruzadas de nogal bajo el techo (cuelgan 0,3 m) y cornisa dorada. En el techo de la sala (en y = alto).', op: { ancho: 11, fondo: 9, color: '#5a2a12', oro: '#e3b33d' } }, (o) => {
  const p = new Pieza('despacho_techo');
  const W = o.ancho, D = o.fondo;
  for (const z of [-3.2, -1.1, 1.1, 3.2]) p.caja({ tam: [W, 0.3, 0.34], en: [0, -0.3, z], color: o.color, sombra: false });
  for (const x of [-3.6, 0, 3.6]) p.caja({ tam: [0.3, 0.24, D], en: [x, -0.24, 0], color: o.color, sombra: false });
  // cornisa dorada alrededor
  p.caja({ tam: [W, 0.14, 0.14], en: [0, -0.14, -D / 2 + 0.07], color: o.oro, sombra: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.14, D], en: [s * (W / 2 - 0.07), -0.14, 0], color: o.oro, sombra: false });
  return p.fin();
});
