// Póster de oficina tech.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_poster', {
  mundo: 'comun',
  desc: 'Póster rectangular de pared con texto grande (trasera en z = 0, origen en su centro; 0,6 × 0,9 por defecto).',
  op: { texto: 'SHIP\nIT', ancho: 0.7, alto: 0.95, fondo: '#f2c230', colorTexto: '#1f2a5a' },
}, (o) => {
  const p = new Pieza('redaccion_poster');
  p.cartel({ tam: [o.ancho, o.alto], texto: o.texto, fondo: o.fondo, colorTexto: o.colorTexto, borde: '#14121c', en: [0, 0, 0.012] });
  return p.fin();
});
