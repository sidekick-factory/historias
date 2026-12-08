// Prolongación de la sala hacia la cámara (de z0 a z1): suelo, paredes laterales y techo, para que las cámaras que
// se alejan por el frente (+Z) sigan viendo cuarto y no el vacío. Mismas texturas que la sala del plató.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const T = (x) => (typeof x === 'string' ? { color: x } : { textura: tex[x.tipo]({ ...x, tipo: undefined }) });

registrar('guarida_extension', {
  mundo: 'comun',
  desc: 'Tramo de sala de z0 a z1 (suelo, dos paredes y techo) que continúa la sala de la guarida hacia la cámara.',
  op: {
    z0: 3.4, z1: 8, alto: 3.3, ancho: 7, grosor: 0.25,
    pared: '#4b3d9c', suelo: { tipo: 'tablones', color: '#8a6a9a' }, techo: '#2a2f6c', zocalo: '#8d5fd1',
  },
}, (o) => {
  const p = new Pieza('guarida_extension', { tinta: 'suelo' });
  const W = o.ancho, G = o.grosor, L = o.z1 - o.z0, zc = (o.z0 + o.z1) / 2;
  const zs = o.z0 + G / 2 + 0.005;   // la sala ya cubre suelo y techo hasta z0 + G/2
  const Ls = o.z1 - zs;
  p.plano({ suelo: true, tam: [W + G * 2, Ls], en: [0, 0, (zs + o.z1) / 2], ...T(o.suelo), sombra: false });
  p.plano({ suelo: true, tam: [W + G * 2, Ls], en: [0, o.alto, (zs + o.z1) / 2], gira: [180, 0, 0], ...T(o.techo), sombra: false });
  for (const s of [-1, 1]) {
    p.caja({ tam: [G, o.alto, L], en: [s * (W / 2 + G / 2), 0, zc], ...T(o.pared), sombra: false });
    p.caja({ tam: [0.05, 0.16, L], en: [s * (W / 2 - 0.02), 0, zc], ...T(o.zocalo), sombra: false, tinta: false });
  }
  return p.fin();
});
