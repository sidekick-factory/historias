// Techo de la sala del piso (el de la sala no se dibuja con este motor), con moldura y florón.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('piso_techo', {
  mundo: 'comun',
  desc: 'Techo de yeso de una sala de `ancho` × `fondo` m a la altura `alto` (por defecto 7 × 6 × 2,8). Mira hacia abajo.',
  op: { ancho: 7, fondo: 6, alto: 2.8, color: '#efe3cc' },
}, (o) => {
  const p = new Pieza('piso_techo', { tinta: 'suelo' });
  p.caja({ tam: [o.ancho + 0.3, 0.06, o.fondo + 0.3], en: [0, o.alto, 0], textura: tex.enlucido({ color: o.color }), emite: '#8a7fb0', fuerza: 0.3, tinta: false });
  p.cilindro({ radio: 0.28, alto: 0.04, en: [0.2, o.alto - 0.04, -0.6], lados: 18, color: '#f6efe0' });
  p.caja({ tam: [o.ancho, 0.07, 0.07], en: [0, o.alto - 0.07, -o.fondo / 2 + 0.04], color: '#f6efe0' });
  return p.fin();
});
