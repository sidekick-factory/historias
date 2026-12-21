// Cartelón gigante sobre la calle: dos postes de acero, marco, letrero legible a 10 m con focos arriba. Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('calle_cartelon', { mundo: 'actual', desc: 'Cartelón de 9 × 2,7 m sobre dos postes altos (el letrero entre 3,2 y 5,9 m), con focos. Mira a +Z; el texto no recibe luz.', op: { texto: '4 300 000 000', ancho: 9, alto: 2.7, base: 3.2, fondo: '#241a8c', colorTexto: '#ffe84a', acero: '#3b4a7a', borde: '#ff3d81' } }, (o) => {
  const p = new Pieza('calle_cartelon');
  const W = o.ancho, H = o.alto, y0 = o.base, yc = y0 + H / 2;
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.2, radio2: 0.2, alto: 0.3, lados: 10, en: [sx * (W / 2 + 0.1), 0, -0.2], color: '#59607f' });
    p.caja({ tam: [0.28, y0 + H + 0.5, 0.28], en: [sx * (W / 2 + 0.1), 0.3, -0.2], color: o.acero });
    p.caja({ tam: [0.36, 0.2, 0.36], en: [sx * (W / 2 + 0.1), y0 + H + 0.8, -0.2], color: '#59607f' });
  }
  // armazón
  p.caja({ tam: [W + 0.9, H + 0.5, 0.3], en: [0, yc, -0.12], centro: true, color: '#4a5a8f' });
  p.caja({ tam: [W + 0.3, H + 0.3, 0.06], en: [0, yc, 0.06], centro: true, color: o.borde });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, yc, 0.1], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, yc, -0.4], gira: 180, fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde, funde: true });
  // pasarela y focos
  p.caja({ tam: [W + 0.6, 0.06, 0.6], en: [0, y0 + H + 0.32, 0.1], centro: true, color: '#3a3f5c' });
  for (let i = 0; i < 5; i++) {
    const x = -W / 2 + 0.9 + i * (W - 1.8) / 4;
    p.caja({ tam: [0.14, 0.14, 0.4], en: [x, y0 + H + 0.62, 0.35], centro: true, gira: [28, 0, 0], color: '#2a2d3d' });
    p.caja({ tam: [0.1, 0.1, 0.05], en: [x, y0 + H + 0.57, 0.55], centro: true, gira: [28, 0, 0], emite: '#fff4c8', fuerza: 3, sombra: false });
  }
  return p.fin();
});
