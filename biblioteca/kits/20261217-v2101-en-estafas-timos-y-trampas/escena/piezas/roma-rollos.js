// Pieza de roma: haz de rollos de papiro tumbados sobre una mesa (y = tablero), a lo largo de X. `en` = centro de la base. Opciones: n 5, largo 0.5.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('roma_rollos', { mundo: 'comun', desc: 'Montón de rollos de papiro con cintas de colores para mesas (0,5 m de largo, 0,2 de alto).',
  op: { n: 5, largo: 0.5 } }, (o) => {
  const p = new Pieza('roma_rollos');
  const cintas = ['#c0392b', '#e5ac2f', '#2f7f8f', '#d9692a'];
  for (let i = 0; i < o.n; i++) {
    const fila = i < 3 ? 0 : 1, k = fila ? i - 3 : i;
    const z = fila ? (k - 0.5) * 0.105 : (k - 1) * 0.105, y = fila ? 0.15 : 0.052, x = (i % 2 ? 0.02 : -0.02);
    p.cilindro({ radio: 0.05, alto: o.largo, centro: true, en: [x, y, z], gira: [0, 0, 90], color: '#ead6a2', lados: 12 });
    p.cilindro({ radio: 0.056, alto: 0.05, centro: true, en: [x + 0.08, y, z], gira: [0, 0, 90], color: cintas[i % 4], lados: 12 });
    p.cilindro({ radio: 0.03, alto: 0.04, centro: true, en: [x + o.largo / 2 + 0.01, y, z], gira: [0, 0, 90], color: '#7a4a24', lados: 8 });
  }
  return p.fin();
});
