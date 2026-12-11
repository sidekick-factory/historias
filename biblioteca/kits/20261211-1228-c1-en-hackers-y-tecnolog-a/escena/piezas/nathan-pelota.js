// Balón de fútbol de ~0,22 m con parches oscuros (se apoya en el suelo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nathan_pelota', {
  mundo: 'comun',
  desc: 'Balón de fútbol de 0,22 m apoyado en el suelo.',
  op: { color: '#fff6dc', parche: '#22242e', radio: 0.11 },
}, (o) => {
  const p = new Pieza('nathan_pelota');
  const r = o.radio;
  p.esfera({ radio: r, en: [0, r, 0], lados: 14, color: o.color });
  const dirs = [[0, 0, 1], [0.9, 0.2, 0.45], [-0.9, 0.2, 0.45], [0.5, 0.85, 0.2], [-0.5, 0.85, 0.2], [0, -0.7, 0.7]];
  for (const [x, y, z] of dirs) {
    const m = Math.hypot(x, y, z);
    p.esfera({ radio: r * 0.3, en: [x / m * r * 0.96, r + y / m * r * 0.96, z / m * r * 0.96], escala: [1, 1, 0.35], lados: 6, color: o.parche, funde: true, tinta: false });
  }
  return p.fin();
});
