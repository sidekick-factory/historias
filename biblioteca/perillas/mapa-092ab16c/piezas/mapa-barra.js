// Plató «mapa»: la barra de arena sumergida (la cresta escondida bajo el agua) entre la costa y la isla, bajo el dique:
// una lengua clara de color arena-turquesa con su orla. Va en coordenadas del mundo del plató: ponla en [0, 0, 0].
import { Pieza, registrar } from '../motor/src/motor.js';
import { ORILLA, ISLA } from './mapa-comun.js';

function contorno(extra, z0, z1, n = 30) {
  const ancho = (z) => {
    const k = (z - z0) / (z1 - z0);   // 0 en la isla, 1 en la costa
    return 5.2 + 1.1 * Math.sin(z * 0.19) + 0.7 * Math.sin(z * 0.47 + 1) + 3.5 * Math.pow(1 - k, 3) + 3 * Math.pow(k, 4) + extra;
  };
  const der = [];
  for (let i = 0; i <= n; i++) { const z = z0 + ((z1 - z0) * i) / n; der.push([ancho(z), z]); }
  const izq = der.slice().reverse().map(([x, z]) => [-x * 0.93, z]);
  return [...der, ...izq].map(([x, z]) => [x, -z]);
}

registrar('mapa_barra', {
  mundo: 'naturaleza',
  desc: 'Barra de arena sumergida bajo el dique del mapa (arena vista a través del agua); en coordenadas del mundo del plató.',
  op: { color: '#e2dca6', orla: '#9fe2d2' },
}, (o) => {
  const p = new Pieza('mapa_barra', { tinta: 'suelo' });
  const z0 = ISLA.z + 10, z1 = ORILLA - 3;
  p.extrusion({ forma: contorno(1.6, z0, z1), fondo: 0.05, en: [0, 0.25, 0], gira: [-90, 0, 0], color: o.orla, tinta: false, sombra: false });
  p.extrusion({ forma: contorno(0, z0, z1), fondo: 0.05, en: [0, 0.3, 0], gira: [-90, 0, 0], color: o.color, tinta: false, sombra: false });
  return p.fin();
});
