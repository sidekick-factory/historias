// mina_boca_tunel — boca de galería entibada contra la pared del fondo: negro profundo, lucecitas lejanas y raíles. Mira a +Z; espalda en z = 0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('mina_boca_tunel', { mundo: 'comun', desc: 'Boca de galería de mina con marco de madera y fondo oscuro con luces lejanas (para una pared; espalda en z=0).', op: { ancho: 2.0, alto: 2.6, color: '#b8672a' } }, (o) => {
  const p = new Pieza('mina_boca_tunel', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, g = 0.28, T = tex.madera({ color: o.color, metros: 1.5 });
  p.caja({ tam: [W - g, H - g * 0.5, 0.04], en: [0, 0, 0.02], color: '#0b0710', sombra: false, tinta: false });
  for (let i = 0; i < 5; i++) p.esfera({ radio: 0.05 - i * 0.006, lados: 6, en: [0.12 * (i % 2 ? 1 : -1) * (i * 0.1), 1.45 - i * 0.1, 0.06], emite: '#ffb25a', fuerza: 1.6, sombra: false, tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [g, H, 0.4], en: [s * (W / 2 - g / 2), 0, 0.2], textura: T });
  p.caja({ tam: [W, g, 0.44], en: [0, H - g, 0.22], textura: T });
  for (const z of [0.7, 1.4]) p.caja({ tam: [W + 0.4, 0.14, 0.14], en: [0, H + 0.0, z * 0.3], color: '#8a4d1f', tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.5, g * 0.6, 0.3], en: [s * (W / 2 - g - 0.2), H - g - 0.4, 0.2], centro: true, gira: [0, 0, s * 45], color: '#a15a24' });
  return p.fin();
});
