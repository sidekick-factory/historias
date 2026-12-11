// Acera elevada de losas con bordillo de granito, a lo largo de X (centrada). Su cara trasera queda en z = -fondo/2 y la delantera en +fondo/2.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('calle_acera', {
  mundo: 'comun',
  desc: 'Acera de losas de 0,13 m con bordillo de granito, a lo largo de X (largo 70, ancho 2 m). Centrada en x/z.',
  op: { largo: 70, ancho: 2, alto: 0.13, color: '#cfc3b2', bordillo: '#8f8a92' },
}, (o) => {
  const p = new Pieza('calle_acera', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, o.alto, o.ancho], textura: tex.hormigon({ color: o.color }) });
  p.caja({ tam: [o.largo, o.alto + 0.01, 0.22], en: [0, 0, o.ancho / 2 - 0.11], color: o.bordillo, tinta: false });
  // juntas del bordillo
  const n = Math.round(o.largo / 1.2);
  for (let i = 0; i < n; i++) p.caja({ tam: [0.025, o.alto + 0.012, 0.23], en: [-o.largo / 2 + (i + 0.5) * (o.largo / n), 0, o.ancho / 2 - 0.11], color: tono(o.bordillo, 0.6), tinta: false });
  return p.fin();
});

registrar('calle_rieles', {
  mundo: 'comun',
  desc: 'Vía de tranvía empedrada: dos railes de acero a ras de calle con una franja de adoquín oscuro entre ellos, a lo largo de X (largo 90, trocha 1,435 m).',
  op: { largo: 90, trocha: 1.435, acero: '#7d8493', adoquin: '#7a6e68' },
}, (o) => {
  const p = new Pieza('calle_rieles', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, 0.02, o.trocha + 0.5], en: [0, 0.0, 0], textura: tex.adoquin({ color: o.adoquin }) });
  for (const s of [-1, 1]) {
    p.caja({ tam: [o.largo, 0.05, 0.09], en: [0, 0.015, s * o.trocha / 2], color: o.acero, tinta: false });
    p.caja({ tam: [o.largo, 0.02, 0.05], en: [0, 0.062, s * o.trocha / 2], color: tono(o.acero, 1.3), tinta: false });
  }
  return p.fin();
});
