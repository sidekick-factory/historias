// Tuberías de sótano: haces de tubos paralelos a lo largo de X, con soportes, bridas, un codo que baja y una válvula roja.
// El origen es el punto del TECHO (y = 0) en el centro del tramo; todo cuelga por debajo. `largo` en X.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('sotano_tuberias', { mundo: 'comun', desc: 'Haz de tuberías de techo (largo en X, cuelgan del origen): acero, cobre y rojo, con bridas, soportes, una válvula de rueda y un codo que baja.', op: { largo: 7, baja: 1, tubos: null } }, (o) => {
  const p = new Pieza('sotano_tuberias');
  const L = o.largo;
  // [z, y(bajo el techo), radio, color]
  const lista = o.tubos || [[0, -0.2, 0.09, '#8fa3b5'], [0.26, -0.15, 0.06, '#d2823a'], [-0.24, -0.16, 0.05, '#d23a32'], [0.12, -0.44, 0.045, '#6f8f9e']];
  for (const [z, y, r, c] of lista) {
    p.cilindro({ radio: r, alto: L, lados: 12, centro: true, en: [0, y, z], gira: [0, 0, 90], color: c });
    // bridas cada ~1,3 m
    for (let x = -L / 2 + 0.7; x < L / 2; x += 1.3) p.cilindro({ radio: r * 1.28, alto: 0.07, lados: 12, centro: true, en: [x, y, z], gira: [0, 0, 90], color: tono(c, 0.72) });
    // soportes al techo
    for (let x = -L / 2 + 1.35; x < L / 2; x += 2.6) p.caja({ tam: [0.05, Math.abs(y) - r * 0.4, 0.05], en: [x, y + r * 0.4, z], color: '#3b3f4c' });
  }
  // un codo grande que baja por la pared de la izquierda (visto de frente)
  if (o.baja) {
    const [z, y, r, c] = lista[0];
    const x = -L / 2 + 0.25;
    p.tubo({ puntos: [[x + 0.5, y, z], [x + 0.1, y, z], [x, y - 0.1, z], [x, y - 0.5, z], [x, y - 1.6, z]], radio: r, curva: false, color: c });
    p.cilindro({ radio: r * 1.3, alto: 0.07, lados: 12, centro: true, en: [x, y - 1.0, z], color: tono(c, 0.72) });
  }
  // válvula de rueda roja en la tubería gorda
  const [zv, yv, rv] = lista[0];
  const xv = L * 0.18;
  p.cilindro({ radio: 0.07, alto: 0.2, lados: 8, en: [xv, yv + rv, zv], color: '#4a4f5c' });
  p.cilindro({ radio: 0.19, radio2: 0.19, alto: 0.04, lados: 14, en: [xv, yv + rv + 0.2, zv], color: '#e03a2e' });
  p.cilindro({ radio: 0.025, alto: 0.04, lados: 6, en: [xv, yv + rv + 0.24, zv], color: '#4a4f5c' });
  return p.fin();
});
