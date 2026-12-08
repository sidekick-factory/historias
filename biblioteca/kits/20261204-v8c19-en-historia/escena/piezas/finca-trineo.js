// finca_trineo: trineo de madera cargado con bloques de hielo atados con cuerda. Mira a +Z (largo a lo largo de X).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import '../piezas/hielo.js';

registrar('finca_trineo', { mundo: 'comun', desc: 'Trineo de madera (1,9 m) con dos patines curvos y dos bloques de hielo atados; sirve para llevar el hielo cortado.', op: { color: '#8a5a33' } }, (o) => {
  const p = new Pieza('finca_trineo');
  for (const z of [-0.32, 0.32]) p.tubo({ puntos: [[-1.0, 0.2, z], [-0.85, 0.05, z], [0.75, 0.05, z], [1.0, 0.2, z]], radio: 0.045, lados: 6, color: '#4a4a60', curva: true });
  p.caja({ tam: [1.8, 0.07, 0.84], en: [0, 0.2, 0], color: o.color });
  for (const x of [-0.6, 0.6]) p.caja({ tam: [0.08, 0.14, 0.7], en: [x, 0.06, 0], color: '#6e4a2c' });
  p.pon(hacer('hielo', { tam: 0.62 }), { en: [-0.4, 0.23, 0], gira: [0, 3, 0] });
  p.pon(hacer('hielo', { tam: 0.62 }), { en: [0.4, 0.23, 0.02], gira: [0, -4, 0] });
  p.pon(hacer('hielo', { tam: 0.5 }), { en: [0, 0.74, 0], gira: [0, 8, 0] });
  p.tubo({ puntos: [[-0.9, 0.3, 0.1], [-1.5, 0.12, 0.5], [-2.0, 0.03, 0.9]], radio: 0.018, lados: 5, color: '#c9a36b', tinta: false });
  return p.fin();
});
