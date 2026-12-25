// cerro_venda: pañuelo blanco ancho para vendar los ojos (0,62 × 0,13 m) con un nudo a un lado; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cerro-venda', { mundo: 'comun', desc: 'Venda blanca para los ojos (ancho 0,62 m) con nudo; se coloca con lleva() en el ancla ojos.', op: { ancho: 0.62, alto: 0.14 } }, (o) => {
  const p = new Pieza('cerro-venda', { tinta: 'objeto' });
  p.caja({ tam: [o.ancho, o.alto, 0.03], centro: true, en: [0, 0, 0], color: '#f4f1e8' });
  p.caja({ tam: [0.1, 0.1, 0.05], centro: true, en: [o.ancho * 0.5, -0.02, 0], color: '#e4dfd0' });
  p.caja({ tam: [0.06, 0.16, 0.03], centro: true, en: [o.ancho * 0.5 + 0.07, -0.12, 0], gira: [0, 0, 20], color: '#f4f1e8' });
  return p.fin();
});
