// Tablero kanban con post-its.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_tablero', {
  mundo: 'comun',
  desc: 'Pizarra de pared (2 × 1,2 m; trasera en z = 0, base en y = 0) con tres columnas de post-its de colores.',
  op: { ancho: 2, alto: 1.2, semilla: 1 },
}, (o) => {
  const p = new Pieza('redaccion_tablero');
  let s = o.semilla * 331 + 7;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  p.caja({ tam: [o.ancho + 0.08, o.alto + 0.08, 0.04], en: [0, 0, 0], color: '#5d6578' });
  p.caja({ tam: [o.ancho, o.alto, 0.02], en: [0, 0.04, 0.04], color: '#f4f6fa', tinta: false });
  const cols = ['#ffd84a', '#ff7eb6', '#7fe0a0', '#7ab8ff', '#ffa65a'];
  for (let c = 0; c < 3; c++) {
    const x = -o.ancho / 3 + c * (o.ancho / 3);
    p.caja({ tam: [0.01, o.alto - 0.1, 0.005], en: [x + o.ancho / 6, 0.09, 0.065], color: '#8c96b5', tinta: false });
    const n = 2 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) p.plano({ tam: [0.22, 0.2], en: [x + (r() - 0.5) * 0.1, o.alto - 0.22 - i * 0.26, 0.07], gira: [0, 0, (r() - 0.5) * 12], color: cols[Math.floor(r() * cols.length)], tinta: false });
  }
  return p.fin();
});
