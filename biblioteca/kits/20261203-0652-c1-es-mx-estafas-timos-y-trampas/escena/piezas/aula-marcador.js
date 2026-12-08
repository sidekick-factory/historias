import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Marcador de subasta: panel grande con la cifra, sobre dos patas, con bombillas arriba. Mira a +Z. Base en y = 0.
registrar('aula_marcador', { mundo: 'comun', desc: 'Marcador gigante de subasta (1,9 x 1,1 m, cifra enorme) sobre patas.', op: { texto: '$204', ancho: 1.9, alto: 1.1, fondo: '#0f8a5f', colorTexto: '#ffe14a', marco: '#c0392b', patas: 0.45 } }, (o) => {
  const p = new Pieza('aula_marcador');
  const W = o.ancho, H = o.alto, y0 = o.patas;
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, y0 + 0.05, 0.1], en: [s * (W / 2 - 0.2), 0, 0], color: '#3f4254' });
    p.caja({ tam: [0.5, 0.06, 0.5], en: [s * (W / 2 - 0.2), 0, 0], color: '#2c2e3a', funde: true });
  }
  p.caja({ tam: [W, H, 0.14], en: [0, y0, 0], color: o.marco });
  p.cartel({ texto: o.texto, tam: [W - 0.2, H - 0.2], en: [0, y0 + H / 2, 0.075], fondo: o.fondo, colorTexto: o.colorTexto, borde: '#0a4d36' });
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.04, lados: 8, en: [-W / 2 + 0.15 + i * ((W - 0.3) / 8), y0 + H - 0.05, 0.09], color: '#fff3b0', emite: '#ffe680', fuerza: 1.6, tinta: false });
  return p.fin();
});
