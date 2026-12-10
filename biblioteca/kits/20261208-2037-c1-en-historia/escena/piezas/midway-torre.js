// Torre de radio de celosía (10 m) con riostras al suelo, plataforma y parabólica. Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('midway_torre', { mundo: 'comun', desc: 'Torre de radio de celosía de 10 m, rayada de rojo y blanco, con parabólica, mástil con aisladores y cuatro riostras al suelo.', op: { alto: 10, base: 1.3, cima: 0.35 } }, (o) => {
  const p = new Pieza('midway_torre');
  const H = o.alto, B = o.base / 2, T = o.cima / 2;
  const w = (y) => B + (T - B) * (y / H);
  const patas = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let i = 0; i < 4; i++) {
    const [sx, sz] = patas[i];
    for (let k = 0; k < 5; k++) {
      const y0 = (k / 5) * H, y1 = ((k + 1) / 5) * H;
      p.tubo({ puntos: [[sx * w(y0), y0, sz * w(y0)], [sx * w(y1), y1, sz * w(y1)]], radio: 0.06, curva: false, lados: 6, color: k % 2 ? '#f4f1ea' : '#d9352b' });
    }
  }
  const N = 8;
  for (let k = 0; k < N; k++) {
    const y0 = (k / N) * H, y1 = ((k + 1) / N) * H;
    for (const s of [-1, 1]) {
      p.tubo({ puntos: [[-w(y0), y0, s * w(y0)], [w(y1), y1, s * w(y1)]], radio: 0.025, curva: false, lados: 4, color: '#8a8f99' });
      p.tubo({ puntos: [[w(y0), y0, s * w(y0)], [-w(y1), y1, s * w(y1)]], radio: 0.025, curva: false, lados: 4, color: '#8a8f99' });
      p.tubo({ puntos: [[s * w(y0), y0, -w(y0)], [s * w(y1), y1, w(y1)]], radio: 0.025, curva: false, lados: 4, color: '#8a8f99' });
    }
    p.caja({ tam: [2 * w(y1), 0.05, 0.05], en: [0, y1 - 0.025, w(y1)], color: '#8a8f99' });
    p.caja({ tam: [2 * w(y1), 0.05, 0.05], en: [0, y1 - 0.025, -w(y1)], color: '#8a8f99' });
  }
  // plataforma con barandilla y parabólica
  const yp = H * 0.78;
  p.caja({ tam: [1.3, 0.08, 1.3], en: [0, yp, 0], color: '#5a5f6a' });
  p.caja({ tam: [1.3, 0.04, 0.04], en: [0, yp + 0.8, 0.64], color: '#d9352b' });
  p.cilindro({ radio: 0.04, alto: 0.4, en: [0, yp + 0.08, 0.1], lados: 6, color: '#2b2f3c' });
  p.esfera({ radio: 0.62, achata: 0.35, media: true, en: [0, yp + 0.5, 0.45], gira: [75, 0, 0], lados: 18, color: '#e9ebf0', dobleCara: true });
  p.cilindro({ radio: 0.025, alto: 0.5, en: [0, yp + 0.5, 0.45], gira: [75, 0, 0], lados: 5, color: '#2b2f3c' });
  // mástil superior, travesaño con aisladores y luz de balizamiento
  p.cilindro({ radio: 0.05, alto: 2.2, en: [0, H, 0], lados: 6, color: '#d9352b' });
  p.caja({ tam: [1.6, 0.06, 0.06], en: [0, H + 1.5, 0], color: '#8a8f99' });
  for (const x of [-0.75, -0.25, 0.25, 0.75]) p.cilindro({ radio: 0.04, alto: 0.2, en: [x, H + 1.28, 0], lados: 6, color: '#f4f1ea' });
  p.esfera({ radio: 0.09, en: [0, H + 2.28, 0], lados: 8, emite: '#ff3a2a', fuerza: 1.2, tinta: false, sombra: false });
  // riostras
  for (const [sx, sz] of patas) {
    if (sz > 0) continue;   // solo riostras traseras: nada cruza por delante de los actores
    const az = -4.2;
    p.tubo({ puntos: [[sx * w(H * 0.62), H * 0.62, sz * w(H * 0.62)], [sx * 4.8, 0.05, az]], radio: 0.012, curva: false, lados: 4, color: '#3a3d46' });
    p.cilindro({ radio: 0.12, alto: 0.2, en: [sx * 4.8, 0, az], lados: 6, color: '#8a8a8a' });
    p.cilindro({ radio: 0.2, alto: 0.12, en: [sx * w(0), 0, sz * w(0)], lados: 6, color: '#8a8a8a' });
  }
  return p.fin();
});
