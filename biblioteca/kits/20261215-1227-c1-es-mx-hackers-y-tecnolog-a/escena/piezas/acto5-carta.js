import { Pieza, registrar } from '../motor/src/motor.js';

// Sobre/carta (acto 5): hoja plana de 0,34 x 0,24 m con sello rojo y dos renglones; origen en su centro, mira a +Z.
registrar('acto5_carta', {
  mundo: 'comun',
  desc: 'Carta de papel crema con sello rojo (0,34 x 0,24 m), origen en el centro, mira a +Z.',
  op: { ancho: 0.34, alto: 0.24, color: '#f3ead0' },
}, (o) => {
  const p = new Pieza('acto5_carta');
  p.caja({ tam: [o.ancho, o.alto, 0.012], en: [0, 0, 0], centro: true, color: o.color });
  p.caja({ tam: [0.06, 0.06, 0.004], en: [-o.ancho * 0.3, o.alto * 0.18, 0.008], centro: true, color: '#c8321f' });
  p.caja({ tam: [o.ancho * 0.6, 0.014, 0.004], en: [0.03, -0.02, 0.008], centro: true, color: '#6b5a44' });
  p.caja({ tam: [o.ancho * 0.5, 0.014, 0.004], en: [0.0, -0.06, 0.008], centro: true, color: '#6b5a44' });
  return p.fin();
});
