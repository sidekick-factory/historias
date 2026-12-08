// Mostrador largo de taberna (alto 0,92 m; frente a +Z; centrado en x; z de -0,35 a +0,35): tablero grueso, frente de
// tablones, riel de latón a los pies, grifos y un barrilete detrás.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taberna_mostrador', { mundo: 'comun', desc: 'Mostrador de taberna (0,92 m de alto, 0,7 de fondo) con riel de latón y grifos.', op: { largo: 4.2, madera: '#8a5530', tablero: '#b5733a', laton: '#f0b93a' } }, (o) => {
  const p = new Pieza('taberna_mostrador');
  const L = o.largo, A = 0.92;
  // cuerpo y frente de tablones verticales
  p.caja({ tam: [L, A - 0.06, 0.62], en: [0, 0, -0.04], textura: tex.tablones({ color: o.madera, tablas: 8, metros: 1.2 }) });
  const n = Math.round(L / 0.42);
  for (let i = 0; i < n; i++) {
    p.caja({ tam: [0.05, A - 0.2, 0.03], en: [-L / 2 + (i + 0.5) * (L / n), 0.1, 0.285], color: '#5e3818', tinta: false });
  }
  // tablero con vuelo
  p.caja({ tam: [L + 0.16, 0.07, 0.76], en: [0, A - 0.07, 0], color: o.tablero, textura: tex.madera({ color: o.tablero }) });
  // zócalo oscuro y riel de latón
  p.caja({ tam: [L + 0.04, 0.1, 0.66], en: [0, 0, -0.04], color: '#3b2312' });
  p.cilindro({ radio: 0.035, alto: L - 0.1, lados: 8, gira: [0, 0, 90], centro: true, en: [0, 0.2, 0.42], color: o.laton, emite: '#ffcf66', fuerza: 0.12 });
  for (let i = 0; i <= 4; i++) p.cilindro({ radio: 0.022, alto: 0.2, lados: 6, en: [-L / 2 + 0.3 + i * (L - 0.6) / 4, 0.02, 0.42], color: o.laton });
  // grifos de latón sobre el tablero (lado izquierdo)
  for (let i = 0; i < 3; i++) {
    const x = -L / 2 + 0.55 + i * 0.28;
    p.cilindro({ radio: 0.03, alto: 0.22, lados: 8, en: [x, A, -0.18], color: o.laton, emite: '#ffcf66', fuerza: 0.1 });
    p.cilindro({ radio: 0.018, alto: 0.12, lados: 6, gira: [90, 0, 0], en: [x, A + 0.2, -0.12], color: o.laton });
    p.cilindro({ radio: 0.035, radio2: 0.02, alto: 0.1, lados: 8, en: [x, A + 0.2, -0.2], color: ['#c0392b', '#2456c8', '#2fa866'][i] });
  }
  return p.fin();
});
