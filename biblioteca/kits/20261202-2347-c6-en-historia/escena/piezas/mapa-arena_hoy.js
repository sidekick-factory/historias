// Plató «mapa»: el istmo de hoy, la arena que ha llenado el mar a los dos lados del dique, de la costa a la isla.
// En coordenadas del mundo del plató: ponla en [0, 0, 0] (el eje del dique es x = 0). Para que CREZCA desde el dique hacia
// los lados basta con su escala en X: `piezas.arena_hoy.scale.x = k` (de 0,05 a 1).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { anchoIstmo, ISLA } from './mapa-comun.js';

function contorno(extra, z0, z1, n = 36) {
  const der = [];
  for (let i = 0; i <= n; i++) {
    const z = z0 + ((z1 - z0) * i) / n;
    der.push([anchoIstmo(z) + extra + 0.9 * Math.sin(z * 0.23) + 0.5 * Math.sin(z * 0.61 + 2), z]);
  }
  const izq = der.slice().reverse().map(([x, z]) => [-x * 0.96, z]);
  return [...der, ...izq].map(([x, z]) => [x, -z]);
}

registrar('mapa_arena_hoy', {
  mundo: 'naturaleza',
  desc: 'Istmo de arena de hoy entre la costa y la isla del mapa (escálalo en X para que crezca); en coordenadas del mundo del plató.',
  op: { color: '#f0d58c', humeda: '#e2c98a', espuma: '#f4fbff' },
}, (o) => {
  const p = new Pieza('mapa_arena_hoy', { tinta: 'suelo' });
  const z0 = ISLA.z - 2, z1 = 54;
  p.extrusion({ forma: contorno(2.4, z0 - 1, z1), fondo: 0.06, en: [0, 0.3, 0], gira: [-90, 0, 0], color: o.espuma, emite: '#ffffff', fuerza: 0.2, tinta: false, sombra: false });
  p.extrusion({ forma: contorno(1.1, z0 - 0.5, z1), fondo: 0.06, en: [0, 0.35, 0], gira: [-90, 0, 0], color: o.humeda, tinta: false, sombra: false });
  p.extrusion({ forma: contorno(0, z0, z1), fondo: 0.06, en: [0, 0.4, 0], gira: [-90, 0, 0], textura: tex.tierra({ color: o.color, metros: 5, piedras: 12, semilla: 4 }), tinta: false, sombra: false });
  return p.fin();
});
