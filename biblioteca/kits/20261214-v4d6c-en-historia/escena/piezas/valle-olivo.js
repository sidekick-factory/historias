// Piezas del valle del Falerno: olivo retorcido (copa gris-verde plateada) y ciprés mediterráneo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('valle_olivo', { mundo: 'comun', desc: 'Olivo retorcido de 3,5 m: tronco curvo y copa de bolas verde plateado.', op: { alto: 3.5, color: '#7fa65a', tronco: '#7a5a3c', semilla: 1 } }, (o) => {
  const p = new Pieza('valle_olivo');
  const k = o.alto / 3.5, s = o.semilla;
  const dx = Math.sin(s * 2.1) * 0.35 * k, dz = Math.cos(s * 1.7) * 0.25 * k;
  p.tubo({ puntos: [[0, 0, 0], [0.18 * k, 0.8 * k, 0.05 * k], [-0.12 * k + dx * 0.4, 1.5 * k, dz * 0.4], [dx, 2.2 * k, dz]], radio: 0.2 * k, radio2: 0.1 * k, curva: true, lados: 8, color: o.tronco });
  p.tubo({ puntos: [[0.15 * k, 0.9 * k, 0.05 * k], [0.6 * k, 1.7 * k, 0.2 * k], [0.95 * k, 2.2 * k, 0.2 * k]], radio: 0.08 * k, curva: true, lados: 6, color: o.tronco, funde: true });
  const bolas = [[0, 2.6, 0, 1.15], [0.9, 2.3, 0.2, 0.85], [-0.8, 2.4, -0.2, 0.9], [0.2, 3.1, -0.3, 0.75], [-0.2, 2.2, 0.6, 0.7], [1.2, 2.6, -0.2, 0.55]];
  bolas.forEach(([x, y, z, r], i) => p.esfera({ radio: r * k, en: [x * k + dx, y * k, z * k + dz], escala: [1.15, 0.8, 1], lados: 10, color: i % 2 ? '#9cba6c' : o.color }));
  return p.fin();
});

registrar('valle_cipres', { mundo: 'comun', desc: 'Ciprés alto y estrecho (6 m) de copa oscura en llama.', op: { alto: 6, color: '#2f7a46' } }, (o) => {
  const p = new Pieza('valle_cipres');
  p.cilindro({ radio: 0.12, alto: 0.7, en: [0, 0, 0], lados: 6, color: '#6b4a30' });
  p.esfera({ radio: 1, en: [0, o.alto * 0.5, 0], escala: [0.42, o.alto * 0.5, 0.42], lados: 10, color: o.color });
  p.esfera({ radio: 1, en: [0.05, o.alto * 0.34, 0.05], escala: [0.55, o.alto * 0.3, 0.5], lados: 10, color: '#3c9556', funde: true });
  return p.fin();
});
