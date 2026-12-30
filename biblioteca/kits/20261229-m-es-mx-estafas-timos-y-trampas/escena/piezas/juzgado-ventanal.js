// Pieza del plató juzgado: ventanal alto de contraluz (marco oscuro, cruceta, cristal que emite un verde azulado frío) para un
// hueco de `sala.huecos`. El origen es la cara interior del muro, en la base del hueco; el interior queda a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado_ventanal', {
  mundo: 'comun',
  desc: 'Ventanal alto (1,1 × 2,6 m) con marco oscuro, cruceta y cristal que brilla azul verdoso; `luz: true` da un charco frío. Interior a +Z.',
  op: { ancho: 1.1, alto: 2.6, marco: '#2a1a12', cristal: '#8fe8e2', luz: false, fuerza: 1.1 },
}, (o) => {
  const p = new Pieza('juzgado_ventanal');
  const W = o.ancho, H = o.alto, f = 0.09;
  p.caja({ tam: [W, H, 0.02], en: [0, 0, -0.14], color: o.cristal, emite: o.cristal, fuerza: o.fuerza, sombra: false, tinta: false });
  p.caja({ tam: [f, H, 0.12], en: [-W / 2 + f / 2, 0, -0.1], color: o.marco });
  p.caja({ tam: [f, H, 0.12], en: [W / 2 - f / 2, 0, -0.1], color: o.marco });
  p.caja({ tam: [W, f, 0.12], en: [0, 0, -0.1], color: o.marco });
  p.caja({ tam: [W, f, 0.12], en: [0, H - f, -0.1], color: o.marco });
  p.caja({ tam: [0.05, H, 0.1], en: [0, 0, -0.09], color: o.marco });
  for (const y of [H * 0.38, H * 0.7]) p.caja({ tam: [W, 0.05, 0.1], en: [0, y, -0.09], color: o.marco });
  p.caja({ tam: [W + 0.2, 0.07, 0.3], en: [0, -0.04, 0.06], color: '#6b4226' });
  if (o.luz) p.luz({ en: [0, H * 0.6, 0.5], color: '#8fe8e0', fuerza: 1.5, alcance: 6 });
  return p.fin();
});
