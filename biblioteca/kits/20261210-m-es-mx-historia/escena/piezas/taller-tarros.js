// taller_tarros — fila de tarros de pigmento de colores con tapa, más un mortero con su mano. Base en y = 0; la fila va a lo largo de X
// (centrada) y mide n × 0,15 m. Los tarros miran con su etiqueta a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

const COLORES = ['#d62f3a', '#2a55d6', '#f2c230', '#2fa866', '#8a3fc0', '#ff7a1c', '#f4efe0', '#17b3b0', '#e8428f', '#6b3a22'];
registrar('taller_tarros', { mundo: 'comun', desc: 'Fila de tarros de pigmentos de colores (n) con etiquetas y un mortero opcional.', op: { n: 7, mortero: true, semilla: 0 } }, (o) => {
  const p = new Pieza('taller_tarros');
  const n = o.n, paso = 0.15, x0 = -((n - 1) * paso) / 2;
  for (let i = 0; i < n; i++) {
    const col = COLORES[(i + o.semilla) % COLORES.length], h = 0.13 + ((i * 7 + o.semilla) % 3) * 0.035, x = x0 + i * paso;
    p.cilindro({ radio: 0.058, alto: h, en: [x, 0, 0], color: '#dfeee8', cristal: 0.28, lados: 12 });
    p.cilindro({ radio: 0.048, alto: h - 0.02, en: [x, 0.01, 0], color: col, lados: 12, funde: false });
    p.cilindro({ radio: 0.062, alto: 0.025, en: [x, h, 0], color: '#3b2f3d', lados: 12 });
    p.caja({ tam: [0.06, 0.04, 0.004], en: [x, h * 0.35, 0.059], color: '#f4efe0', tinta: false });
  }
  if (o.mortero) {
    const x = x0 + n * paso + 0.05;
    p.torno({ perfil: [[0.0, 0], [0.07, 0.0], [0.085, 0.05], [0.1, 0.12], [0.085, 0.12], [0.07, 0.06], [0.0, 0.05]], en: [x, 0, 0], color: '#e8e2d6', lados: 14 });
    p.cilindro({ radio: 0.02, alto: 0.2, en: [x + 0.03, 0.05, 0], gira: [0, 0, -28], color: '#cfc7b6', lados: 8 });
  }
  return p.fin();
});
