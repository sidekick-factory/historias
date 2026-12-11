// Ayudas compartidas por las piezas de la tienda (no registra nada).
import { util } from '../motor/src/motor.js';
export const { tono, mezclaColor, azar } = util;

export const PAÑOS = ['#c0392b', '#2e5fb8', '#e9a82c', '#2a9d6a', '#7a3fa0', '#d9622b', '#3a7ca5', '#8f2d56', '#5b8a3a', '#e8d9b0'];

/** Pila de prendas dobladas: `p` es una Pieza; `en` la base de la pila. */
export function pila(p, en, { ancho = 0.42, fondo = 0.3, n = 5, colores = PAÑOS, r, gira = 0 } = {}) {
  let y = en[1];
  for (let i = 0; i < n; i++) {
    const h = r.entre(0.05, 0.085), c = colores[Math.floor(r.entre(0, colores.length))];
    const dx = r.entre(-0.015, 0.015), dz = r.entre(-0.015, 0.015), w = ancho * r.entre(0.94, 1.04);
    p.caja({ tam: [w, h, fondo], en: [en[0] + dx, y, en[2] + dz], gira: gira + r.entre(-4, 4), color: c });
    p.caja({ tam: [w * 0.98, 0.012, 0.004], en: [en[0] + dx, y + h * 0.5, en[2] + dz + fondo / 2 + 0.002], gira, color: tono(c, 1.3), tinta: false, sombra: false });
    y += h;
  }
  return y;
}
