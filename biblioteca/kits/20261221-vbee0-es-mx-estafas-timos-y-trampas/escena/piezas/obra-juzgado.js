// Fachada del juzgado del condado a medio construir (Nueva York, 1869): ala izquierda y pórtico de mármol terminados,
// ala derecha solo de ladrillo con huecos sin marco, vigas y bloques por poner. 14 m de ancho, 9 m hasta el frontón.
// La fachada (alas) queda 0,9 m por detrás de z = 0; el pórtico y la escalinata salen hacia +Z. Mira a +Z.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('obra_juzgado', { mundo: 'comun', desc: 'Fachada de juzgado a medio hacer: ala izquierda y pórtico de mármol, ala derecha en ladrillo sin acabar (14 m).', op: { color: '#f1e8d4', ladrillo: '#bf8052', ancho: 14 } }, (o) => {
  const p = new Pieza('obra_juzgado', { tinta: 'edificio' });
  const W = o.ancho, mar = tex.sillares({ color: o.color, junta: '#9a917f', filas: 3, columnas: 2, metros: 3 });
  const lad = tex.ladrillo({ color: o.ladrillo, junta: '#6e5545', metros: 2, filas: 10, columnas: 5 });
  const zf = -0.9;                         // frente de las alas
  // zócalo corrido y fondo del edificio
  p.caja({ tam: [W + 0.6, 1.0, 5.4], en: [0, 0, zf - 2.3], textura: tex.sillares({ color: tono(o.color, 0.82), junta: '#6e6656', metros: 2.4 }) });
  // ala izquierda terminada
  p.caja({ tam: [W / 2 - 3.2, 6.7, 3.0], en: [-(W / 2 + 3.2) / 2, 1.0, zf - 1.5], textura: mar });
  p.caja({ tam: [W / 2 - 3.2 + 0.4, 0.34, 3.2], en: [-(W / 2 + 3.2) / 2, 7.7, zf - 1.5], color: tono(o.color, 0.9) });
  p.caja({ tam: [W / 2 - 3.2 + 0.6, 0.2, 3.4], en: [-(W / 2 + 3.2) / 2, 8.04, zf - 1.5], color: tono(o.color, 0.78) });
  for (const x of [-6.1, -4.5]) for (const y of [1.9, 4.7]) {
    p.caja({ tam: [1.05, 1.95, 0.1], en: [x, y - 0.1, zf + 0.02], color: tono(o.color, 0.72) });
    p.caja({ tam: [0.8, 1.7, 0.12], en: [x, y, zf + 0.04], color: '#46699b' });
    p.caja({ tam: [0.05, 1.7, 0.14], en: [x, y, zf + 0.06], color: tono(o.color, 0.8), funde: true });
    p.caja({ tam: [0.8, 0.05, 0.14], en: [x, y + 0.82, zf + 0.06], color: tono(o.color, 0.8), funde: true });
    p.caja({ tam: [1.2, 0.14, 0.2], en: [x, y - 0.18, zf + 0.1], color: tono(o.color, 0.95) });
  }
  p.caja({ tam: [W / 2 - 3.2 + 0.1, 0.12, 0.1], en: [-(W / 2 + 3.2) / 2, 3.65, zf + 0.04], color: tono(o.color, 0.8) });
  // ala derecha en ladrillo: tongadas de distinta altura (se ve que se sigue levantando)
  const xr0 = 3.2, xr1 = W / 2, tr = [[0, 4.6], [1, 5.5], [2, 6.0], [3, 5.1]];
  const an = (xr1 - xr0) / tr.length;
  for (const [i, h] of tr) p.caja({ tam: [an + 0.01, h, 3.0], en: [xr0 + an * (i + 0.5), 1.0, zf - 1.5], textura: lad });
  for (const x of [4.5, 6.1]) {
    p.caja({ tam: [1.0, 1.7, 0.1], en: [x, 1.9, zf + 0.03], color: '#2f2a3a' });
    p.caja({ tam: [1.3, 0.16, 0.2], en: [x, 3.6, zf + 0.05], color: '#ddd3be' });
  }
  for (const x of [4.5, 6.1]) p.caja({ tam: [1.0, 1.5, 0.1], en: [x, 4.1, zf + 0.03], color: '#2f2a3a' });
  // vigas de madera y hierros al aire en lo alto del ala derecha
  for (const [x, h] of [[3.6, 1.8], [5.0, 1.2], [6.9, 1.6]]) p.caja({ tam: [0.14, h, 0.14], en: [x, 5.5 + (x > 4 && x < 6 ? 0.8 : 0), zf - 0.6], color: '#7a5532' });
  p.caja({ tam: [3.2, 0.14, 0.2], en: [5.2, 7.1, zf - 0.6], color: '#7a5532' });
  for (const x of [3.7, 4.4, 6.9]) p.cilindro({ radio: 0.025, alto: 1.1, lados: 5, en: [x, 6.0 + (x === 4.4 ? 0.1 : 0), zf - 2.2], color: '#3a3646' });
  // bloques de mármol esperando arriba
  p.caja({ tam: [0.9, 0.5, 0.7], en: [5.7, 6.0, zf - 1.2], textura: mar, gira: [0, 14, 0] });
  p.caja({ tam: [0.7, 0.4, 0.6], en: [4.0, 5.5, zf - 1.3], textura: mar, gira: [0, -10, 0] });

  // cuerpo central y pórtico
  p.caja({ tam: [6.6, 7.0, 3.0], en: [0, 1.0, zf - 1.5 + 0.1], textura: mar });
  p.caja({ tam: [6.6, 0.4, 0.3], en: [0, 3.6, zf + 0.12], color: tono(o.color, 0.8) });
  // porche (suelo a 1,0 m) y escalinata de 5 peldaños
  const peldanos = 5;
  for (let j = 0; j < peldanos; j++) {
    const zdel = 0.9 + (peldanos - j) * 0.42;
    p.caja({ tam: [7.0, 0.2 * (j + 1), zdel - (zf - 1)], en: [0, 0, (zdel + (zf - 1)) / 2], textura: tex.sillares({ color: tono(o.color, 0.92 - j * 0.02), junta: '#8d8473', metros: 2.4 }) });
  }
  // puerta grande en el eje
  p.caja({ tam: [1.8, 3.4, 0.14], en: [0, 1.0, zf + 0.04], color: '#e9dfca' });
  p.caja({ tam: [1.4, 3.1, 0.18], en: [0, 1.0, zf + 0.08], textura: tex.tablones({ color: '#3b5d8f', tablas: 4, metros: 1.8 }) });
  p.cilindro({ radio: 0.7, alto: 0.18, lados: 14, arco: 180, en: [0, 4.1, zf + 0.08], gira: [90, 0, 0], color: '#3b5d8f' });
  p.caja({ tam: [0.05, 3.1, 0.2], en: [0, 1.0, zf + 0.1], color: '#2a3d62', funde: true });
  // cuatro columnas, las dos de la derecha sin capitel ni último tambor
  const xs = [-2.55, -0.85, 0.85, 2.55];
  xs.forEach((x, i) => {
    p.pon(hacer('columna', { alto: i < 3 ? 5.3 : 5.3, radio: 0.34, color: o.color }), { en: [x, 1.0, 0.3] });
  });
  // entablamento y frontón sobre el pórtico
  p.caja({ tam: [7.4, 0.55, 2.0], en: [0, 6.3, -0.55], textura: mar });
  p.caja({ tam: [7.7, 0.22, 2.2], en: [0, 6.85, -0.55], color: tono(o.color, 0.82) });
  p.cartel({ texto: 'JUZGADO DEL CONDADO', tam: [4.6, 0.46], en: [0, 6.38, 0.46], fondo: '#2b3f66', colorTexto: '#f2d58a', borde: '#2b3f66' });
  p.extrusion({ forma: [[-3.95, 0], [3.95, 0], [0, 1.9]], fondo: 1.9, en: [0, 7.07, -0.55], textura: mar });
  p.extrusion({ forma: [[-3.5, 0.08], [3.5, 0.08], [0, 1.65]], fondo: 0.1, en: [0, 7.07, 0.45], color: tono(o.color, 0.8) });
  p.cilindro({ radio: 0.38, alto: 0.1, lados: 16, en: [0, 7.75, 0.56], gira: [90, 0, 0], color: '#d8a62a', emite: '#d8a62a', fuerza: 0.2 });
  // tejado de la cúpula baja y mástil con bandera
  p.caja({ tam: [4.2, 1.2, 3.0], en: [0, 8.8, zf - 1.9], textura: mar });
  p.cilindro({ radio: 1.5, radio2: 0.2, alto: 1.4, lados: 14, en: [0, 10.0, zf - 1.9], color: '#6f8aa6' });
  p.cilindro({ radio: 0.03, alto: 2.2, lados: 5, en: [0, 11.4, zf - 1.9], color: '#444' });
  p.caja({ tam: [0.9, 0.55, 0.02], en: [0.46, 12.8, zf - 1.9], color: '#f6eedb' });
  p.caja({ tam: [0.36, 0.3, 0.025], en: [0.18, 13.05, zf - 1.9], color: '#2b4a8c' });
  return p.fin();
});
