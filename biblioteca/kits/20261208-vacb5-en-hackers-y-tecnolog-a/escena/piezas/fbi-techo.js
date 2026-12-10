import { Pieza, registrar } from '../motor/src/motor.js';

// Techo liso (losa fina) a `alto` m. Centrado.
registrar('fbi_techo', { mundo: 'actual', desc: 'Techo de la oficina (7,5 x 6,5) a 3 m.', op: { ancho: 7.5, fondo: 6.5, alto: 3, color: '#f4f1ff' } }, (o) => {
  const p = new Pieza('fbi_techo', { tinta: 'suelo' });
  p.caja({ tam: [o.ancho, 0.08, o.fondo], en: [0, o.alto, 0], color: o.color, emite: '#cdd6ee', fuerza: 0.8, tinta: false });
  return p.fin();
});
