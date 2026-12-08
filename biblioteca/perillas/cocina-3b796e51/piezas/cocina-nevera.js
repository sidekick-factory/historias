// Plató cocina: nevera de los sesenta, de esquinas redondas, con tirador de palanca cromado.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-nevera', { mundo: 'cocina', desc: 'Nevera de los sesenta (0,8 × 0,7 m; 1,75 de alto) de esquinas redondas: puerta grande y congelador arriba, tirador de palanca cromado, placa con la marca. Frente a +Z; `en` = centro de la base.', op: { color: '#f49ab0', ancho: 0.8, alto: 1.75, fondo: 0.7 } }, (o) => {
  const p = new Pieza('cocina-nevera');
  const W = o.ancho, H = o.alto, F = o.fondo, r = 0.16;
  const forma = [];
  forma.push([-W / 2, 0.08], [W / 2, 0.08]);
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; forma.push([W / 2 - r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 + (i / 6) * Math.PI / 2; forma.push([-W / 2 + r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  p.extrusion({ forma, fondo: F, en: [0, 0, 0], color: o.color });
  p.caja({ tam: [W - 0.08, 0.08, F - 0.1], en: [0, 0, -0.04], color: '#2a3140' });                       // zócalo
  p.caja({ tam: [W - 0.06, 0.012, 0.01], en: [0, H * 0.7, F / 2 + 0.004], color: '#c75f78', tinta: false });  // raya del congelador
  p.caja({ tam: [0.06, 0.32, 0.06], en: [W / 2 - 0.1, H * 0.48, F / 2 + 0.02], color: '#e3e7ee' });           // palanca
  p.caja({ tam: [0.05, 0.14, 0.05], en: [W / 2 - 0.1, H * 0.76, F / 2 + 0.02], color: '#e3e7ee' });
  p.caja({ tam: [0.26, 0.06, 0.01], en: [0, H * 0.62, F / 2 + 0.006], color: '#d8dde6' });                   // placa
  p.caja({ tam: [W - 0.1, 0.05, 0.01], en: [0, 0.12, F / 2 + 0.006], color: '#d8dde6', tinta: false });      // rejilla
  return p.fin();
});
