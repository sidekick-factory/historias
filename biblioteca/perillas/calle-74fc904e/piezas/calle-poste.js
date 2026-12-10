// Poste telefónico de madera (7 m) con dos travesaños, aisladores y cables caídos hacia +X. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_poste', { mundo: 'comun', desc: 'Poste telefónico de madera con travesaños, aisladores y cables (largo del cable hacia +X).',
  op: { alto: 7, color: '#6b4a2e', cable: 8 } }, (o) => {
  const p = new Pieza('calle_poste');
  p.cilindro({ radio: 0.14, radio2: 0.11, alto: o.alto, en: [0, 0, 0], color: o.color, lados: 10 });
  for (const [dy, ancho] of [[0.35, 1.6], [1.15, 1.2]]) {
    const y = o.alto - dy;
    p.caja({ tam: [ancho, 0.1, 0.1], en: [0, y, 0.12], color: '#7b5636' });
    for (const k of [-0.5, -0.17, 0.17, 0.5]) {
      const x = k * ancho / 1.0 * 0.95;
      p.cilindro({ radio: 0.04, alto: 0.12, en: [x, y + 0.1, 0.12], color: '#7fd1c0', lados: 8 });
      p.tubo({ puntos: [[x, y + 0.2, 0.12], [x + o.cable * 0.5, y - 0.1, 0.12], [x + o.cable, y + 0.2, 0.12]], radio: 0.012, curva: true, color: '#1d1a24', tinta: false });
    }
  }
  // escalones de trepar
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.4, 0.04, 0.04], en: [0, 1.8 + i * 0.6, 0.14], color: '#4a4f5c', tinta: false });
  return p.fin();
});
