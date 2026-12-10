// Correo neumático. `sotano_tubo`: tubo transparente de cristal que baja del techo y se curva hasta una boca encima de la bandeja.
// Origen = punto del techo (y = 0 arriba; baja `alto` m) y la boca queda a +`sale` en Z. `sotano_bandeja`: la bandeja de recibo con
// su soporte (origen = centro de la bandeja a ras de la mesa; la superficie de la bandeja queda a y = 0.12 sobre el origen).
// partes de sotano_tubo: capsula (cilindro de latón dentro del tubo, se puede subir y bajar).
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('sotano_tubo', { mundo: 'comun', desc: 'Tubo neumático de cristal que cuelga del techo (origen) y baja `alto` m hasta una boca curvada; cápsula de latón dentro (partes.capsula) y abrazaderas rojas.', op: { alto: 2.1, sale: 0.0, radio: 0.055 } }, (o) => {
  const p = new Pieza('sotano_tubo');
  const A = o.alto, r = o.radio;
  p.cilindro({ radio: r * 1.9, alto: 0.05, lados: 12, en: [0, -0.05, 0], color: '#3b3f4c' });
  p.tubo({ puntos: [[0, 0, 0], [0, -A + 0.45, 0], [0, -A + 0.18, 0.0], [o.sale, -A, o.sale * 0.2]], radio: r, curva: false, cristal: 0.5, color: '#bfe4ff', tapas: false });
  // abrazaderas
  for (const y of [-0.35, -1.0, -A + 0.5]) { p.cilindro({ radio: r * 1.25, alto: 0.05, lados: 12, en: [0, y, 0], color: '#c43a2e' }); }
  // boca: manguito de latón con borde acampanado, unido al cristal
  p.cilindro({ radio: r * 1.18, alto: 0.3, lados: 12, en: [o.sale, -A, o.sale * 0.2], color: '#c0902e' });
  p.cilindro({ radio: r * 1.7, radio2: r * 1.18, alto: 0.08, lados: 12, en: [o.sale, -A - 0.06, o.sale * 0.2], color: '#a8761c' });
  // reflejos del cristal (dos rayas claras a lo largo del tubo)
  for (const dx of [-0.6, 0.35]) p.caja({ tam: [0.008, A - 0.9, 0.006], en: [r * dx, -A + 0.3, r * 0.92], color: '#ffffff', emite: '#ffffff', fuerza: 1.2, tinta: false, sombra: false });
  // cápsula de latón en el tubo
  const cap = p.parte('capsula', { en: [0, -A * 0.5, 0] });
  cap.cilindro({ radio: r * 0.72, alto: 0.2, lados: 10, centro: true, color: '#e0a830' });
  cap.cilindro({ radio: r * 0.78, alto: 0.03, lados: 10, centro: true, en: [0, 0.07, 0], color: '#a8761c', tinta: false });
  cap.cilindro({ radio: r * 0.78, alto: 0.03, lados: 10, centro: true, en: [0, -0.07, 0], color: '#a8761c', tinta: false });
  return p.fin();
});

registrar('sotano_bandeja', { mundo: 'comun', desc: 'Bandeja de recibo del tubo neumático: caja baja de hierro pintado con bordes, sobre un soporte; 0,5 x 0,34 m; la superficie queda 0,12 m sobre el origen.', op: { ancho: 0.5, fondo: 0.34, color: '#d8603a' } }, (o) => {
  const p = new Pieza('sotano_bandeja');
  const W = o.ancho, D = o.fondo, c = o.color;
  p.caja({ tam: [W - 0.1, 0.1, D - 0.1], en: [0, 0, 0], color: '#3b3f4c' });
  p.caja({ tam: [W, 0.03, D], en: [0, 0.1, 0], color: c });
  p.caja({ tam: [W, 0.07, 0.025], en: [0, 0.13, D / 2 - 0.0125], color: tono(c, 1.1) });
  p.caja({ tam: [W, 0.05, 0.025], en: [0, 0.13, -D / 2 + 0.0125], color: tono(c, 0.9) });
  for (const s of [-1, 1]) p.caja({ tam: [0.025, 0.05, D], en: [s * (W / 2 - 0.0125), 0.13, 0], color: tono(c, 0.95) });
  // fieltro verde en el fondo de la bandeja
  p.caja({ tam: [W - 0.06, 0.006, D - 0.06], en: [0, 0.128, 0], color: '#3a8f5a', sombra: false, tinta: false });
  return p.fin();
});
