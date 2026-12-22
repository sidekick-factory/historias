// Pieza «muelle_carcel»: edificio de piedra con un arco grande al frente (donde va la reja), dos ventanucos con barrotes,
// almenas bajas y tejadillo de teja. 8 × 4,6 m de alto × 8 de fondo. El frente (z = +0,4) mira a +Z; origen en el centro de la base
// del frente-fondo (el frente queda 4 m por delante del origen). `puerta`: x del arco respecto al centro (2,4 = a la derecha).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_carcel', {
  mundo: 'comun',
  desc: 'Edificio de piedra con arco para una reja, ventanucos con barrotes y almenas (8 × 4,6 × 8 m).',
  op: { ancho: 8, alto: 4.4, fondo: 8, puerta: 2.4, color: '#a79f94' },
}, (o) => {
  const p = new Pieza('muelle_carcel', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, D = o.fondo, zf = D / 2;
  const sill = tex.sillares({ color: o.color, filas: 5, columnas: 3, metros: 1.1 });
  const sillOsc = tex.sillares({ color: '#8b8378', filas: 5, columnas: 3, metros: 1.1 });
  const huecos = [{ x: o.puerta, y: 0, ancho: 2.7, alto: 3.0, arco: true }];
  for (const x of [-2.9, -0.9]) huecos.push({ x, y: 2.3, ancho: 0.8, alto: 1.0 });
  p.muro({ tam: [W, H, 0.4], huecos, en: [0, 0, zf - 0.2], textura: sill });
  p.caja({ tam: [W, H, D - 0.42], en: [0, 0, -0.21], textura: sillOsc });
  p.caja({ tam: [W - 0.4, H - 0.4, 0.02], en: [0, 0, zf - 0.41], color: '#3b4260', sombra: false, tinta: false });   // oscuro tras los huecos
  // barrotes de los ventanucos
  for (const x of [-2.9, -0.9]) for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.02, alto: 1.1, lados: 5, en: [x - 0.3 + i * 0.2, 2.25, zf - 0.1], color: '#2d303d' });
  // remate: cornisa y almenas
  p.caja({ tam: [W + 0.3, 0.3, D + 0.3], en: [0, H, 0], textura: sill });
  const n = 8;
  for (let i = 0; i < n; i++) p.caja({ tam: [W / n * 0.55, 0.5, 0.35], en: [-W / 2 + (i + 0.5) * (W / n), H + 0.3, zf + 0.05], textura: sill });
  // tejadillo de teja detrás de las almenas
  p.caja({ tam: [W - 0.4, 0.2, D - 1.2], en: [0, H + 0.3, -0.6], color: '#b8553a' });
  // escudo sobre el arco
  p.cilindro({ radio: 0.3, alto: 0.08, lados: 12, centro: true, en: [o.puerta, 3.85, zf + 0.02], gira: [90, 0, 0], color: '#f2c230' });
  p.caja({ tam: [0.28, 0.28, 0.06], centro: true, en: [o.puerta, 3.85, zf + 0.07], gira: [0, 0, 45], color: '#2456c8' });
  return p.fin();
});
