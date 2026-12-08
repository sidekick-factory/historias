// Plató cocina: tramo de muebles bajos de cocina de los sesenta con encimera (y fregadero opcional).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-mueble', { mundo: 'cocina', desc: 'Muebles bajos con encimera (`largo` × 0,62 m; encimera a 0,92): puertas con tirador cromado, zócalo hundido, encimera de formica con canto cromado. `fregadero`: x local del fregadero (null = sin él), con grifo de cuello de cisne. Frente a +Z; `en` = centro de la base.', op: { largo: 2, fondo: 0.62, alto: 0.92, color: '#36b3a4', encimera: '#fbf5e6', fregadero: null } }, (o) => {
  const p = new Pieza('cocina-mueble');
  const L = o.largo, F = o.fondo, A = o.alto;
  p.caja({ tam: [L - 0.02, 0.1, F - 0.08], en: [0, 0, -0.06], color: '#2a3140' });                         // zócalo
  p.caja({ tam: [L, A - 0.14, F - 0.04], en: [0, 0.1, -0.02], color: o.color });                          // cuerpo
  const n = Math.max(1, Math.round(L / 0.5)), w = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + w * (i + 0.5);
    p.caja({ tam: [w - 0.05, 0.14, 0.02], en: [x, A - 0.26, F / 2 - 0.02], color: o.color, funde: false });          // cajón
    p.caja({ tam: [w - 0.05, A - 0.5, 0.02], en: [x, 0.14, F / 2 - 0.02], color: o.color });                         // puerta
    p.caja({ tam: [0.12, 0.022, 0.03], en: [x, A - 0.2, F / 2 + 0.005], color: '#e3e7ee' });                          // tirador cajón
    p.caja({ tam: [0.022, 0.12, 0.03], en: [x + (i % 2 ? -1 : 1) * (w / 2 - 0.08), 0.46, F / 2 + 0.005], color: '#e3e7ee' });
  }
  p.caja({ tam: [L + 0.03, 0.045, F + 0.02], en: [0, A - 0.045, 0], color: o.encimera });                 // encimera
  p.caja({ tam: [L + 0.04, 0.02, F + 0.03], en: [0, A - 0.04, 0], color: '#c9ced8', funde: true });         // canto
  if (o.fregadero != null) {
    const x = o.fregadero;
    p.caja({ tam: [0.62, 0.006, 0.44], en: [x, A, 0.02], color: '#b9c2cf', tinta: false });
    p.caja({ tam: [0.52, 0.006, 0.34], en: [x, A + 0.003, 0.02], color: '#5f6b7e', tinta: false });
    p.tubo({ puntos: [[x, A, -0.23], [x, A + 0.32, -0.23], [x, A + 0.36, -0.1], [x, A + 0.26, -0.02]], radio: 0.018, lados: 8, color: '#d8dde6' });
    for (const s of [-1, 1]) p.cilindro({ radio: 0.03, alto: 0.05, lados: 8, en: [x + s * 0.12, A, -0.23], color: s < 0 ? '#e23b3b' : '#3d7fd9' });
  }
  return p.fin();
});
