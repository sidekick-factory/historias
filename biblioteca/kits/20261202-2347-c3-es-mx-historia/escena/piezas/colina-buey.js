// Plató «colina»: yunta de bueyes de dibujos con su yugo (dos bueyes lado a lado, en z = ±0,55), tirando hacia +X.
//   ['colina-buey', { en, gira, id, n: 2, anda: 0.9 }]   n: 1 = un buey suelto (sin yugo).
//   Cada buey mide ~2,6 m de largo y 1,6 m hasta la cruz. Las patas son partes (b0_pata0…b0_pata3, b1_pata0…) y se mueven
//   solas si `anda` > 0 (pasos por segundo; 0 = quietos). La cabeza de cada uno (b0_cabeza, b1_cabeza) cabecea al tirar.
//   El tiro (donde se ata la cuerda) queda en el centro del yugo: [0.62, 1.5, 0] respecto a la pieza (export TIRO).
import { Pieza, registrar, tex } from '../motor/src/motor.js';

export const TIRO = [0.62, 1.5, 0];
const MADERA = '#8a5a33';

function buey(p, nombre, z, color, mancha, fase, anda) {
  // cuerpo y giba
  p.esfera({ radio: 1, en: [0, 1.08, z], escala: [0.98, 0.5, 0.42], lados: 18, color });
  p.esfera({ radio: 0.36, en: [0.52, 1.38, z], escala: [1, 0.85, 0.95], lados: 12, color, funde: true });
  p.esfera({ radio: 0.4, en: [-0.62, 1.12, z], escala: [1, 1.05, 1.0], lados: 12, color, funde: true });
  // manchas claras en los dos costados y la tripa
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.26, en: [-0.2, 1.14, z + s * 0.36], escala: [1.3, 0.9, 0.35], lados: 10, color: mancha, funde: true });
    p.esfera({ radio: 0.17, en: [0.32, 0.95, z + s * 0.35], escala: [1.2, 0.9, 0.35], lados: 10, color: mancha, funde: true });
  }
  // cuello y cabeza
  const cab = p.parte(nombre + '_cabeza', { en: [0.85, 1.28, z] });
  cab.esfera({ radio: 0.3, en: [0.05, 0.02, 0], escala: [1.15, 0.95, 0.9], lados: 12, color });
  cab.esfera({ radio: 0.3, en: [0.42, -0.06, 0], escala: [1.05, 0.9, 0.82], lados: 12, color, funde: true });
  cab.esfera({ radio: 0.2, en: [0.68, -0.14, 0], escala: [0.9, 0.85, 1.05], lados: 12, color: '#f2a990' });
  for (const s of [-1, 1]) {
    cab.esfera({ radio: 0.04, en: [0.84, -0.12, s * 0.08], lados: 6, color: '#3a1e1e', funde: true });
    // ojos (blanco y pupila) a los dos lados
    cab.esfera({ radio: 0.075, en: [0.46, 0.09, s * 0.2], lados: 10, color: '#ffffff' });
    cab.esfera({ radio: 0.042, en: [0.5, 0.09, s * 0.255], lados: 8, color: '#15101a', funde: true });
    // orejas y cuernos
    cab.esfera({ radio: 0.13, en: [0.2, 0.12, s * 0.33], escala: [0.6, 0.35, 1], gira: [s * 20, 0, 0], lados: 8, color: mancha });
    cab.tubo({ puntos: [[0.3, 0.2, s * 0.14], [0.28, 0.33, s * 0.33], [0.42, 0.5, s * 0.42], [0.58, 0.58, s * 0.36]], radio: 0.045, lados: 6, color: '#f6ecd2' });
  }
  // patas (pivote en la cadera / el hombro)
  const patas = [[0.6, 0.2], [0.6, -0.2], [-0.62, 0.2], [-0.62, -0.2]];
  patas.forEach(([x, dz], i) => {
    const pa = p.parte(`${nombre}_pata${i}`, { en: [x, 0.9, z + dz] });
    pa.cilindro({ radio: 0.11, radio2: 0.13, alto: 0.84, en: [0, -0.84, 0], lados: 8, color });
    pa.cilindro({ radio: 0.12, alto: 0.12, en: [0, -0.9, 0], lados: 8, color: '#2c1f24', funde: true });
  });
  // rabo con su borla
  p.tubo({ puntos: [[-0.95, 1.38, z], [-1.08, 1.1, z], [-1.06, 0.72, z]], radio: 0.03, lados: 5, color });
  p.esfera({ radio: 0.08, en: [-1.06, 0.66, z], escala: [0.8, 1.3, 0.8], lados: 8, color: '#2c1f24', funde: true });
  return patas.map((_, i) => `${nombre}_pata${i}`);
}

registrar('colina-buey', { mundo: 'medieval', desc: 'Yunta de dos bueyes de dibujos con yugo (o un buey con n: 1), tirando hacia +X. Patas en partes (b0_pata0..3, b1_pata0..3) que andan solas con `anda`; cabezas b0_cabeza, b1_cabeza.', op: { n: 2, anda: 0.9, color: '#c8692c', color2: '#e8a04e', mancha: '#fff3dc', yugo: MADERA, fase: 0 } }, (o) => {
  const p = new Pieza('colina-buey');
  const zs = o.n >= 2 ? [0.55, -0.55] : [0];
  const patas = [], cabezas = [];
  zs.forEach((z, i) => { patas.push(...buey(p, 'b' + i, z, i ? o.color2 : o.color, o.mancha, i * 0.5, o.anda)); cabezas.push('b' + i + '_cabeza'); });
  if (o.n >= 2) {
    // yugo: viga sobre los cuellos, con sus collares, y la argolla del tiro en el centro
    p.cilindro({ radio: 0.08, alto: 1.75, centro: true, en: [0.62, 1.62, 0], gira: [90, 0, 0], lados: 8, textura: tex.madera({ color: o.yugo, metros: 1 }) });
    for (const z of zs) p.tubo({ puntos: [[0.55, 1.62, z - 0.26], [0.58, 1.2, z - 0.24], [0.62, 1.05, z], [0.58, 1.2, z + 0.24], [0.55, 1.62, z + 0.26]], radio: 0.035, lados: 6, color: tono(o.yugo) });
    p.cilindro({ radio: 0.1, alto: 0.03, centro: true, en: [TIRO[0], TIRO[1], 0], gira: [0, 0, 90], lados: 10, color: '#4a4a60' });
  }
  if (o.anda > 0) {
    p.anima((t, g) => {
      const w = (t + o.fase) * Math.PI * 2 * o.anda;
      patas.forEach((n, k) => {
        const i = k % 4, b = Math.floor(k / 4);
        const ph = (i === 0 || i === 3 ? 0 : Math.PI) + b * 1.3;
        g.userData.partes[n].rotation.z = 0.32 * Math.sin(w + ph);
      });
      cabezas.forEach((n, b) => { g.userData.partes[n].rotation.z = -0.08 + 0.07 * Math.sin(w * 2 + b); });
    });
  }
  return p.fin();
});

function tono(c) { return c === MADERA ? '#5e3a20' : c; }
