// Plató cafeteria: paño de azulejos en damero para vestir el frente del mostrador (o una pared).
// Origen = centro de su borde de abajo; la trasera en z = 0 y la cara a +Z (ponlo 1 cm por delante del mueble).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cafeteria_azulejos', {
  mundo: 'comun',
  desc: 'Paño de azulejos en damero (`ancho` × `alto` m, 2 cm de grueso) con cenefa arriba. Trasera en z = 0, mira a +Z.',
  op: { ancho: 3, alto: 0.85, color: '#fff6e6', color2: '#ffd23f', cenefa: '#e23b3b', lado: 0.1 },
}, (o) => {
  const p = new Pieza('cafeteria_azulejos');
  const n = 8;
  p.caja({ tam: [o.ancho, o.alto, 0.02], en: [0, 0, 0.01], textura: tex.baldosa({ color: o.color, color2: o.color2, junta: '#c9b48a', n, metros: o.lado * n }) });
  p.caja({ tam: [o.ancho + 0.02, 0.06, 0.035], en: [0, o.alto - 0.03, 0.0175], color: o.cenefa });
  return p.fin();
});
