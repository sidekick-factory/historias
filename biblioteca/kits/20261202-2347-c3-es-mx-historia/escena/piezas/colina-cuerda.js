// Plató «colina»: cuerda gruesa de cáñamo tendida entre dos puntos del MUNDO (ponla con en: [0, 0, 0]).
//   ['colina-cuerda', { desde: [x, y, z], hasta: [x, y, z], comba: 0.25, id }]   comba = cuánto cuelga en el centro (m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('colina-cuerda', { mundo: 'medieval', desc: 'Cuerda de cáñamo entre dos puntos del mundo (desde, hasta), con algo de comba.', op: { desde: [0, 1, 0], hasta: [3, 1, 0], comba: 0.25, radio: 0.045, color: '#e0bf7e' } }, (o) => {
  const p = new Pieza('colina-cuerda');
  const [a, b] = [o.desde, o.hasta], pts = [];
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    pts.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - o.comba * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k]);
  }
  p.tubo({ puntos: pts, radio: o.radio, lados: 6, color: o.color });
  return p.fin();
});
