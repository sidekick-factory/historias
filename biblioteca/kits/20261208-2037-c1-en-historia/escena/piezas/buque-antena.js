// Antena alta de radio de un buque: torre de celosía de dos montantes con tres vergas, aisladores, hilos de antena,
// vientos al suelo y un faro rojo que parpadea (partes.baliza). Base en y = 0 (cubierta), 8,5 m de alto. La celosía se ve de frente (+Z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('buque_antena', { mundo: 'comun', desc: 'Antena de buque: torre de celosía de 8,5 m con tres vergas, aisladores, hilos, vientos y faro rojo que parpadea (partes.baliza). Base en y=0.', op: { alto: 8.5, color: '#b7c3dc' } }, (o) => {
  const p = new Pieza('buque_antena');
  const H = o.alto, c = o.color;
  p.caja({ tam: [0.9, 0.12, 0.9], en: [0, 0, 0], color: '#5a6478' });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[s * 0.2, 0.1, 0], [s * 0.04, H, 0]], radio: 0.035, color: c, curva: false });
    p.caja({ tam: [0.12, 0.3, 0.12], en: [s * 0.22, 0.1, 0], color: '#4a5468' });
  }
  const n = 26;
  for (let i = 0; i < n; i++) {
    const y0 = 0.15 + (i / n) * (H - 0.4), y1 = 0.15 + ((i + 1) / n) * (H - 0.4);
    const w0 = 0.2 - 0.16 * (y0 / H), w1 = 0.2 - 0.16 * (y1 / H);
    const a = i % 2 ? -1 : 1;
    p.tubo({ puntos: [[-a * w0, y0, 0], [a * w1, y1, 0]], radio: 0.012, color: c, curva: false });
  }
  const verga = (y, largo) => {
    p.cilindro({ radio: 0.03, alto: largo, en: [0, y, 0], gira: [0, 0, 90], centro: true, lados: 8, color: c });
    for (const s of [-1, 1]) {
      p.esfera({ radio: 0.07, en: [s * (largo / 2 + 0.04), y, 0], lados: 8, color: '#f3efe6' });
      p.cilindro({ radio: 0.03, alto: 0.1, en: [s * (largo / 2 - 0.02), y - 0.05, 0], lados: 6, color: '#e8e2d0' });
    }
  };
  verga(5.6, 3.4); verga(6.9, 2.5); verga(8.0, 1.4);
  // hilos de antena
  const hilo = (a, b) => p.tubo({ puntos: [a, [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 0.12, (a[2] + b[2]) / 2], b], radio: 0.012, color: '#161820' });
  hilo([-1.76, 5.6, 0], [-4.4, 2.6, 0.6]);
  hilo([1.76, 5.6, 0], [4.6, 2.9, 0.4]);
  hilo([-1.3, 6.9, 0], [-1.8, 5.6, 0]); hilo([1.3, 6.9, 0], [1.8, 5.6, 0]);
  hilo([-0.74, 8.0, 0], [-1.3, 6.9, 0]); hilo([0.74, 8.0, 0], [1.3, 6.9, 0]);
  // vientos
  for (const [x, z] of [[-1.9, 1.3], [1.9, 1.3], [-1.7, -1.4], [1.7, -1.4]]) p.tubo({ puntos: [[0, 4.2, 0], [x, 0.05, z]], radio: 0.01, color: '#2a2d3a', curva: false });
  // punta con faro rojo
  p.cilindro({ radio: 0.025, radio2: 0.01, alto: 0.5, en: [0, H, 0], lados: 6, color: c });
  const b = p.parte('baliza', { en: [0, H + 0.45, 0] });
  b.esfera({ radio: 0.12, en: [0, 0, 0], lados: 10, color: '#ff2b2b', emite: '#ff2b2b', fuerza: 3 });
  p.luz({ en: [0, H + 0.45, 0.3], color: '#ff4040', fuerza: 1.1, alcance: 5 });
  p.anima((t, g) => { const s = (t % 1.4) < 0.7 ? 1 : 0.35; g.userData.partes.baliza.scale.setScalar(s); });
  return p.fin();
});
