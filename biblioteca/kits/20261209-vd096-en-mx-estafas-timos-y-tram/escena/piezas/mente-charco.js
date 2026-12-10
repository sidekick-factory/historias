import { Pieza, registrar } from '../motor/src/motor.js';

// Charco de luz en el suelo: disco que emite (un poco) con su luz puntual encima. Cálido sobre Ruben, frío en el resto.
registrar('mente_charco', { mundo: 'comun', desc: 'Charco de luz en el suelo con foco.', op: { radio: 1.2, color: '#ffb347', luz: '#ffc27a', fuerza: 2.4, alto: 3.2, alcance: 7, nivel: 0 } }, (o) => {
  const p = new Pieza('mente_charco', { tinta: 'suelo' });
  p.cilindro({ radio: o.radio, alto: 0.005, lados: 40, en: [0, 0.07 + o.nivel, 0], color: o.color, emite: o.color, fuerza: 0.55, tinta: false, sombra: false });
  p.cilindro({ radio: o.radio * 0.62, alto: 0.005, lados: 40, en: [0, 0.075 + o.nivel, 0], color: o.color, emite: o.color, fuerza: 0.8, tinta: false, sombra: false });
  if (o.fuerza > 0) p.luz({ en: [0, o.alto, 0.3], color: o.luz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
