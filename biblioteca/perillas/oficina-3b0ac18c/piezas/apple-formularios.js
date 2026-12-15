// Montón de formularios de colores, con una pestaña, y alguna hoja suelta.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('apple_formularios', {
  mundo: 'actual',
  desc: 'Pila de formularios (0,3×0,4 m; `n` hojas, hasta ~0,2 m) sobre una mesa (base en y = 0), con hojas sueltas y pestañas de colores. `escala` la agranda para que se lea de lejos.',
  op: { n: 28, semilla: 1 },
}, (o) => {
  const p = new Pieza('apple_formularios');
  let s = o.semilla * 7919 + 13;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const col = ['#ffffff', '#f6f0d8', '#dcecff', '#ffe3e8'];
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [0.3, 0.007, 0.4], en: [(r() - 0.5) * 0.03, i * 0.0072, (r() - 0.5) * 0.03], gira: (r() - 0.5) * 9, color: col[i % 4], funde: i % 3 !== 0 });
  }
  const top = o.n * 0.0072;
  p.caja({ tam: [0.3, 0.006, 0.4], en: [0, top, 0], gira: 3, color: '#fff8c9' });
  // renglones del formulario de arriba
  for (let k = 0; k < 7; k++) p.caja({ tam: [0.2 - (k % 3) * 0.03, 0.002, 0.012], en: [-0.03 - (k % 3) * 0.015, top + 0.006, -0.14 + k * 0.04], gira: 3, color: k === 0 ? '#2a5bd6' : '#8d96a6', tinta: false });
  p.caja({ tam: [0.06, 0.002, 0.06], en: [0.09, top + 0.006, 0.12], gira: 3, color: '#e04a4a', tinta: false });
  // pestañas de colores en el borde
  const tabs = ['#e04a4a', '#2a5bd6', '#27a79e', '#f2c230'];
  tabs.forEach((c, i) => p.caja({ tam: [0.05, 0.02, 0.012], en: [-0.16, 0.05 + i * 0.03, -0.17 + i * 0.1], color: c }));
  // hojas sueltas
  p.caja({ tam: [0.28, 0.004, 0.38], en: [0.36, 0, 0.12], gira: 24, color: '#ffffff' });
  p.caja({ tam: [0.28, 0.004, 0.38], en: [0.4, 0.004, 0.05], gira: -12, color: '#dcecff' });
  return p.fin();
});
