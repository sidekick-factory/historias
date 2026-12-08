// Ranura de buzón en una puerta: placa de latón con la boca oscura y una tapa. Cara hacia +Z (en el plató se gira -90).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_ranura', {
  mundo: 'comun',
  desc: 'Placa de buzón de latón de 0,4 x 0,12 m, centrada, la cara hacia +Z.',
  op: {},
}, (o) => {
  const p = new Pieza('oficina_ranura');
  p.caja({ tam: [0.42, 0.14, 0.02], centro: true, en: [0, 0, 0.01], color: '#e0a82e' });
  p.caja({ tam: [0.34, 0.035, 0.02], centro: true, en: [0, 0, 0.022], color: '#14101a' });
  p.caja({ tam: [0.38, 0.02, 0.022], centro: true, en: [0, 0.045, 0.024], color: '#f6c85a' });
  p.cartel({ tam: [0.16, 0.035], texto: 'MAIL', fondo: '#d42222', colorTexto: '#fff6dc', borde: '#7a4a10', en: [0, -0.048, 0.024] });
  return p.fin();
});
