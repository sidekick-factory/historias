// Embarcadero de tablones: cubierta a 0,32 m sobre pilotes, bolardos y un escalón en el lado de tierra (+Z).
// Origen: centro de la cubierta en X y Z, a nivel del agua/arena. El agua queda hacia -Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('caribe_embarcadero', { mundo: 'comun', desc: 'Embarcadero de tablones de 8,4 × 1 m con pilotes, bolardos y escalón de acceso por +Z.', op: { largo: 8.4, ancho: 1.0, color: '#b57a3f' } }, (o) => {
  const p = new Pieza('caribe_embarcadero');
  const L = o.largo, W = o.ancho, tab = tex.tablones({ color: o.color, metros: 1.2 });
  p.caja({ tam: [L, 0.1, W], en: [0, 0.22, 0], textura: tab });
  p.caja({ tam: [L, 0.14, 0.12], en: [0, 0.1, -W / 2 + 0.1], color: '#6e4423' });          // viga de borde
  for (let x = -L / 2 + 0.4; x <= L / 2 - 0.3; x += 1.4) {
    p.cilindro({ radio: 0.1, alto: 0.95, lados: 8, en: [x, -0.6, -W / 2 + 0.08], color: '#6e4423' });
    p.cilindro({ radio: 0.1, alto: 0.7, lados: 8, en: [x, -0.4, W / 2 - 0.08], color: '#6e4423' });
  }
  for (const x of [-L / 2 + 0.35, 0.2, L / 2 - 0.35]) {                                          // bolardos con soga
    p.cilindro({ radio: 0.13, alto: 0.42, lados: 8, en: [x, 0.32, -W / 2 + 0.2], color: '#3b3b46' });
    p.cilindro({ radio: 0.18, alto: 0.08, lados: 8, en: [x, 0.7, -W / 2 + 0.2], color: '#3b3b46' });
    p.cilindro({ radio: 0.15, alto: 0.1, lados: 10, en: [x, 0.5, -W / 2 + 0.2], color: '#e8d9a8' });
  }
  p.caja({ tam: [L * 0.36, 0.17, 0.42], en: [L * 0.28, 0, W / 2 + 0.2], textura: tab });     // escalón hacia la arena
  // farolillo en un poste
  p.cilindro({ radio: 0.05, alto: 1.7, lados: 6, en: [L / 2 - 0.25, 0.3, W / 2 - 0.15], color: '#4a2f1b' });
  p.esfera({ radio: 0.17, en: [L / 2 - 0.25, 2.1, W / 2 - 0.15], lados: 10, color: '#ffd56b', emite: '#ffb33a', fuerza: 0.9 });
  return p.fin();
});
