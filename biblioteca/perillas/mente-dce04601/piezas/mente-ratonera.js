// Ratonera gigante (2,6 x 1,3 m) con el arco de alambre que salta. Se ve de frente desde +Z; el arco gira en Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('mente_ratonera', {
  mundo: 'comun',
  desc: 'Ratonera gigante de madera (2,6 x 1,3 m) con muelle y arco de alambre. partes.arco: rotation.z = -0,56 armada; -PI = disparada (cae sobre el lado derecho). partes.gatillo es la chapa del cebo.',
  op: { largo: 2.6, fondo: 1.3, color: '#c98a45', alambre: '#c9d0e0', armada: 32 },
}, (o) => {
  const p = new Pieza('mente_ratonera');
  const L = o.largo, F = o.fondo, hb = 0.12;
  const madera = tex.tablones({ color: o.color });
  p.caja({ tam: [L, hb, F], en: [0, 0, 0], textura: madera });
  // zócalo oscuro y tornillos
  p.caja({ tam: [L + 0.06, 0.03, F + 0.06], en: [0, 0, 0], color: tono(o.color, 0.6) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.cilindro({ radio: 0.035, alto: 0.02, lados: 8, en: [sx * (L / 2 - 0.12), hb, sz * (F / 2 - 0.12)], color: '#4a4658' });
  // bisagra: dos soportes y el eje, en x = 0,2
  const hx = 0.2, hy = 0.2;
  for (const sz of [-1, 1]) p.caja({ tam: [0.1, 0.16, 0.08], en: [hx, hb, sz * 0.62], color: '#5b6275' });
  p.cilindro({ radio: 0.03, alto: 1.3, lados: 8, en: [hx, hy, 0], gira: [90, 0, 0], centro: true, color: tono(o.alambre, 0.8) });
  // muelles: espiral a cada lado de la bisagra
  for (const sz of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 26; i++) { const a = (i / 26) * Math.PI * 6; pts.push([hx + Math.cos(a) * 0.1, hy + Math.sin(a) * 0.1, sz * (0.34 + (i / 26) * 0.18)]); }
    p.tubo({ puntos: pts, radio: 0.016, lados: 5, curva: true, color: '#e0b84a' });
  }
  // chapa del gatillo y barra de sujeción
  const g = p.parte('gatillo', { en: [-0.45, hb, 0] });
  g.caja({ tam: [0.62, 0.025, 0.46], en: [0, 0, 0], color: '#6f7a8c' });
  g.caja({ tam: [0.06, 0.03, 0.46], en: [0.34, 0, 0], color: '#4a4658' });
  p.cilindro({ radio: 0.022, alto: 0.78, lados: 6, en: [-L / 2 + 0.28, hb, 0], color: '#6f7a8c' });
  p.esfera({ radio: 0.04, en: [-L / 2 + 0.28, hb + 0.78, 0], color: '#6f7a8c', lados: 8 });
  // el arco de alambre: articulado en la bisagra, armado levantado (rotation.z negativa = sube la punta)
  const a = p.parte('arco', { en: [hx, hy, 0], gira: [0, 0, -o.armada] });
  const R = 0.035, A = 1.1, Z = 0.55;
  for (const sz of [-1, 1]) {
    a.cilindro({ radio: R, alto: A, lados: 8, en: [-A / 2, 0, sz * Z], gira: [0, 0, 90], centro: true, color: o.alambre });
    a.esfera({ radio: R * 1.5, en: [0, 0, sz * Z], color: o.alambre, lados: 8, funde: true });
    a.esfera({ radio: R * 1.5, en: [-A, 0, sz * Z], color: o.alambre, lados: 8, funde: true });
  }
  a.cilindro({ radio: R, alto: Z * 2, lados: 8, en: [-A, 0, 0], gira: [90, 0, 0], centro: true, color: o.alambre, funde: true });
  a.cilindro({ radio: R, alto: Z * 2, lados: 8, en: [0, 0, 0], gira: [90, 0, 0], centro: true, color: o.alambre, funde: true });
  return p.fin();
});
