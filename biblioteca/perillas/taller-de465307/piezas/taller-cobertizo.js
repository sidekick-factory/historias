// taller_cobertizo — cobertizo abierto de obra (3,6 × 2,4 m, 2,5 m de alto): cuatro postes, tejado inclinado con nieve y un banco de trabajo.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taller_cobertizo', { mundo: 'comun', desc: 'Cobertizo abierto de carpintero (3,6 × 2,4 m) con tejado nevado y banco de trabajo; frente a +Z.', op: { color: '#8a5a33' } }, (o) => {
  const p = new Pieza('taller_cobertizo');
  const W = 3.6, D = 2.4;
  for (const sx of [-1, 1]) { p.caja({ tam: [0.16, 2.6, 0.16], en: [sx * (W / 2 - 0.08), 0, D / 2 - 0.1], color: o.color }); p.caja({ tam: [0.16, 2.1, 0.16], en: [sx * (W / 2 - 0.08), 0, -D / 2 + 0.1], color: o.color }); }
  // pared del fondo de tablas
  p.caja({ tam: [W, 1.9, 0.08], en: [0, 0.1, -D / 2 + 0.05], textura: tex.tablones({ color: '#9a6a3a', tablas: 8, metros: 1.6 }) });
  // tejado inclinado hacia el fondo, con nieve encima
  p.caja({ tam: [W + 0.5, 0.1, D + 0.6], centro: true, en: [0, 2.45, 0], gira: [-9, 0, 0], textura: tex.tablones({ color: '#7a4f2a', tablas: 8, metros: 1.5 }) });
  p.caja({ tam: [W + 0.6, 0.18, D + 0.7], centro: true, en: [0, 2.6, 0], gira: [-9, 0, 0], color: '#eef3ff', funde: true });
  // banco de trabajo y herramientas colgadas
  p.caja({ tam: [3.0, 0.08, 0.7], en: [0, 0.9, -0.6], textura: tex.tablones({ color: '#d9b27a', tablas: 3, metros: 1 }) });
  for (const sx of [-1.3, 1.3]) p.caja({ tam: [0.1, 0.9, 0.5], en: [sx, 0, -0.6], color: '#7a4f2a' });
  p.caja({ tam: [0.1, 0.08, 0.1], en: [-0.4, 0.98, -0.5], color: '#c3cbd9' });
  p.caja({ tam: [0.5, 0.1, 0.012], en: [0.8, 1.8, -D / 2 + 0.1], color: '#c3cbd9' });
  p.caja({ tam: [0.4, 0.2, 0.012], en: [-0.8, 1.7, -D / 2 + 0.1], color: '#9fa7b8' });
  p.luz({ en: [0, 2.0, -0.2], color: '#ffb060', fuerza: 0.9, alcance: 4 });
  return p.fin();
});
