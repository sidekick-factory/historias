// Reja de celda: barrotes de hierro con travesaños. Hueco central abierto desde `baseHueco` hacia arriba (para ver la cara
// del preso); a los lados y por abajo los barrotes llegan al suelo. Mira a +Z, centrada en x, base en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carcel_reja', { mundo: 'comun', desc: 'Reja de celda con hueco central a la altura de la cara (barrotes a los lados y abajo). partes.cerrojo.', op: { ancho: 3.6, alto: 2.6, hueco: 1.0, baseHueco: 0.6, sep: 0.17, color: '#8089b8', color2: '#5a618f' } }, (o) => {
  const p = new Pieza('carcel_reja');
  const A = o.ancho, H = o.alto, h2 = o.hueco / 2, n = Math.round(A / o.sep);
  for (let i = 0; i <= n; i++) {
    const x = -A / 2 + (i * A) / n;
    const dentro = Math.abs(x) < h2 - 0.01;
    const alto = dentro ? o.baseHueco : H;
    p.cilindro({ radio: 0.035, alto, en: [x, 0, 0], color: o.color, lados: 8 });
  }
  // postes laterales y del hueco
  for (const x of [-A / 2, A / 2]) p.caja({ tam: [0.12, H + 0.1, 0.12], en: [x, 0, 0], color: o.color2 });
  for (const x of [-h2, h2]) p.caja({ tam: [0.09, H, 0.1], en: [x, 0, 0], color: o.color2 });
  // travesaños: arriba, a media altura de los lados, y la barra del hueco
  p.caja({ tam: [A + 0.12, 0.1, 0.1], en: [0, H, 0], color: o.color2 });
  p.caja({ tam: [A + 0.12, 0.09, 0.1], en: [0, 0.18, 0], color: o.color2 });
  p.caja({ tam: [o.hueco + 0.1, 0.09, 0.1], en: [0, o.baseHueco, 0], color: o.color2 });
  for (const s of [-1, 1]) p.caja({ tam: [A / 2 - h2, 0.09, 0.1], en: [s * (h2 + (A / 2 - h2) / 2), 1.4, 0], color: o.color2 });
  // cerrojo con su candado, en el poste derecho del hueco
  const c = p.parte('cerrojo', { en: [h2 + 0.02, 1.0, 0.09] });
  c.caja({ tam: [0.3, 0.07, 0.07], en: [0.1, -0.035, 0], color: '#2a2d44' });
  c.caja({ tam: [0.18, 0.2, 0.09], en: [0.2, -0.24, 0.02], color: '#c9962f' });
  c.cilindro({ radio: 0.055, alto: 0.1, en: [0.2, -0.04, 0], color: '#c9962f', lados: 10 });
  return p.fin();
});
