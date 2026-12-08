// Cable tubo tendido en curva entre dos puntos, pasando EXACTAMENTE por `mid` en su punto medio (parámetro 0,5).
// Las coordenadas son de mundo (ponla con en: [0,0,0]). Curva de Bézier cuadrática: C = 2·mid − (A+B)/2.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('casa_cable', { mundo: 'comun', desc: 'Cable tendido en curva de A a B que pasa por mid en su punto medio. Coordenadas de mundo.', op: { desde: [-3.2, 5.05, 0.56], hasta: [5.2, 4.6, -0.16], mid: [1.0, 3.6, 0.2], radio: 0.04, color: '#1d1d28' } }, (o) => {
  const p = new Pieza('casa_cable');
  const A = o.desde, B = o.hasta, M = o.mid;
  const C = [0, 1, 2].map((i) => 2 * M[i] - (A[i] + B[i]) / 2);
  const pts = [];
  const N = 18;
  for (let k = 0; k <= N; k++) {
    const t = k / N, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
    pts.push([0, 1, 2].map((i) => a * A[i] + b * C[i] + c * B[i]));
  }
  p.tubo({ puntos: pts, radio: o.radio, lados: 8, tramos: 90, color: o.color });
  return p.fin();
});
