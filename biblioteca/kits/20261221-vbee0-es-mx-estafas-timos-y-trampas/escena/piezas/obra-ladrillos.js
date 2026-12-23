// Palé de ladrillos apilados y una carga de arena, para el patio de obra (1,4 × 0,9 m, 0,8 m de alto). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('obra_ladrillos', { mundo: 'comun', desc: 'Palé de ladrillos apilados con una paleta encima (1,4 × 0,9 × 0,8 m).', op: { color: '#bf8052', filas: 8 } }, (o) => {
  const p = new Pieza('obra_ladrillos');
  p.caja({ tam: [1.5, 0.12, 1.0], en: [0, 0, 0], textura: tex.tablones({ color: '#a37b4a', tablas: 4, vertical: false, metros: 1.3 }) });
  const t = tex.ladrillo({ color: o.color, junta: '#6e5545', metros: 1.2, filas: 6, columnas: 4 });
  for (let k = 0; k < o.filas; k++) p.caja({ tam: [1.36 - (k > 5 ? 0.3 : 0), 0.085, 0.86], en: [(k > 5 ? 0.15 : 0) + (k % 2) * 0.03, 0.12 + k * 0.085, (k % 2) * 0.02], textura: t });
  p.caja({ tam: [0.28, 0.02, 0.14], en: [-0.3, 0.12 + o.filas * 0.085, 0.1], color: '#a9afb8', gira: [0, 30, 0] });
  return p.fin();
});
