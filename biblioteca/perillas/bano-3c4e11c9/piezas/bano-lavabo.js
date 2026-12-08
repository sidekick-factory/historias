// Lavabo de pie con grifo, jabón y vaso de cepillos, y un aplique de luz encima del espejo. Trasera en z = 0, mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bano_lavabo', { mundo: 'comun', desc: 'Lavabo de pie (0,62 m de ancho, borde a 0,86) con grifo, jabón, vaso con cepillos y aplique de luz cálida a `aplique` m (0 = sin aplique). Trasera en z = 0.',
  op: { color: '#f6f8fc', metal: '#dfe7f0', aplique: 2.2, luz: true, fuerza: 1.4, alcance: 4 } }, (o) => {
  const p = new Pieza('bano_lavabo');
  const C = o.color, M = o.metal;
  p.cilindro({ radio: 0.11, radio2: 0.08, alto: 0.68, lados: 16, en: [0, 0, 0.2], color: C });
  p.torno({ perfil: [[0.02, 0.66], [0.2, 0.7], [0.3, 0.8], [0.31, 0.87], [0.27, 0.87], [0.24, 0.8]], lados: 24, en: [0, 0, 0.27], escala: [1, 1, 0.8], color: C });
  p.caja({ tam: [0.62, 0.05, 0.12], en: [0, 0.82, 0.05], color: C });
  // grifo
  p.cilindro({ radio: 0.022, alto: 0.16, lados: 10, en: [0, 0.86, 0.07], color: M });
  p.tubo({ puntos: [[0, 1.01, 0.07], [0, 1.05, 0.13], [0, 0.99, 0.2]], radio: 0.017, lados: 8, color: M });
  for (const [s, c] of [[-1, '#e23b3b'], [1, '#3d7fd9']]) p.esfera({ radio: 0.03, lados: 10, en: [s * 0.1, 0.9, 0.07], color: c });
  // jabón y vaso de cepillos
  p.caja({ tam: [0.11, 0.04, 0.07], en: [-0.2, 0.87, 0.06], color: '#7fe08a' });
  p.cilindro({ radio: 0.04, radio2: 0.045, alto: 0.11, lados: 12, en: [0.21, 0.87, 0.06], cristal: 0.45, color: '#bfe8ff' });
  for (const [dx, c] of [[-0.012, '#ffd23f'], [0.014, '#3fbf6a']]) {
    p.caja({ tam: [0.014, 0.2, 0.014], en: [0.21 + dx, 0.89, 0.06], gira: [0, 0, dx * 700], color: c });
  }
  if (o.aplique > 0) {
    p.caja({ tam: [0.5, 0.08, 0.06], en: [0, o.aplique, 0.03], color: M });
    p.cilindro({ radio: 0.045, alto: 0.46, lados: 12, en: [-0.23, o.aplique + 0.04, 0.09], gira: [0, 0, -90], color: '#fff6dc', emite: '#ffe7b0', fuerza: 2.2, tinta: false });
    if (o.luz) p.luz({ en: [0, o.aplique - 0.1, 0.4], color: '#ffd9a0', fuerza: o.fuerza, alcance: o.alcance });
  }
  return p.fin();
});
