// Ranura de buzón de latón con su aleta y «MAIL», de 0,36 x 0,12 m. Va en la cara de una pared/puerta: trasera en z = 0,
// la boca mira a +Z (con gira -90 mira a -X). La carta sale por aquí.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_ranura', { mundo: 'actual', desc: 'Ranura de buzón de latón de 0,36 x 0,12 m con aleta y rótulo MAIL.', op: {} }, () => {
  const p = new Pieza('oficina_ranura');
  p.caja({ tam: [0.4, 0.14, 0.025], en: [0, -0.07, 0.0125], color: '#e0a82a' });
  p.caja({ tam: [0.31, 0.03, 0.01], en: [0, -0.045, 0.027], color: '#0b0710', tinta: false });
  p.caja({ tam: [0.33, 0.012, 0.014], en: [0, -0.016, 0.03], color: '#b57a1a' });
  p.cartel({ tam: [0.1, 0.03], texto: 'MAIL', fondo: '#d42222', colorTexto: '#ffffff', borde: '#7a0f0f', en: [0, -0.108, 0.027] });
  return p.fin();
});
