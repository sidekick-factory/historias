// Árbol de discos: poste con ganchos y discos colgados.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_discos', {
  mundo: 'comun',
  desc: 'Árbol de discos (1,3 m): poste negro con cuatro ganchos y discos de colores colgados de canto (miran a ±X). Base de 0,7 m.',
  op: { color: '#2b2e38', colores: ['#2a64d6', '#f2c230', '#2fa866', '#2a64d6'] },
}, (o) => {
  const p = new Pieza('gimnasio_discos');
  p.caja({ tam: [0.7, 0.05, 0.7], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.1, 1.3, 0.1], en: [0, 0, 0], color: o.color });
  const g = [[-1, 0.32, 0.25], [1, 0.32, 0.25], [-1, 0.85, 0.2], [1, 0.85, 0.2]];
  g.forEach(([s, y, r], i) => {
    p.cilindro({ radio: 0.025, alto: 0.3, centro: true, gira: [0, 0, 90], en: [s * 0.2, y, 0], color: '#cfd4de', lados: 8 });
    for (let k = 0; k < 2; k++) p.cilindro({ radio: r - k * 0.03, alto: 0.06, centro: true, gira: [0, 0, 90], lados: 28, en: [s * (0.1 + k * 0.065), y, 0], color: k ? '#2b2e38' : o.colores[i] });
  });
  return p.fin();
});
