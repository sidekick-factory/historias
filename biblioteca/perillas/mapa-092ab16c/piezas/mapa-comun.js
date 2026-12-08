// Plató «mapa»: medidas compartidas por sus piezas (no registra nada).
// Coordenadas del MUNDO del plató: costa en +Z (orilla en z = 40), isla en −Z (centro en z = −40), dique a lo largo de x = 0.
import { util } from '../motor/src/motor.js';

export const ORILLA = 40;                 // z de la orilla de la costa
export const ISLA = { x: 0, z: -40, rx: 17, rz: 13.5, alto: 1.2 };   // elipse de la isla (su suelo a y = alto)
export const DIQUE = { desde: 40.5, hasta: -26.2, ancho: 4, alto: 1.0 };

// Contorno de la isla (en coordenadas locales de la isla), irregular pero fijo.
export function contornoIsla(k = 1, n = 26) {
  const r = util.azar(11), pts = [];
  const ruido = []; for (let i = 0; i < n; i++) ruido.push(r.entre(0.9, 1.08));
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const q = (ruido[i] + ruido[(i + 1) % n] + ruido[(i + n - 1) % n]) / 3;
    pts.push([Math.cos(a) * ISLA.rx * q * k, Math.sin(a) * ISLA.rz * q * k]);
  }
  return pts;   // [x, z] locales
}

/** ¿El punto (x, z) del mundo cae dentro de la isla agrandada k veces? */
export function enIsla(x, z, k = 1) {
  const dx = (x - ISLA.x) / (ISLA.rx * k), dz = (z - ISLA.z) / (ISLA.rz * k);
  return dx * dx + dz * dz < 1;
}

/** Medio ancho de la zona de calma (sombra de las olas) a la altura z del mundo; 0 fuera de ella. */
export function anchoCalma(z) {
  const z0 = ISLA.z + 6, z1 = 20;          // de detrás de la isla hasta casi la mitad del dique
  if (z < z0 || z > z1) return 0;
  const k = (z - z0) / (z1 - z0);
  return 15.5 * Math.pow(1 - k, 0.75) + 1.5 * (1 - k);
}

/** Medio ancho del istmo de hoy (arena que llena el mar a los dos lados del dique) a la altura z del mundo. */
export function anchoIstmo(z) {
  if (z <= ISLA.z + 6) return 17;
  const k = Math.min(1, (z - (ISLA.z + 6)) / (ORILLA + 6 - (ISLA.z + 6)));
  return 17 + 4 * Math.sin(k * Math.PI * 0.5) + 38 * Math.pow(k, 2.2);
}

/** Casitas de la ciudad antigua, en coordenadas LOCALES de la isla: [x, z, ancho, fondo, alto, giro]. */
export function casasIsla() {
  const r = util.azar(23), casas = [];
  const libre = (x, z) => {
    if (((x / (ISLA.rx * 0.8)) ** 2 + (z / (ISLA.rz * 0.76)) ** 2) > 1) return false;
    if (Math.abs(x + 4) < 4.2 && Math.abs(z + 3.5) < 4.2) return false;   // templo
    if (Math.abs(x) < 2.2 && z > 4) return false;                          // calle de la puerta del dique
    if (Math.abs(x - 5) < 2.4 && Math.abs(z - 2) < 2.4) return false;      // plaza
    return casas.every((c) => Math.hypot(c[0] - x, c[1] - z) > 3.7);
  };
  for (let i = 0; i < 600 && casas.length < 30; i++) {
    const x = r.entre(-15, 15), z = r.entre(-12, 12);
    if (libre(x, z)) casas.push([x, z, r.entre(1.9, 2.6), r.entre(1.9, 2.6), r.entre(1.3, 2.4), r.elige([0, 0, 8, -8])]);
  }
  return casas;
}
