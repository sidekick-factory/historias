// Pila de diarios atados y un cesto con ejemplares: atrezo de prensa (1849). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('plaza_diarios', { mundo: 'comun', desc: 'Pila de periódicos atados con cordel y un expositor inclinado con portadas (0,9 m).', op: { n: 5, color: '#eee6cf' } }, (o) => {
  const p = new Pieza('plaza_diarios');
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [0.62 - (i % 2) * 0.03, 0.09, 0.46], en: [(i % 2) * 0.015, i * 0.1, 0], gira: [0, (i - 2) * 4, 0], color: i % 2 ? o.color : '#f7f1de' });
    p.caja({ tam: [0.05, 0.095, 0.47], en: [0.1, i * 0.1, 0], gira: [0, (i - 2) * 4, 0], color: '#a9372b', funde: true, tinta: false });
  }
  p.caja({ tam: [0.5, 0.08, 0.36], en: [0, o.n * 0.1, 0], gira: [0, 6, 0], color: '#f7f1de' });
  return p.fin();
});

registrar('plaza_hojas', { mundo: 'comun', desc: 'Hojas de periódico sueltas sobre el suelo (n hojas esparcidas en ~1 m).', op: { n: 4, semilla: 1 } }, (o) => {
  const p = new Pieza('plaza_hojas');
  for (let i = 0; i < o.n; i++) {
    const a = (i * 2.4 + o.semilla) % 6.28;
    p.caja({ tam: [0.5, 0.008, 0.36], en: [Math.cos(a) * 0.5, 0.012 + i * 0.003, Math.sin(a) * 0.4], gira: [0, (a * 57 + i * 40) % 180, 0], color: i % 2 ? '#f6eed8' : '#e9dfc2', sombra: false, tinta: false });
  }
  return p.fin();
});
