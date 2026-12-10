// Pieza compartida del vídeo: el silbato de plástico de la caja de cereales. Mira a +Z; el largo va a lo largo de X
// (la boquilla amarilla a la izquierda, el tambor rojo a la derecha con su ventana negra a la vista).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('silbato', { mundo: 'comun', desc: 'Silbato de plástico rojo con tambor, ventana negra y boquilla amarilla en cuña (0,28 m, a lo largo de X) y anilla.',
  op: { largo: 0.28, color: '#e23b3b', boquilla: '#ffd23f' } }, (o) => {
  const p = new Pieza('silbato');
  const L = o.largo, r = L * 0.3;
  // tambor (disco de cara a la cámara)
  p.cilindro({ radio: r, alto: L * 0.3, gira: [90, 0, 0], en: [L * 0.22, r * 1.05, -L * 0.15], color: o.color, lados: 20 });
  // la ventana negra y la bolita de la pita (blanca) a la vista
  p.cilindro({ radio: r * 0.55, alto: 0.01, gira: [90, 0, 0], en: [L * 0.22, r * 1.05, L * 0.155], color: '#1b1020', lados: 16, tinta: false });
  p.esfera({ radio: r * 0.22, en: [L * 0.2, r * 1.0, L * 0.17], color: '#ffffff' });
  // boquilla en cuña, más fina que el tambor, con su ranura negra
  p.caja({ tam: [L * 0.5, r * 0.8, r * 1.1], en: [-L * 0.18, r * 0.65, 0], color: o.boquilla });
  p.caja({ tam: [L * 0.14, 0.01, r * 0.9], en: [-L * 0.18, r * 1.06, 0], color: '#2a1230', tinta: false });
  // anilla arriba del tambor
  p.cilindro({ radio: r * 0.32, alto: L * 0.06, gira: [90, 0, 0], en: [L * 0.32, r * 2.2, 0], color: '#ffd23f', lados: 12 });
  return p.fin();
});
