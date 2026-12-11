import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Pared de ladrillo de callejón: caja de `largo` × `alto` × grosor 0,6, con la cara principal hacia +Z (se gira 90 / -90
// para que mire a +X / -X). `ventanas`: [[x, y, ancho, alto]] respecto al centro, con cristal que emite; `tuberia: true` pone un bajante.
registrar('comisaria_pared', {
  mundo: 'comun',
  desc: 'Pared de ladrillo con ventanas encendidas opcionales y bajante; cara a +Z.',
  op: { largo: 10, alto: 8, color: '#8c4636', ventanas: [], luz: '#ffbd63', tuberia: true },
}, (o) => {
  const p = new Pieza('comisaria_pared', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, f = 0.3;
  p.caja({ tam: [L, H, 0.6], color: o.color, textura: tex.ladrillo({ color: o.color, metros: 1.1 }) });
  p.caja({ tam: [L + 0.1, 0.5, 0.7], en: [0, 0, 0], color: '#5f5c72' });
  p.caja({ tam: [L + 0.2, 0.22, 0.8], en: [0, H, 0], color: '#6f6c84' });
  for (const [x, y, a, h] of o.ventanas) {
    p.caja({ tam: [a, h, 0.04], en: [x, y + h / 2, f + 0.02], centro: true, emite: o.luz, fuerza: 2.0, sombra: false });
    p.caja({ tam: [0.05, h, 0.06], en: [x, y + h / 2, f + 0.05], centro: true, color: '#e9e2d2' });
    p.caja({ tam: [a, 0.05, 0.06], en: [x, y + h * 0.6, f + 0.05], centro: true, color: '#e9e2d2' });
    p.caja({ tam: [a + 0.3, 0.1, 0.3], en: [x, y - 0.1, f + 0.1], color: '#6f6c84' });
  }
  if (o.tuberia) p.cilindro({ radio: 0.07, alto: H - 0.5, lados: 8, en: [L * 0.38, 0.1, f + 0.1], color: '#3b3f55' });
  return p.fin();
});
