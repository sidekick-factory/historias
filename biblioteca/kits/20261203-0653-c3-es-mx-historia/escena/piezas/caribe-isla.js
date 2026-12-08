// Isla lejana con palmeras y un cono verde detrás (para el fondo del plano 1). Origen: centro de la isla, al nivel del mar.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
const { azar, tono } = util;

registrar('caribe_isla', { mundo: 'comun', desc: 'Isla tropical (radio 15 m): arena, colina verde, volcán de fondo y `palmas` palmeras de `altoPalma` m. Se pone lejos (z de -25 a -60).', op: { radio: 15, semilla: 3, color: '#4cbf4f', palmas: 9, altoPalma: 11 } }, (o) => {
  const p = new Pieza('caribe_isla');
  const R = o.radio, r = azar(o.semilla);
  p.esfera({ radio: R * 1.12, en: [0, -0.3, 0], escala: [1, 0.07, 0.62], media: true, lados: 26, color: '#f6dc98' });
  p.esfera({ radio: R * 0.82, en: [R * 0.05, -0.2, -R * 0.1], escala: [1, 0.22, 0.55], media: true, lados: 24, textura: tex.hierba({ color: o.color }) });
  p.esfera({ radio: R * 0.5, en: [-R * 0.34, -0.2, -R * 0.2], escala: [1, 0.3, 0.5], media: true, lados: 20, textura: tex.hierba({ color: tono(o.color, 0.9) }) });
  p.cilindro({ radio: R * 0.5, radio2: R * 0.03, alto: R * 1.0, lados: 8, plana: true, en: [R * 0.18, 0, -R * 0.55], color: '#2f9a58', sombra: false });
  p.cilindro({ radio: R * 0.3, radio2: R * 0.02, alto: R * 0.62, lados: 7, plana: true, en: [-R * 0.3, 0, -R * 0.5], color: '#3fb05a', sombra: false });
  for (let i = 0; i < o.palmas; i++) {
    const a = (i / o.palmas) * Math.PI * 1.1 + 0.25 + r.entre(-0.1, 0.1);
    const x = Math.cos(a) * R * r.entre(0.55, 0.95) * -1, z = Math.sin(a) * R * 0.34 - 1;
    const arriba = r() < 0.35 ? 1.5 : 0.3;
    p.pon(hacer('arbol', { tipo: 'palmera', alto: o.altoPalma * r.entre(0.85, 1.2), semilla: 20 + i, color: '#38b043' }), { en: [x, arriba, z], gira: r.entre(0, 360) });
  }
  return p.fin();
});
