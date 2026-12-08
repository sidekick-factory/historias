// Pieza del plató campamento: la gran iglesia de la ciudad (Santa Sofía de dibujos) para el fondo, detrás de las murallas.
// Base de 34 × 30 m, cuerpo alto, tambor con ventanas, cúpula de plomo azulada, dos semicúpulas y cuatro contrafuertes.
// Unos 34 m de alto a escala 1 (con `escala: 1.5`, ~50 m). La fachada mira a +Z.
//   ['campamento-cupula', { en: [14, 0, -75], escala: 1.5, id: 'cupula' }]
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('campamento-cupula', {
  mundo: 'medieval',
  desc: 'Gran iglesia de cúpula (Santa Sofía de dibujos) para el fondo: base 34 × 30 m, ~34 m de alto. Mira a +Z.',
  op: { color: '#eaa77c', cupula: '#7f93c9', ventana: '#2b2438', cruz: '#f2c230' },
}, (o) => {
  const p = new Pieza('campamento-cupula', { tinta: 'edificio' });
  const muro = tex.enlucido({ color: o.color, metros: 6 });
  const muro2 = tex.enlucido({ color: '#f2bd8e', metros: 6 });
  const plomo = tex.chapa({ color: o.cupula });
  // base y cuerpo central
  p.caja({ tam: [34, 13, 30], textura: muro });
  p.caja({ tam: [22, 9, 22], en: [0, 13, 0], textura: muro2 });
  // contrafuertes en las esquinas del cuerpo central
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [4.5, 19, 4.5], en: [sx * 12, 0, sz * 12], textura: muro });
  // semicúpulas delante y detrás (sobre el cuerpo bajo)
  for (const sz of [-1, 1]) p.esfera({ radio: 8, media: true, achata: 0.75, en: [0, 13, sz * 9], lados: 24, textura: plomo });
  // tambor con su anillo de ventanas
  p.cilindro({ radio: 9.5, alto: 3.4, lados: 32, en: [0, 22, 0], textura: muro2 });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    p.caja({ tam: [0.9, 1.9, 0.3], en: [Math.sin(a) * 9.55, 22.7, Math.cos(a) * 9.55], gira: (a * 180) / Math.PI, color: o.ventana, funde: true });
  }
  // la cúpula
  p.esfera({ radio: 10.2, media: true, achata: 0.62, en: [0, 25.3, 0], lados: 32, textura: plomo });
  p.cilindro({ radio: 0.35, alto: 1.6, lados: 8, en: [0, 31.4, 0], color: o.cruz });
  p.caja({ tam: [0.35, 2.2, 0.35], en: [0, 32.8, 0], color: o.cruz });
  p.caja({ tam: [1.4, 0.35, 0.35], en: [0, 34.0, 0], color: o.cruz });
  // ventanas de la fachada (arcos oscuros)
  for (let i = -2; i <= 2; i++) p.caja({ tam: [1.6, 3.4, 0.2], en: [i * 5.5, 4.5, 15.05], color: o.ventana });
  for (let i = -1; i <= 1; i++) p.caja({ tam: [1.4, 2.6, 0.2], en: [i * 5, 16, 11.05], color: o.ventana });
  return p.fin();
});
