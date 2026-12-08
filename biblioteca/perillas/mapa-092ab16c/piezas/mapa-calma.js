// Plató «mapa»: la zona de calma detrás de la isla (la sombra de las olas): una mancha de agua turquesa clara y lisa,
// ancha al pie de la isla y afilada hacia la costa. Va en coordenadas del mundo del plató: ponla en [0, 0, 0].
import { Pieza, registrar } from '../motor/src/motor.js';
import { anchoCalma, ISLA } from './mapa-comun.js';

export function contornoCalma(k, z0 = ISLA.z + 6, z1 = 20, n = 24) {
  const der = [];
  for (let i = 0; i <= n; i++) { const z = z0 + ((z1 - z0) * i) / n; der.push([Math.max(0.3, anchoCalma(z) * k), z]); }
  const izq = der.slice().reverse().map(([x, z]) => [-x, z]);
  return [...der, ...izq].map(([x, z]) => [x, -z]);   // forma tumbada (gira -90 en X)
}

registrar('mapa_calma', {
  mundo: 'naturaleza',
  desc: 'Mancha de agua en calma (turquesa clara, lisa) detrás de la isla del mapa; en coordenadas del mundo del plató.',
  op: { color: '#46c2dc', color2: '#6fd9de', color3: '#a6efe2' },
}, (o) => {
  const p = new Pieza('mapa_calma', { tinta: 'suelo' });
  const capas = [[1.0, o.color, 0.1], [0.74, o.color2, 0.15], [0.45, o.color3, 0.2]];
  for (const [k, c, y] of capas) p.extrusion({ forma: contornoCalma(k), fondo: 0.05, en: [0, y, 0], gira: [-90, 0, 0], color: c, tinta: false, sombra: false });
  return p.fin();
});
