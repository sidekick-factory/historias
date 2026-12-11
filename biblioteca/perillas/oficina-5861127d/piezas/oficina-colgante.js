// Rótulo colgado del techo con dos tirantes (para rotular una zona de oficina). Mira a +Z; el origen es el punto del techo:
// el rótulo cuelga `caida` m más abajo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_colgante', {
  mundo: 'comun',
  desc: 'Rótulo de zona colgado del techo con dos tirantes (0,9 x 0,3 m); origen en el techo.',
  op: { texto: 'PAYMENTS', ancho: 1.0, caida: 0.55, fondo: '#1d3f8c', colorTexto: '#ffffff' },
}, (o) => {
  const p = new Pieza('oficina_colgante');
  for (const s of [-1, 1]) p.cilindro({ radio: 0.008, alto: o.caida, lados: 5, en: [s * (o.ancho / 2 - 0.1), -o.caida, 0], color: '#2b2f3c' });
  p.caja({ tam: [o.ancho + 0.06, 0.34, 0.05], en: [0, -o.caida - 0.34, 0], color: '#2b2f3c' });
  p.cartel({ texto: o.texto, tam: [o.ancho, 0.28], en: [0, -o.caida - 0.17, 0.03], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.fondo });
  return p.fin();
});
