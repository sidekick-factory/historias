// finca_muneco: muñeco de nieve de 1,4 m con bufanda azul y gorro, ramas por brazos (sin naranja: la nariz es un palito oscuro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('finca_muneco', { mundo: 'comun', desc: 'Muñeco de nieve de 1,4 m (tres bolas), bufanda azul, gorro negro y ramas por brazos. Mira a +Z.', op: { alto: 1.4 } }, (o) => {
  const p = new Pieza('finca_muneco');
  const k = o.alto / 1.4;
  p.esfera({ radio: 0.45 * k, en: [0, 0.4 * k, 0], lados: 12, color: '#f6f9ff' });
  p.esfera({ radio: 0.33 * k, en: [0, 0.98 * k, 0], lados: 12, color: '#f6f9ff' });
  p.esfera({ radio: 0.24 * k, en: [0, 1.4 * k, 0], lados: 12, color: '#f6f9ff' });
  p.cilindro({ radio: 0.27 * k, radio2: 0.25 * k, alto: 0.07 * k, lados: 12, en: [0, 1.17 * k, 0], color: '#2f6fd8' });
  p.cilindro({ radio: 0.2 * k, radio2: 0.19 * k, alto: 0.2 * k, lados: 10, en: [0, 1.58 * k, 0], color: '#2a2a3a' });
  p.cilindro({ radio: 0.28 * k, alto: 0.03 * k, lados: 10, en: [0, 1.58 * k, 0], color: '#2a2a3a', funde: true });
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.03 * k, en: [s * 0.08 * k, 1.45 * k, 0.21 * k], lados: 6, color: '#222230', tinta: false });
    p.tubo({ puntos: [[s * 0.3 * k, 1.0 * k, 0], [s * 0.6 * k, 1.12 * k, 0], [s * 0.82 * k, 1.3 * k, 0]], radio: 0.018 * k, lados: 5, color: '#6b4428', tinta: false });
  }
  p.cilindro({ radio: 0.025 * k, radio2: 0.005, alto: 0.2 * k, lados: 5, en: [0, 1.37 * k, 0.2 * k], gira: [90, 0, 0], color: '#4a3020', tinta: false });
  for (let i = 0; i < 3; i++) p.esfera({ radio: 0.03 * k, en: [0, (0.95 - i * 0.16) * k, 0.31 * k], lados: 6, color: '#222230', tinta: false });
  return p.fin();
});
