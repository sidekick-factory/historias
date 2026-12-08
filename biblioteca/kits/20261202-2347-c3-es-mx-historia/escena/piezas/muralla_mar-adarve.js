// Pieza del plató muralla_mar: lo alto de la muralla del puerto. Adarve de losas a y = 0 (de x = desde a x = hasta,
// de z = zParapeto a z = zParapeto + fondo), el muro que cae hasta el agua (y = agua) y el parapeto almenado a lo largo
// de X con su cara interior en z = zParapeto. Merlones de `ancho` m cada `paso` m; los huecos (almenas) quedan centrados
// en x = 0, ±paso, ±2·paso… (ahí se asoman los defensores). El antepecho mide `pecho` m y los merlones suben a `alto`.
//   ['muralla_mar-adarve', { desde: -16, hasta: 45 }]
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muralla_mar-adarve', {
  mundo: 'medieval',
  desc: 'Adarve de muralla marítima: losas, muro hasta el agua y parapeto almenado a lo largo de X (cara interior en zParapeto).',
  op: { desde: -16, hasta: 45, fondo: 14, zParapeto: -2, agua: -14, grosor: 0.6, pecho: 1.0, alto: 2.05, ancho: 1.2, paso: 2.1, color: '#d9c39b', losas: '#c7ad86' },
}, (o) => {
  const p = new Pieza('muralla_mar-adarve', { tinta: 'edificio' });
  const L = o.hasta - o.desde, cx = (o.desde + o.hasta) / 2, zp = o.zParapeto, zf = zp - o.grosor;
  const piedra = tex.sillares({ color: o.color, filas: 4, columnas: 2, metros: 2.2, semilla: 3 });
  // el muro: del agua al adarve (de la cara exterior zf hacia dentro)
  p.caja({ tam: [L, -o.agua - 0.3 + 0.6, o.fondo + o.grosor], en: [cx, o.agua - 0.6, zf + (o.fondo + o.grosor) / 2], textura: piedra });
  // cornisa exterior un poco volada a media altura (se ve en los picados)
  p.caja({ tam: [L, 0.35, 0.3], en: [cx, -2.2, zf - 0.12], color: '#cdb48a' });
  // las losas del adarve
  p.caja({ tam: [L, 0.3, o.fondo], en: [cx, -0.3, zp + o.fondo / 2], textura: tex.sillares({ color: o.losas, filas: 3, columnas: 3, metros: 2.4, semilla: 7 }) });
  // antepecho y su albardilla
  p.caja({ tam: [L, o.pecho - 0.1, o.grosor], en: [cx, 0, zp - o.grosor / 2], textura: piedra });
  p.caja({ tam: [L, 0.12, o.grosor + 0.14], en: [cx, o.pecho - 0.1, zp - o.grosor / 2], color: '#eadcbc' });
  // merlones (huecos centrados en x = k·paso)
  const k0 = Math.ceil((o.desde - o.paso / 2) / o.paso), k1 = Math.floor((o.hasta - o.paso / 2) / o.paso);
  for (let k = k0; k <= k1; k++) {
    const x = k * o.paso + o.paso / 2;
    if (x - o.ancho / 2 < o.desde || x + o.ancho / 2 > o.hasta) continue;
    p.caja({ tam: [o.ancho, o.alto - o.pecho - 0.08, o.grosor], en: [x, o.pecho + 0.02, zp - o.grosor / 2], textura: piedra });
    p.caja({ tam: [o.ancho + 0.12, 0.1, o.grosor + 0.12], en: [x, o.alto - 0.08, zp - o.grosor / 2], color: '#eadcbc', funde: true });
  }
  return p.fin();
});
