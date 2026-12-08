// Pieza compartida (la usan cadena y muralla_mar): la cadena del Cuerno de Oro, tendida a lo largo de X sobre troncos que
// flotan. Centrada en x = 0; `en` y = nivel del agua. Eslabones grandes (0,6 m) para que se lean de lejos.
//   ['cadena', { en: [0, 0, -10], largo: 30, id: 'cadena' }]   partes: ninguna (se mueve entera con alFotograma si hace falta)
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cadena', { mundo: 'medieval', desc: 'Cadena de hierro gigante sobre troncos flotantes, a lo largo de X (largo m). y = 0 es el agua.', op: { largo: 30, color: '#8a90a8', troncos: '#8a5a33', eslabon: 0.62, cada: 3.2 } }, (o) => {
  const p = new Pieza('cadena');
  const L = o.largo, e = o.eslabon;
  const n = Math.floor(L / (e * 0.78));
  const x0 = -n * e * 0.78 / 2;
  const nTr = Math.max(2, Math.round(L / o.cada));
  // troncos flotando
  for (let k = 0; k <= nTr; k++) {
    const x = -L / 2 + k * (L / nTr);
    p.cilindro({ radio: 0.32, alto: 2.0, centro: true, en: [x, 0.08, 0], gira: [90, 0, 0], lados: 10, color: o.troncos });
  }
  // eslabones: óvalos alternos (de plano y de canto), con una pequeña comba entre troncos
  for (let i = 0; i < n; i++) {
    const x = x0 + i * e * 0.78 + e * 0.39;
    const fr = ((x + L / 2) % (L / nTr)) / (L / nTr);
    const y = 0.42 - 0.18 * Math.sin(fr * Math.PI);
    const a = e * 0.5, b = e * 0.27, pts = [];
    for (let j = 0; j < 10; j++) { const t = j / 10 * Math.PI * 2; pts.push([Math.cos(t) * a, Math.sin(t) * b, 0]); }
    p.tubo({ puntos: pts, cerrado: true, radio: 0.075, lados: 6, en: [x, y, 0], gira: i % 2 ? [90, 0, 0] : [0, 0, 0], color: o.color, tramos: 30 });
  }
  return p.fin();
});
