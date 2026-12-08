// Candil de aceite colgado de la pared (espalda en z = 0): ménsula, platillo y llama que emite; luz cálida que parpadea.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carcel_candil', { mundo: 'comun', desc: 'Candil de pared con llama y luz naranja cálida (espalda en z = 0, la llama a +0,22 m).', op: { luz: true, fuerza: 2.4, alcance: 6.5 } }, (o) => {
  const p = new Pieza('carcel_candil');
  p.caja({ tam: [0.1, 0.22, 0.04], en: [0, -0.1, 0.02], color: '#3a3f60' });
  p.caja({ tam: [0.05, 0.05, 0.3], en: [0, 0.08, 0.15], centro: false, color: '#3a3f60' });
  p.cilindro({ radio: 0.11, radio2: 0.06, alto: 0.1, en: [0, 0.1, 0.3], color: '#c9962f', lados: 10 });
  const ll = p.parte('llama', { en: [0, 0.2, 0.3] });
  ll.esfera({ radio: 0.085, achata: 1.8, color: '#ffb23a', emite: '#ff9a1f', fuerza: 2.6, tinta: false, sombra: false });
  ll.esfera({ radio: 0.04, achata: 1.8, en: [0, 0.02, 0.01], color: '#fff2b0', emite: '#fff2b0', fuerza: 3, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, 0.25, 0.45], color: '#ffa94a', fuerza: o.fuerza, alcance: o.alcance, parpadea: true });
  return p.fin();
});
