// Chimenea de taberna de piedra con fuego y luz cálida (2,2 m de ancho; espalda en z = 0, mira a +Z).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taberna_hogar', { mundo: 'comun', desc: 'Chimenea de piedra con leños y llamas que emiten y dan luz cálida.', op: { luz: true, fuerza: 2.2, alcance: 7, color: '#b9a58a' } }, (o) => {
  const p = new Pieza('taberna_hogar', { tinta: 'edificio' });
  p.muro({ tam: [2.2, 2.6, 0.5], huecos: [{ x: 0, y: 0, ancho: 1.2, alto: 1.05, arco: true }], textura: tex.sillares({ color: o.color }) });
  p.caja({ tam: [1.2, 1.05, 0.04], en: [0, 0, -0.2], color: '#1d1410', tinta: false });
  p.caja({ tam: [2.4, 0.08, 0.7], en: [0, 1.2, 0.1], color: '#7a4a28' });                        // repisa
  p.cilindro({ radio: 0.09, alto: 0.9, lados: 8, gira: [0, 0, 90], centro: true, en: [0, 0.12, 0.0], color: '#3a2414' });
  p.cilindro({ radio: 0.08, alto: 0.8, lados: 8, gira: [0, 25, 90], centro: true, en: [0.02, 0.26, -0.05], color: '#4a2e18' });
  for (const [x, h, c] of [[-0.2, 0.55, '#ff6a1a'], [0.05, 0.75, '#ff9a2e'], [0.28, 0.5, '#ffd23f']]) {
    p.cilindro({ radio: 0.14, radio2: 0.0, alto: h, lados: 7, en: [x, 0.3, -0.03], color: c, emite: c, fuerza: 2.0, tinta: false });
  }
  if (o.luz) p.luz({ en: [0, 0.6, 0.6], color: '#ffb04a', fuerza: o.fuerza, alcance: o.alcance, parpadea: true });
  return p.fin();
});
