// Pila de recibos de almacén (los que firma el inspector). Crece con scale.y de la pieza (la base se queda en su sitio):
//   alFotograma: (tl, { piezas }) => { piezas.recibos.scale.y = 1 + 3 * Math.min(1, Math.max(0, (tl - 1.2) / 1.5)); }
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('granja_recibos', {
  mundo: 'comun',
  desc: 'Pila de recibos de papel (0,42 × 0,3 m; `alto` 0,3) de colores de copia (blanco, amarillo, rosa, celeste), algo descolocados, con el de arriba sellado «RECEIPT». Crece con scale.y.',
  op: { alto: 0.3, ancho: 0.42, fondo: 0.3, semilla: 3 },
}, (o) => {
  const p = new Pieza('granja_recibos');
  let s = o.semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280) - 0.5;
  const cols = ['#fffdf4', '#fff1a8', '#ffd3e2', '#d9ecff'];
  const n = Math.max(3, Math.round(o.alto / 0.025)), h = o.alto / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [o.ancho, h * 0.96, o.fondo], en: [r() * 0.05, i * h, r() * 0.04], gira: [0, r() * 14, 0], color: cols[i % 4], funde: i % 3 !== 0 });
  p.cartel({ texto: 'RECEIPT', tam: [o.ancho * 0.8, o.fondo * 0.45], en: [0, o.alto + 0.004, -0.04], gira: [-90, 0, 0], fondo: '#fffdf4', colorTexto: '#2b3558' });
  p.cilindro({ radio: 0.055, alto: 0.003, lados: 16, en: [0.1, o.alto + 0.005, 0.08], color: '#e0302c', tinta: false });
  // una hoja suelta que cuelga por delante: se ve en el plano detalle
  p.caja({ tam: [o.ancho * 0.7, o.alto * 0.7, 0.006], en: [0.04, o.alto * 0.25, o.fondo / 2 + 0.01], gira: [8, -6, 0], color: '#fff1a8' });
  return p.fin();
});
