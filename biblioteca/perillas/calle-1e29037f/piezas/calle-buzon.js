// Plató calle: buzón de correos de calle, azul, de patas y techo redondo, con «CORREO» en blanco al frente.
// La trampilla de la boca es partes.trampilla (bisagra abajo, abre con rotation.x positiva hacia la cámara);
// la puerta de recogida, abajo al frente, es partes.puerta (bisagra a la izquierda, abre con rotation.y negativa).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('calle_buzon', { mundo: 'actual', desc: 'Buzón de correos de calle azul (0,6 × 0,5 m, 1,3 de alto) sobre cuatro patas, techo redondo, boca con trampilla (partes.trampilla) y puerta de recogida (partes.puerta). Mira a +Z.',
  op: { color: '#2a5fd6', texto: 'CORREO', colorTexto: '#ffffff' } }, (o) => {
  const p = new Pieza('calle_buzon');
  const W = 0.6, D = 0.5, y0 = 0.3, H = 0.72, R = W / 2;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, y0 + 0.02, 0.05], en: [sx * (W / 2 - 0.05), 0, sz * (D / 2 - 0.05)], color: tono(o.color, 0.6) });
  for (const sx of [-1, 1]) p.caja({ tam: [0.08, 0.02, D], en: [sx * (W / 2 - 0.05), 0, 0], color: tono(o.color, 0.6), funde: true });
  p.caja({ tam: [W, H, D], en: [0, y0, 0], color: o.color });
  p.cilindro({ radio: R, alto: D, lados: 20, arco: 180, centro: true, en: [0, y0 + H, 0], gira: [0, 90, 90], color: o.color, funde: true });
  // cartel del frente
  p.cartel({ texto: o.texto, tam: [W * 0.86, 0.15], en: [0, y0 + H * 0.42, D / 2 + 0.006], fondo: tono(o.color, 0.85), colorTexto: o.colorTexto, borde: tono(o.color, 0.6) });
  // trampilla de la boca, con su asa
  const t = p.parte('trampilla', { en: [0, y0 + H + 0.02, D / 2 + 0.008] });
  t.caja({ tam: [W * 0.74, 0.17, 0.025], en: [0, 0, 0], color: tono(o.color, 1.12) });
  t.caja({ tam: [0.2, 0.03, 0.04], en: [0, 0.13, 0.02], color: '#c9ced8' });
  // puerta de recogida (abajo)
  const pu = p.parte('puerta', { en: [-W * 0.38, y0 + 0.05, D / 2 + 0.006] });
  pu.caja({ tam: [W * 0.76, 0.18, 0.02], en: [W * 0.38, 0, 0], color: tono(o.color, 0.92) });
  pu.cilindro({ radio: 0.025, alto: 0.02, lados: 10, centro: true, en: [W * 0.66, 0.09, 0.015], gira: [90, 0, 0], color: '#f2c230' });
  return p.fin();
});
