// Radio de campaña con micrófono de mesa. El origen va sobre el tablero (y = alto de la mesa); mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('midway_microfono', { mundo: 'comun', desc: 'Equipo de radio de campaña (caja verde oliva con diales, altavoz y antena de hilo) con micrófono de mesa de pie; para poner sobre una mesa (y = tablero), 1,1 m de ancho.', op: { color: '#5b6b3a' } }, (o) => {
  const p = new Pieza('midway_microfono');
  const c = o.color;
  // radio
  p.caja({ tam: [0.62, 0.34, 0.3], en: [-0.2, 0.0, -0.05], color: c });
  p.caja({ tam: [0.56, 0.28, 0.02], en: [-0.2, 0.03, 0.11], color: tono(c, 0.7) });
  p.cilindro({ radio: 0.1, alto: 0.02, en: [-0.38, 0.17, 0.125], gira: [90, 0, 0], centro: true, lados: 16, color: '#2a2a2a' });
  p.cilindro({ radio: 0.1, alto: 0.02, en: [-0.38, 0.17, 0.14], gira: [90, 0, 0], centro: true, lados: 16, color: '#d6d2c0' });
  p.caja({ tam: [0.28, 0.1, 0.02], en: [-0.12, 0.2, 0.125], color: '#f2e6a8' });             // escala del dial
  p.caja({ tam: [0.01, 0.1, 0.01], en: [-0.14, 0.2, 0.14], color: '#d11f1f' });
  for (const [x, col] of [[-0.02, '#d11f1f'], [0.06, '#e8e8e8'], [0.14, '#e8e8e8']]) p.cilindro({ radio: 0.035, alto: 0.04, en: [x - 0.1, 0.07, 0.13], gira: [90, 0, 0], centro: true, lados: 10, color: col });
  p.caja({ tam: [0.08, 0.02, 0.08], en: [-0.38, 0.34, 0.0], color: '#222' });
  p.cilindro({ radio: 0.008, alto: 1.1, en: [-0.46, 0.34, -0.1], lados: 5, color: '#2a2a2a' });      // antena
  p.tubo({ puntos: [[-0.46, 1.4, -0.1], [-0.9, 1.2, -0.3], [-1.3, 0.5, -0.6]], radio: 0.006, curva: false, lados: 4, color: '#2a2a2a' });
  // micrófono (pie, varilla y cabeza con rejilla)
  p.cilindro({ radio: 0.14, radio2: 0.1, alto: 0.04, en: [0.28, 0, 0.06], lados: 14, color: '#2b2d33' });
  p.cilindro({ radio: 0.018, alto: 0.34, en: [0.28, 0.04, 0.06], lados: 6, color: '#8a8f99' });
  p.cilindro({ radio: 0.05, alto: 0.1, en: [0.28, 0.34, 0.06], lados: 12, color: '#2b2d33' });
  p.esfera({ radio: 0.095, en: [0.28, 0.5, 0.06], lados: 14, color: '#9aa1ad' });
  p.torno({ perfil: [[0.0001, 0], [0.098, 0.0], [0.098, 0.01]], lados: 12, en: [0.28, 0.5, 0.06], color: '#333' });
  p.cilindro({ radio: 0.099, alto: 0.015, en: [0.28, 0.5, 0.06], centro: true, lados: 14, color: '#2b2d33' });
  p.tubo({ puntos: [[0.28, 0.02, 0.1], [0.45, 0.01, 0.2], [0.5, 0.01, 0.0]], radio: 0.01, lados: 4, color: '#1a1a1a' });
  // auriculares sobre la radio
  p.tubo({ puntos: [[-0.3, 0.34, 0.05], [-0.25, 0.46, 0.05], [-0.14, 0.34, 0.05]], radio: 0.012, lados: 5, color: '#1a1a1a' });
  p.cilindro({ radio: 0.05, alto: 0.03, en: [-0.3, 0.34, 0.05], lados: 10, color: '#c0392b' });
  p.cilindro({ radio: 0.05, alto: 0.03, en: [-0.14, 0.34, 0.05], lados: 10, color: '#c0392b' });
  return p.fin();
});
