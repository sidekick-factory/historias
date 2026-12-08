// Plató «colina»: el terreno de la colina de Gálata visto de perfil desde +Z (a lo largo de X).
//   agua (x < -24) · orilla llana de tierra (x -24..-15, y = 0) · ladera (x -15..-4) · cresta (x -4..4, y = 5) ·
//   ladera (x 4..15) · agua (x > 15). Hacia el fondo (z < -18) se hunde en el agua; hacia cámara cae de z = 4,6 a 12,5 y se hunde en el agua hacia z = 15.
// Exporta `alto(x, z)` (la y del terreno) y `angulo(x)` (la pendiente en grados, + = sube hacia +X) para colocar cosas.
import { Pieza, registrar, tex, THREE } from '../motor/src/motor.js';

const S = 5 / 11;            // pendiente de las laderas
const W = 1.2;               // medio ancho del redondeo de las esquinas
function lineal(x) {
  if (x < -24) return -Math.min(1.4, (-24 - x) * 0.75);
  if (x < -15) return 0;
  if (x < -4) return (x + 15) * S;
  if (x <= 4) return 5;
  if (x < 15) return (15 - x) * S;
  return -Math.min(1.4, (x - 15) * 0.75);
}
/** Perfil suavizado (media de la línea quebrada en ±W: las esquinas quedan redondas). */
export function perfil(x) {
  const n = 16; let s = 0;
  for (let i = 0; i <= n; i++) s += lineal(x - W + (2 * W * i) / n) * (i === 0 || i === n ? 0.5 : 1);
  return s / n;
}
const suave = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Altura del terreno en (x, z). */
export function alto(x, z = 0) {
  const p = perfil(x);
  const fz = 1 - suave(4.6, 12.5, z);                 // hacia cámara la loma cae enseguida (se ve de perfil)
  const atras = 7 * suave(-17, -28, z);               // por detrás se hunde en el agua
  const delante = 1.6 * suave(12, 17, z);             // y por delante también: la colina queda entre las aguas
  return (p > 0 ? p * fz : p) - atras - delante;
}
/** Pendiente del perfil en x (grados; positivo = sube hacia +X). */
export function angulo(x) { return (Math.atan2(perfil(x + 0.05) - perfil(x - 0.05), 0.1) * 180) / Math.PI; }

function rejilla(xs, zs, f) {
  const nx = xs.length, nz = zs.length;
  const pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, x = xs[i], z = zs[j];
    pos[k * 3] = x; pos[k * 3 + 1] = f(x, z); pos[k * 3 + 2] = z; uv[k * 2] = x; uv[k * 2 + 1] = -z;
  }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function pasos(tramos) { // [[desde, hasta, paso], ...] → lista de valores sin repetir
  const v = []; for (const [a, b, s] of tramos) for (let x = a; x < b - 1e-6; x += s) v.push(+x.toFixed(4));
  v.push(tramos[tramos.length - 1][1]); return v;
}

registrar('colina-loma', { mundo: 'naturaleza', desc: 'Terreno de la colina de Gálata (perfil a lo largo de X; cresta a y = 5 entre x -4 y 4; orilla de tierra en x -24..-15). Sin tinta.', op: { hierba: '#55b03a', tierra: '#d0a066' } }, (o) => {
  const p = new Pieza('colina-loma', { tinta: 'suelo' });
  const zs = pasos([[-40, -30, 3], [-30, 26, 0.8], [26, 80, 4]]);
  // la orilla de tierra (y su caída al agua) y el resto de hierba, con la costura en x = -15
  const xsT = pasos([[-70, -30, 3], [-30, -15, 0.5]]);
  const xsH = pasos([[-15, 20, 0.5], [20, 80, 3]]);
  p._mete(rejilla(xsT, zs, alto), { textura: tex.tierra({ color: o.tierra, metros: 3.5, semilla: 3 }), tinta: false, sombra: false }, false);
  p._mete(rejilla(xsH, zs, alto), { textura: tex.hierba({ color: o.hierba, metros: 4 }), tinta: false, sombra: false }, false);
  return p.fin();
});
