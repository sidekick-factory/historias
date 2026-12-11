import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from './tienda-comun.js';

registrar('tienda_maniqui', { mundo: 'comun', desc: 'Maniquí de sastre (1,75 m) con una casaca de uniforme puesta y un casco de pincho; mira a +Z.', op: { color: '#2e5fb8', vuelta: '#c0392b', casco: true } }, (o) => {
  const p = new Pieza('tienda_maniqui');
  const MAD = '#6b4426';
  p.cilindro({ radio: 0.28, radio2: 0.24, alto: 0.05, lados: 14, color: MAD });
  p.cilindro({ radio: 0.03, alto: 0.78, lados: 8, en: [0, 0.05, 0], color: MAD });
  // torso de tela con casaca
  p.torno({ perfil: [[0.08, 0.8], [0.2, 0.9], [0.23, 1.1], [0.2, 1.3], [0.17, 1.42], [0.06, 1.48]], lados: 14, en: [0, 0, 0], color: o.color });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.055, alto: 0.7, lados: 8, en: [s * 0.27, 0.74, 0.02], gira: [0, 0, s * 8], color: o.color });
    p.caja({ tam: [0.1, 0.05, 0.1], en: [s * 0.3, 0.72, 0.02], color: o.vuelta });
    p.caja({ tam: [0.14, 0.03, 0.12], en: [s * 0.2, 1.4, 0], gira: [0, 0, s * -14], color: '#f2c230', tinta: false });
  }
  p.caja({ tam: [0.1, 0.5, 0.012], en: [0, 0.85, 0.215], color: o.vuelta, tinta: false });
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.cilindro({ radio: 0.02, alto: 0.012, lados: 8, gira: [90, 0, 0], centro: true, en: [s * 0.055, 1.28 - i * 0.1, 0.2], color: '#f2c230', tinta: false });
  p.cilindro({ radio: 0.09, radio2: 0.08, alto: 0.08, lados: 12, en: [0, 1.44, 0], color: o.vuelta });
  p.cilindro({ radio: 0.03, alto: 0.12, lados: 8, en: [0, 1.5, 0], color: MAD });
  p.esfera({ radio: 0.11, en: [0, 1.67, 0], lados: 14, color: '#e8c9a0' });
  if (o.casco) {
    p.torno({ perfil: [[0.0, 0.14], [0.11, 0.1], [0.14, 0.02], [0.17, 0], [0.16, -0.02]], lados: 16, en: [0, 1.72, 0], color: '#8e98ab' });
    p.cilindro({ radio: 0.02, radio2: 0, alto: 0.12, lados: 8, en: [0, 1.85, 0], color: '#f2c230' });
  }
  return p.fin();
});
