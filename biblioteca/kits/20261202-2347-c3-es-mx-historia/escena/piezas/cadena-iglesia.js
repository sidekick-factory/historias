// Plató «cadena»: iglesia bizantina de cúpula (la silueta de la ciudad): cuerpo cuadrado, semicúpulas, tambor con
// ventanas y gran cúpula. `ancho` 14 m → ~17 m de alto. `luces: true` enciende las ventanas (noche). Mira a +Z.
//   ['cadena_iglesia', { en: [-50, 0.9, -80], ancho: 14, luces: true }]
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cadena_iglesia', { mundo: 'medieval', desc: 'Iglesia bizantina de gran cúpula (ancho 14 m; ~17 m de alto). luces: ventanas que brillan.', op: { ancho: 14, color: '#e8a98a', cupula: '#8ea2c8', oro: '#f2c230', luces: false } }, (o) => {
  const p = new Pieza('cadena_iglesia', { tinta: 'edificio' });
  const W = o.ancho, H1 = W * 0.42, t = tex.enlucido({ color: o.color });
  const ventana = o.luces ? { color: '#ffd98a', emite: '#ffc45e', fuerza: 1.6 } : { color: '#3b4a7a' };
  p.caja({ tam: [W, H1, W], textura: t });
  p.caja({ tam: [W + 0.4, 0.35, W + 0.4], en: [0, H1, 0], color: '#f3e2c8' });
  const H2 = H1 + 0.35, w2 = W * 0.62;
  p.caja({ tam: [w2, W * 0.16, w2], en: [0, H2, 0], textura: t });
  // semicúpulas delante y detrás
  for (const s of [1, -1]) p.esfera({ radio: w2 * 0.5, media: true, en: [0, H2 - 0.05, s * w2 * 0.5], lados: 18, color: o.cupula });
  const H3 = H2 + W * 0.16, rt = W * 0.27;
  p.cilindro({ radio: rt, alto: W * 0.1, en: [0, H3, 0], lados: 24, textura: t });
  const nv = 12;
  for (let i = 0; i < nv; i++) { const a = (i / nv) * Math.PI * 2; p.caja({ tam: [0.35, W * 0.06, 0.12], en: [Math.sin(a) * (rt + 0.02), H3 + W * 0.02, Math.cos(a) * (rt + 0.02)], gira: a * 57.2958, ...ventana }); }
  const H4 = H3 + W * 0.1;
  p.esfera({ radio: rt * 1.04, media: true, achata: 0.82, en: [0, H4, 0], lados: 26, color: o.cupula });
  p.esfera({ radio: 0.32, en: [0, H4 + rt * 0.85 + 0.25, 0], lados: 10, color: o.oro });
  p.caja({ tam: [0.12, 1.1, 0.12], en: [0, H4 + rt * 0.85 + 0.45, 0], color: o.oro });
  p.caja({ tam: [0.6, 0.12, 0.12], en: [0, H4 + rt * 0.85 + 1.15, 0], color: o.oro });
  // ventanas de arco en la fachada y contrafuertes en las esquinas
  for (const x of [-W * 0.3, 0, W * 0.3]) {
    p.caja({ tam: [1.1, 2.2, 0.1], en: [x, H1 * 0.4, W / 2 + 0.01], ...ventana });
    p.cilindro({ radio: 0.55, alto: 0.1, arco: 180, centro: true, en: [x, H1 * 0.4 + 2.2, W / 2 + 0.01], gira: [90, 0, 0], ...ventana });
  }
  p.caja({ tam: [2.4, 3.4, 0.2], en: [0, 0, W / 2 + 0.02], color: '#5a3a22' });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.9, alto: H1 + 1.4, en: [sx * W / 2, 0, sz * W / 2], lados: 12, textura: t });
    p.esfera({ radio: 0.95, media: true, en: [sx * W / 2, H1 + 1.4, sz * W / 2], lados: 12, color: o.cupula });
  }
  return p.fin();
});
