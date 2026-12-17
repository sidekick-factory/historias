// Candilejas: la fila de bombillas del borde del escenario (en y = 0, miran a +Z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mente_candilejas', { mundo: 'comun', desc: 'Fila de candilejas de teatro (bombillas que emiten en un canal de madera) de `largo` m; luz cálida de abajo arriba.', op: { largo: 8, n: 11, color: '#6e3a1e', luz: true, fuerza: 1.0, alcance: 8 } }, (o) => {
  const p = new Pieza('mente_candilejas');
  p.caja({ tam: [o.largo, 0.2, 0.34], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [o.largo + 0.1, 0.05, 0.4], en: [0, 0.2, 0], color: '#e0a83a' });
  for (let i = 0; i < o.n; i++) {
    const x = -o.largo / 2 + 0.25 + (o.largo - 0.5) * (i / (o.n - 1));
    p.esfera({ radio: 0.09, en: [x, 0.29, 0.02], color: '#ffc040', emite: '#ffb030', fuerza: 0.9, lados: 10, tinta: false });
    p.cilindro({ radio: 0.07, alto: 0.06, lados: 8, en: [x, 0.22, 0.02], color: '#7a5a2a' });
  }
  if (o.luz) p.luz({ en: [0, 0.6, 0.4], color: '#ffc870', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
