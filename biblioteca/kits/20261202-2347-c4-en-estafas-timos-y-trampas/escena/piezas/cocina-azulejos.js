// Plató cocina: paño de azulejos de pared (frente de la encimera).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cocina-azulejos', { mundo: 'cocina', desc: 'Paño de azulejos cuadrados en damero (`ancho` × `alto` m) con cenefa arriba. Trasera en z = 0, `en` = centro de su borde inferior. Mira a +Z.', op: { ancho: 2, alto: 0.6, color: '#ffffff', color2: '#4fc7d6', cenefa: '#e2453b' } }, (o) => {
  const p = new Pieza('cocina-azulejos', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.004], textura: tex.baldosa({ color: o.color, color2: o.color2, junta: '#9fb4c0', n: 4, metros: 0.6 }), sombra: true });
  p.caja({ tam: [o.ancho, 0.05, 0.015], en: [0, o.alto, 0], color: o.cenefa });
  return p.fin();
});
