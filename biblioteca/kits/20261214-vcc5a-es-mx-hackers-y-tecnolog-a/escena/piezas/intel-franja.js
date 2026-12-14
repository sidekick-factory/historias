// intel_franja: banda de color fina para pared (trasera en z = 0, centrada en su largo; `en` es el borde inferior).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('intel_franja', { mundo: 'actual', desc: 'Banda de color de pared (largo × alto), pegada a 1 cm de la pared.', op: { largo: 6, alto: 0.12, color: '#d62f2f' } }, (o) => {
  const p = new Pieza('intel_franja', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, o.alto, 0.012], en: [0, 0, 0], color: o.color, sombra: false });
  return p.fin();
});

// intel_luz: una luz puntual suelta sin forma (para el charco del ventanal). `en` es el punto de luz.
registrar('intel_luz', { mundo: 'actual', desc: 'Luz puntual invisible (charco de luz del ventanal).', op: { color: '#ffd9a8', fuerza: 1.6, alcance: 7 } }, (o) => {
  const p = new Pieza('intel_luz');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
