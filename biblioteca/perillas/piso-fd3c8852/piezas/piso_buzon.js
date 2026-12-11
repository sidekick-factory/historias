// Torre de bandejas de papeles (buzón de entrada y salida) con sobres asomando.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_buzon', {
  mundo: 'comun',
  desc: 'Buzón de papeles: torre de 3 bandejas metálicas de colores (0,4 × 0,32 m, 0,7 m de alto) llenas de sobres y hojas, con una etiqueta. Mira a +Z.',
  op: { color: '#e5575a', color2: '#f2c230', color3: '#3d7fd9' },
}, (o) => {
  const p = new Pieza('piso_buzon');
  const cols = [o.color, o.color2, o.color3];
  for (const sx of [-1, 1]) p.caja({ tam: [0.02, 0.62, 0.3], en: [sx * 0.19, 0.05, 0], color: '#3a3d4a' });
  cols.forEach((c, i) => {
    const y = 0.07 + i * 0.2;
    p.caja({ tam: [0.38, 0.015, 0.32], en: [0, y, 0], color: c });
    p.caja({ tam: [0.38, 0.06, 0.015], en: [0, y, 0.165], color: c });
    // papeles dentro
    p.caja({ tam: [0.3, 0.07, 0.24], en: [0, y + 0.016, -0.01], gira: [0, (i - 1) * 6, 0], color: '#f6f1e0' });
    p.caja({ tam: [0.2, 0.012, 0.14], en: [(i - 1) * 0.05, y + 0.086, 0.0], gira: [0, 18 - i * 14, 0], color: i === 1 ? '#f2d98a' : '#ffffff' });
  });
  // sobres con sello rojo asomando
  p.caja({ tam: [0.16, 0.1, 0.01], en: [0.08, 0.45, 0.14], gira: [-8, 0, 12], color: '#fff6dc' });
  p.caja({ tam: [0.03, 0.03, 0.012], en: [0.13, 0.5, 0.15], gira: [-8, 0, 12], color: '#d62f2f', funde: true });
  return p.fin();
});
