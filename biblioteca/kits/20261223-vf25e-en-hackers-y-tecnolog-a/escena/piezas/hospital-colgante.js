// Rótulo colgado del techo con varillas, con texto por las dos caras.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('hospital_colgante', {
  mundo: 'actual',
  desc: 'Rótulo de techo: `en` es el punto del techo; el rótulo cuelga `caida` m con dos varillas y se lee por las dos caras (1,8 × 0,42 m).',
  op: { texto: 'EMERGENCY', ancho: 1.8, alto: 0.42, caida: 0.55, fondo: '#1fb86a', colorTexto: '#ffffff' },
}, (o) => {
  const p = new Pieza('hospital_colgante');
  const y = -o.caida;
  for (const s of [-1, 1]) p.cilindro({ radio: 0.012, alto: o.caida - o.alto / 2, lados: 6, en: [s * o.ancho * 0.38, y + o.alto / 2, 0], color: '#9aa6b4' });
  p.caja({ tam: [o.ancho + 0.08, o.alto + 0.08, 0.06], en: [0, y, 0], centro: true, color: tono(o.fondo, 0.6) });
  p.cartel({ texto: o.texto, tam: [o.ancho, o.alto], en: [0, y, 0.032], fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.6) });
  p.cartel({ texto: o.texto, tam: [o.ancho, o.alto], en: [0, y, -0.032], gira: 180, fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.6), funde: true });
  return p.fin();
});
