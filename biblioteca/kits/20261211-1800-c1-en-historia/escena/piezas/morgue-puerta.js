// Pieza de plató «morgue»: puerta batiente doble de hospital con ojos de buey (para un hueco de 1,6 × 2,2 m en un muro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_puerta', { mundo: 'comun', desc: 'Puerta batiente doble de hospital (1,6×2,2 m, centrada en x, espalda en z=0; encaja en un hueco) con ojos de buey, chapa y marco. partes.hoja_izq / hoja_der (rotation.y para abrir). `abierta` en grados.', op: { ancho: 1.6, alto: 2.2, color: '#2f8a6e', abierta: 0 } }, (o) => {
  const p = new Pieza('morgue_puerta');
  const W = o.ancho, H = o.alto, w = W / 2;
  p.caja({ tam: [W + 0.2, 0.1, 0.3], en: [0, H, 0.02], color: '#e8efe9' });
  p.caja({ tam: [0.1, H, 0.3], en: [-W / 2 - 0.05, 0, 0.02], color: '#e8efe9' });
  p.caja({ tam: [0.1, H, 0.3], en: [W / 2 + 0.05, 0, 0.02], color: '#e8efe9' });
  for (const s of [-1, 1]) {
    const h = p.parte(s < 0 ? 'hoja_izq' : 'hoja_der', { en: [s * W / 2, 0, 0.08], gira: [0, -s * o.abierta, 0] });
    const cx = -s * w / 2;
    h.caja({ tam: [w - 0.01, H - 0.02, 0.07], en: [cx, 0.01, 0], color: o.color });
    h.caja({ tam: [w - 0.01, 0.4, 0.085], en: [cx, 0.01, 0], color: '#cdd7df' });   // chapa de empuje
    h.cilindro({ radio: 0.22, alto: 0.085, lados: 14, gira: [90, 0, 0], centro: true, en: [cx, 1.5, 0], color: '#cdd7df' });
    h.cilindro({ radio: 0.17, alto: 0.09, lados: 14, gira: [90, 0, 0], centro: true, en: [cx, 1.5, 0.002], color: '#bfe3f2', emite: '#7fb7d6', fuerza: 0.5, tinta: false });
    h.caja({ tam: [0.05, 0.4, 0.04], en: [cx - s * (w / 2 - 0.12), 0.9, 0.06], color: '#e6edf2' });
  }
  return p.fin();
});
