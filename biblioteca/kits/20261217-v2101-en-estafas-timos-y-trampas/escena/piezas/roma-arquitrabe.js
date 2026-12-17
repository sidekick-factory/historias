// Pieza de roma: entablamento de mármol (arquitrabe, friso rojo con dentellones dorados y cornisa) para apoyar sobre columnas.
// `en` = centro de la BASE (la cara de abajo); alto total 0,82 m. Opciones: largo 4.6, color mármol, color2 friso, color3 dentellones.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('roma_arquitrabe', { mundo: 'comun', desc: 'Entablamento de mármol con friso rojo y dentellones dorados; largo a lo largo de X, alto 0,82 m, base en y = 0.',
  op: { largo: 4.6, color: '#efe3d0', color2: '#a3302a', color3: '#e5ac2f' } }, (o) => {
  const p = new Pieza('roma_arquitrabe', { tinta: 'edificio' });
  const L = o.largo;
  p.caja({ tam: [L, 0.26, 0.62], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [L - 0.1, 0.30, 0.56], en: [0, 0.26, 0], color: o.color2 });
  const n = Math.max(4, Math.round(L / 0.22));
  for (let i = 0; i < n; i++) p.caja({ tam: [0.11, 0.1, 0.1], en: [-L / 2 + 0.2 + i * ((L - 0.4) / (n - 1)), 0.56, 0.3], color: o.color3 });
  p.caja({ tam: [L + 0.16, 0.12, 0.78], en: [0, 0.56, -0.02], color: o.color });
  p.caja({ tam: [L + 0.22, 0.06, 0.84], en: [0, 0.68, -0.02], color: o.color3 });
  p.caja({ tam: [L + 0.1, 0.08, 0.7], en: [0, 0.74, -0.02], color: o.color });
  return p.fin();
});
