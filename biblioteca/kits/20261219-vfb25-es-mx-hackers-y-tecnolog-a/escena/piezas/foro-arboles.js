// Árboles de Roma: pino piñonero (copa en sombrilla) y ciprés (huso oscuro).
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('foro_pino', { mundo: 'antiguo', desc: 'Pino piñonero romano de copa plana (alto 9 m por defecto).', op: { alto: 9, color: '#3f9a4a', tronco: '#9a5a36', semilla: 1 } }, (o) => {
  const p = new Pieza('foro_pino');
  const h = o.alto, k = h / 9;
  p.cilindro({ radio: 0.34 * k, radio2: 0.2 * k, alto: h * 0.78, en: [0, 0, 0], lados: 8, color: o.tronco });
  p.cilindro({ radio: 0.14 * k, radio2: 0.09 * k, alto: h * 0.3, en: [0.1, h * 0.55, 0], gira: [0, 0, -38], lados: 6, color: o.tronco });
  const y = h * 0.8;
  for (const [x, z, r, dy] of [[0, 0, 3.0, 0], [1.9, 0.5, 2.2, -0.3], [-1.8, -0.4, 2.3, -0.2], [0.4, 1.7, 1.9, -0.4], [-0.5, -1.8, 1.9, -0.3]]) {
    p.esfera({ radio: r * k, achata: 0.42, en: [x * k, y + dy * k, z * k], color: tono(o.color, 1 + ((x * 7 + z * 3) % 5) * 0.03), lados: 12 });
  }
  return p.fin();
});

registrar('foro_cipres', { mundo: 'antiguo', desc: 'Ciprés alto y estrecho (8 m por defecto).', op: { alto: 8, color: '#2c7a45' } }, (o) => {
  const p = new Pieza('foro_cipres');
  const h = o.alto;
  p.cilindro({ radio: 0.14, alto: 0.7, lados: 6, color: '#6e4a2c' });
  p.torno({ perfil: [[0.01, 0.4], [0.65 * h / 8, 0.9], [0.8 * h / 8, h * 0.33], [0.6 * h / 8, h * 0.7], [0.25 * h / 8, h * 0.93], [0.01, h]], lados: 10, color: o.color });
  p.torno({ perfil: [[0.01, h * 0.25], [0.4 * h / 8, h * 0.45], [0.3 * h / 8, h * 0.75]], lados: 8, en: [0.2, 0, 0.15], color: tono(o.color, 1.15) });
  return p.fin();
});
