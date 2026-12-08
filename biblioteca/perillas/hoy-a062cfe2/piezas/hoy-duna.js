// Duna o loma de arena clara (media elipse con textura de arena): rompe la horizontal del istmo.
import { Pieza, registrar } from '../motor/src/motor.js';
import { arenaTex } from './hoy-arena.js';

registrar('hoy_duna', {
  mundo: 'naturaleza',
  desc: 'Duna suave de arena (largo x ancho x alto en m), sin tinta contra el suelo.',
  op: { largo: 6, ancho: 3.5, alto: 1.1, color: '#ffe9b0' },
}, (o) => {
  const p = new Pieza('hoy_duna', { tinta: 'suelo' });
  const t = arenaTex();
  p.esfera({ radio: 1, media: true, lados: 22, en: [0, 0.01, 0], escala: [o.largo / 2, o.alto, o.ancho / 2], textura: t, tinte: o.color });
  p.esfera({ radio: 1, media: true, lados: 16, en: [o.largo * 0.28, 0.01, o.ancho * 0.15], escala: [o.largo * 0.28, o.alto * 0.7, o.ancho * 0.3], textura: t, tinte: o.color, funde: true });
  return p.fin();
});
