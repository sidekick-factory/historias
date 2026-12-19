// Foco de teatro colgado de una barra: cable desde `alto`, cuerpo oscuro con portezuelas y lente que emite, y su charco de luz.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mente_foco', { mundo: 'comun', desc: 'Foco de teatro colgado (cable hasta `alto`, lente a `alto - caida`) que da un charco de luz hacia abajo.', op: { alto: 7.6, caida: 1.4, color: '#2b2638', colorLuz: '#ffd28a', luz: true, fuerza: 3, alcance: 12, tam: 1 } }, (o) => {
  const p = new Pieza('mente_foco');
  const y = o.alto - o.caida, s = o.tam;
  p.cilindro({ radio: 0.025, alto: o.caida, lados: 6, en: [0, y, 0], color: '#161320' });
  p.caja({ tam: [0.7 * s, 0.07, 0.07], en: [0, o.alto - 0.07, 0], color: '#161320' });
  p.caja({ tam: [0.5 * s, 0.42 * s, 0.5 * s], en: [0, y - 0.1, 0], color: o.color });                       // cuerpo
  p.cilindro({ radio: 0.2 * s, radio2: 0.26 * s, alto: 0.2 * s, lados: 14, en: [0, y - 0.3 * s, 0], color: '#5a4a78' });   // tulipa hacia abajo
  p.cilindro({ radio: 0.2 * s, alto: 0.04, lados: 14, en: [0, y - 0.31 * s, 0], color: '#fff1c4', emite: '#ffe9a8', fuerza: 3.2, tinta: false });   // lente
  for (const [dx, dz, r] of [[0.27, 0, 90], [-0.27, 0, 90], [0, 0.27, 0], [0, -0.27, 0]]) p.caja({ tam: [r ? 0.03 : 0.46 * s, 0.2 * s, r ? 0.46 * s : 0.03], en: [dx * s, y - 0.5 * s, dz * s], gira: [0, 0, dx ? (dx > 0 ? -14 : 14) : 0], color: '#161320' });
  if (o.luz) p.luz({ en: [0, y - 0.6 * s, 0], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
