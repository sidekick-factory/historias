// Carrete de cuerda con mango. Origen = la mano que lo sostiene (centro del carrete).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_carrete', { mundo: 'comun', desc: 'Carrete de cuerda de cometa con mango (origen = la mano).', op: { color: '#ffd23f', cuerda: '#fff1c9' } }, (o) => {
  const p = new Pieza('cometa_carrete');
  // eje horizontal a lo largo de X
  p.cilindro({ radio: 0.11, alto: 0.2, gira: [0, 0, 90], centro: true, en: [0, 0, 0], color: o.cuerda, lados: 14 });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.17, alto: 0.03, gira: [0, 0, 90], centro: true, en: [s * 0.115, 0, 0], color: o.color, lados: 14 });
  p.cilindro({ radio: 0.03, alto: 0.34, gira: [0, 0, 90], centro: true, en: [0, 0, 0], color: '#8a5a33', lados: 8 });
  p.caja({ tam: [0.05, 0.05, 0.12], centro: true, en: [0.17, 0, 0.07], color: '#8a5a33' });   // manivela
  return p.fin();
});
