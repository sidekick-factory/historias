// Montoncito de regalos envueltos con moño. `en` = suelo. Opciones: escala (normal 0,9 m de ancho), colores, semilla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fiesta_regalos', { mundo: 'comun', desc: 'Tres regalos envueltos con cinta y moño, apilados (0,9 m de ancho, 0,85 de alto).',
  op: { colores: ['#e03a4f', '#2ec4b6', '#ffb800'], cintas: ['#ffd23f', '#ffffff', '#7b2ff7'] } }, (o) => {
  const p = new Pieza('fiesta_regalos');
  const caja = (x, y, z, s, i) => {
    const c = o.colores[i % 3], k = o.cintas[i % 3];
    p.caja({ tam: [s, s * 0.85, s], en: [x, y, z], color: c });
    p.caja({ tam: [s * 0.16, s * 0.85 + 0.01, s + 0.01], en: [x, y, z], color: k, funde: false });
    p.caja({ tam: [s + 0.01, s * 0.85 + 0.01, s * 0.16], en: [x, y, z], color: k, funde: true });
    p.esfera({ radio: s * 0.13, lados: 8, achata: 0.7, en: [x - s * 0.1, y + s * 0.85 + 0.03, z], escala: [1.3, 1, 0.8], color: k });
    p.esfera({ radio: s * 0.13, lados: 8, achata: 0.7, en: [x + s * 0.1, y + s * 0.85 + 0.03, z], escala: [1.3, 1, 0.8], color: k, funde: true });
  };
  caja(0, 0, 0, 0.55, 0); caja(0.56, 0, 0.08, 0.38, 1); caja(0.02, 0.47, 0, 0.34, 2);
  return p.fin();
});
