// Araña de cristal del salón de Ella. Origen en el techo; cuelga `alto` m. Da luz cálida (una luz puntual).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salon-arana', {
  mundo: 'comun',
  desc: 'Araña de cristal dorada con velas y lágrimas que brillan; el origen es el punto del techo y cuelga `alto` m.',
  op: { alto: 1.2, radio: 0.6, color: '#f2c230', luz: true, fuerza: 1.8, alcance: 9 },
}, (o) => {
  const p = new Pieza('salon-arana');
  const A = o.alto, R = o.radio, ORO = o.color;
  p.cilindro({ radio: 0.28, radio2: 0.2, alto: 0.06, en: [0, -0.06, 0], color: '#efe0bd' });
  p.cilindro({ radio: 0.022, alto: A * 0.5, en: [0, -A * 0.5, 0], color: ORO });
  p.esfera({ radio: 0.16, en: [0, -A * 0.62, 0], escala: [1, 1.3, 1], color: ORO });
  p.cilindro({ radio: 0.05, alto: A * 0.3, en: [0, -A * 0.92, 0], color: ORO });
  const anillo = (r, y, n, c) => {
    const pts = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2; pts.push([Math.cos(a) * r, y, Math.sin(a) * r]); }
    p.tubo({ puntos: pts, radio: 0.028, color: c });
  };
  const yA = -A * 0.8, yB = -A * 0.55;
  anillo(R, yA, 16, ORO);
  anillo(R * 0.55, yB, 16, ORO);
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) / 8 * Math.PI * 2, x = Math.cos(a) * R, zz = Math.sin(a) * R;
    p.tubo({ puntos: [[0, -A * 0.85, 0], [x * 0.6, -A * 0.92, zz * 0.6], [x, yA, zz]], radio: 0.02, color: ORO });
    p.cilindro({ radio: 0.055, alto: 0.03, en: [x, yA + 0.02, zz], color: ORO });
    p.cilindro({ radio: 0.028, alto: 0.13, en: [x, yA + 0.05, zz], color: '#fff6e0' });
    p.esfera({ radio: 0.035, en: [x, yA + 0.21, zz], escala: [1, 1.5, 1], color: '#ffd27a', emite: '#ffc45a', fuerza: 1.6, tinta: false, sombra: false });
    const b = a + Math.PI / 8;
    p.esfera({ radio: 0.04, en: [Math.cos(b) * R, yA - 0.1, Math.sin(b) * R], escala: [1, 1.6, 1], color: '#dff4ff', emite: '#bfe8ff', fuerza: 0.7, sombra: false });
    p.esfera({ radio: 0.032, en: [Math.cos(a) * R * 0.55, yB - 0.09, Math.sin(a) * R * 0.55], escala: [1, 1.6, 1], color: '#dff4ff', emite: '#bfe8ff', fuerza: 0.7, sombra: false });
  }
  p.esfera({ radio: 0.07, en: [0, -A - 0.02, 0], escala: [1, 1.8, 1], color: '#e8f8ff', emite: '#bfe8ff', fuerza: 0.9, sombra: false });
  if (o.luz) p.luz({ en: [0, yA, 0], color: '#ffd9a0', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
