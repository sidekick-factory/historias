// Plató «cadena»: muelle de piedra junto a la torre izquierda (donde vigila el guardia).
//   ['cadena_muelle', { en: [-16, 0, 2], ancho: 5, fondo: 6, alto: 0.76 }]   centrado en x/z; arriba a y = alto.
// Bolardos de madera en las esquinas de delante, escalera de piedra que baja al agua por la derecha (+X), argollas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cadena_muelle', { mundo: 'medieval', desc: 'Muelle de sillares (ancho × fondo; arriba a y = alto) con bolardos, argollas y escalera al agua por +X.', op: { ancho: 5, fondo: 6, alto: 0.76, color: '#d3bf98' } }, (o) => {
  const p = new Pieza('cadena_muelle', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto;
  p.caja({ tam: [W, H + 0.8, D], en: [0, -0.8, 0], textura: tex.sillares({ color: o.color, metros: 1.6 }) });
  const ps = new Pieza('suelo_muelle', { tinta: 'suelo' });
  ps.plano({ suelo: true, tam: [W - 0.3, D - 0.3], en: [0, H + 0.012, 0], textura: tex.adoquin({ color: '#bfae95' }), sombra: false });
  p.pon(ps.fin());
  // bordillo
  p.caja({ tam: [W + 0.1, 0.14, 0.35], en: [0, H - 0.04, D / 2 - 0.17], color: '#eadcbc' });
  p.caja({ tam: [0.35, 0.14, D + 0.1], en: [W / 2 - 0.17, H - 0.04, 0], color: '#eadcbc' });
  // bolardos
  for (const [x, z] of [[-W / 2 + 0.45, D / 2 - 0.45], [W / 2 - 0.45, D / 2 - 0.45]]) {
    p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.6, en: [x, H, z], lados: 10, color: '#7a4e2c' });
    p.esfera({ radio: 0.22, achata: 0.6, en: [x, H + 0.6, z], lados: 10, color: '#6a4224', funde: true });
  }
  // escalera al agua por +X, pegada al frente
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.4, H - i * 0.2, 1.3], en: [W / 2 + 0.2 + i * 0.4, -0.3, D / 2 - 0.9], textura: tex.sillares({ color: '#c8b48c', metros: 1 }) });
  // argollas en el frente
  for (const x of [-W * 0.25, W * 0.2]) p.tubo({ puntos: Array.from({ length: 10 }, (_, j) => [Math.cos(j / 10 * Math.PI * 2) * 0.16, Math.sin(j / 10 * Math.PI * 2) * 0.16, 0]), cerrado: true, radio: 0.035, lados: 6, en: [x, H - 0.35, D / 2 + 0.04], color: '#4a4a60', tramos: 20 });
  // rollo de cuerda
  for (let k = 0; k < 3; k++) p.tubo({ puntos: Array.from({ length: 12 }, (_, j) => [Math.cos(j / 12 * Math.PI * 2) * (0.42 - k * 0.04), 0, Math.sin(j / 12 * Math.PI * 2) * (0.42 - k * 0.04)]), cerrado: true, radio: 0.06, lados: 6, en: [-W / 2 + 0.9, H + 0.07 + k * 0.1, D / 2 - 1.3], color: '#d9b36a', tramos: 24, funde: k > 0 });
  return p.fin();
});
