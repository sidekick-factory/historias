// Grúa de muelle de madera con pescante (jib) hacia −X y una red con bloques de hielo colgando.
// partes.red (el cuelgue), partes.pescante. Se mece muy poco sola.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('muelle_grua', {
  mundo: 'comun',
  desc: 'Grúa de madera de 6 m: mástil, tornapuntas, pescante de 4,5 m hacia −X (gíralo para apuntar al barco) y red con 2 bloques de hielo colgando de la polea. partes.red.',
  op: { alto: 6, largo: 4.5, color: '#8a5a33', hielo: true },
}, (o) => {
  const p = new Pieza('muelle_grua', { tinta: 'edificio' });
  const mad = tex.madera({ color: o.color });
  p.caja({ tam: [1.1, 0.35, 1.1], en: [0, 0, 0], color: '#6e6a7a' });
  p.caja({ tam: [0.34, o.alto, 0.34], en: [0, 0.2, 0], textura: mad });
  // tornapuntas
  p.caja({ tam: [0.18, 2.9, 0.18], centro: true, en: [-0.9, 1.9, 0], gira: [0, 0, -32], textura: mad });
  p.caja({ tam: [0.18, 2.9, 0.18], centro: true, en: [0, 1.9, -0.9], gira: [32, 0, 0], textura: mad });
  const pes = p.parte('pescante', { en: [0, o.alto, 0] });
  pes.caja({ tam: [o.largo, 0.24, 0.26], en: [-o.largo / 2 + 0.2, 0, 0], centro: true, textura: mad });
  // viento: tirante del pescante a lo alto del mástil
  pes.tubo({ puntos: [[0.0, 0.9, 0], [-o.largo * 0.5, 0.45, 0], [-o.largo + 0.2, 0.1, 0]], radio: 0.03, color: '#2f2a28' });
  pes.caja({ tam: [0.12, 0.9, 0.12], en: [0, 0.1, 0], centro: false, color: '#5a3d26' });
  pes.cilindro({ radio: 0.2, alto: 0.12, lados: 12, gira: [90, 0, 0], centro: true, en: [-o.largo + 0.3, -0.25, 0], color: '#2f3442' });
  const red = p.parte('red', { en: [-o.largo + 0.3, o.alto - 0.25, 0] });
  red.tubo({ puntos: [[0, 0, 0], [0, -1.6, 0]], radio: 0.025, color: '#c9a469' });
  red.cilindro({ radio: 0.08, alto: 0.1, lados: 8, en: [0, -1.7, 0], color: '#2f3442' });
  red.esfera({ radio: 0.38, achata: 0.55, en: [0, -2.42, 0], color: '#c9a469', lados: 10 });
  if (o.hielo) for (const [x, z] of [[-0.18, 0.06], [0.2, -0.05]]) {
    red.caja({ tam: [0.44, 0.38, 0.4], en: [x, -2.38, z], color: '#9fe0ff', emite: '#cfefff', fuerza: 0.32, plana: true });
  }
  for (const s of [-1, 1]) red.tubo({ puntos: [[0, -1.72, 0], [s * 0.3, -2.1, 0.1], [s * 0.42, -2.42, 0.12]], radio: 0.018, color: '#a98450' });
  p.anima((t, g) => { g.userData.partes.red.rotation.z = Math.sin(t * 0.9) * 0.04; g.userData.partes.red.rotation.x = Math.sin(t * 0.7 + 1) * 0.03; });
  return p.fin();
});
