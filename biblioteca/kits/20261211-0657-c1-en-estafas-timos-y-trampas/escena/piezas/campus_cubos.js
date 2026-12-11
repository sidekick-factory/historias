// Escultura de bloques de colores apilados (juego de patio de campus). ~2,4 m de alto, 2,4 de ancho.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

registrar('campus_cubos', {
  mundo: 'comun',
  desc: 'Pila de cubos grandes de colores vivos (escultura de patio), 2,4 m.',
  op: { colores: ['#e23b3b', '#1fbfa5', '#ffd23f', '#4a7be8', '#ff4f9a'], semilla: 1 },
}, (o) => {
  const p = new Pieza('campus_cubos');
  const r = azar(o.semilla), c = o.colores;
  const lista = [[-0.6, 0, 0, 1.2, 0], [0.7, 0, 0.1, 1.0, 12], [0, 1.2, 0, 1.1, -10], [-0.9, 1.2, 0.1, 0.7, 20], [0.2, 2.3, 0, 0.8, 25]];
  lista.forEach(([x, y, z, s, g], i) => p.caja({ tam: [s, s, s], en: [x, y, z], gira: [0, g, 0], color: c[(i + Math.floor(r() * 2)) % c.length] }));
  return p.fin();
});
