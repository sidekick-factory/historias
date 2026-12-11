// mina_viga — portal de entibado de madera de mina: dos postes, un dintel y dos tornapuntas. Mira a +Z, centrado en x.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('mina_viga', { mundo: 'comun', desc: 'Portal de madera de mina (postes + dintel + tornapuntas). `ancho` 3,6, `alto` 3,4.', op: { ancho: 3.6, alto: 3.4, color: '#b8672a', grueso: 0.3 } }, (o) => {
  const p = new Pieza('mina_viga', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, g = o.grueso, T = tex.madera({ color: o.color, metros: 1.5 });
  for (const s of [-1, 1]) {
    p.caja({ tam: [g, H, g], en: [s * (W / 2 - g / 2), 0, 0], textura: T });
    p.caja({ tam: [g * 1.5, 0.12, g * 1.5], en: [s * (W / 2 - g / 2), 0, 0], color: '#6e4220' });
  }
  p.caja({ tam: [W, g, g * 1.1], en: [0, H - g, 0], textura: T });
  const L = Math.hypot(0.9, 0.9);
  for (const s of [-1, 1]) p.caja({ tam: [L, g * 0.6, g * 0.7], en: [s * (W / 2 - g - 0.45), H - g - 0.45, 0.02], centro: true, gira: [0, 0, s * 45], color: '#a15a24' });
  p.caja({ tam: [W * 0.9, 0.08, 0.5], en: [0, H - g - 0.02, -0.4], color: '#8a4d1f', funde: false });
  return p.fin();
});
