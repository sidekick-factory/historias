// Pieza: hoja de puerta de cristal con marco blanco (bisagra a la izquierda, abre con partes.hoja.rotation.y). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('departamento_hoja', {
  mundo: 'comun',
  desc: 'Hoja de puerta acristalada de balcón (0,75 x 2,25 m) con cuarterones; la bisagra está en su borde izquierdo; partes.hoja gira en Y. `abierta` en grados.',
  op: { ancho: 0.75, alto: 2.25, marco: '#f4ecd8', abierta: 0, lado: 1 },
}, (o) => {
  const p = new Pieza('departamento_hoja');
  const h = p.parte('hoja', { en: [0, 0, 0], gira: -o.abierta * o.lado });
  const W = o.ancho, H = o.alto, g = 0.07;
  h.caja({ tam: [g, H, 0.06], en: [0, 0, 0], color: o.marco });
  h.caja({ tam: [g, H, 0.06], en: [W - g, 0, 0], color: o.marco, funde: true });
  h.caja({ tam: [W, g, 0.06], en: [0, 0, 0], color: o.marco, funde: true });
  h.caja({ tam: [W, g, 0.06], en: [0, H - g, 0], color: o.marco, funde: true });
  h.caja({ tam: [W, 0.05, 0.05], en: [0, H * 0.45, 0], color: o.marco, funde: true });
  h.caja({ tam: [0.04, H - 2 * g, 0.05], en: [W / 2 - 0.02, g, 0], color: o.marco, funde: true });
  h.cristal({ tam: [W - 2 * g, H - 2 * g], en: [W / 2, H / 2, 0], opacidad: 0.25 });
  h.esfera({ radio: 0.035, en: [W - 0.12, 1.0, 0.07], color: '#e0a526' });
  return p.fin();
});
