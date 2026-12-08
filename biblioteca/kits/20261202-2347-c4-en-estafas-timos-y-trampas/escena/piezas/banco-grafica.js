// banco · pizarra de presentación con dos barras: «USA» bajita y «RECEIPTS» enorme que se sale del marco por arriba.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('banco-grafica', {
  mundo: 'dinero',
  desc: 'Pizarra de papel crema en caballete (1,7 × 1,3 m; tablero de y 1,05 a 2,35) con dos barras 3D: «USA» azul bajita (0,24 m) y «RECEIPTS» naranja que sube hasta y 3,3 con flecha, saliéndose del marco. Mira a +Z. partes.usa y partes.receipts (pivote en su base: scale.y las hace crecer desde 0). Los rótulos no son partes.',
  op: { ancho: 1.7, alto: 1.3, base: 1.05, tope: 3.3, marco: '#8a5a34', papel: '#f7eed5', colorUsa: '#2f6fe0', colorReceipts: '#ff7a1a', tinta: '#1f2a44' },
}, (o) => {
  const p = new Pieza('banco-grafica');
  const W = o.ancho, H = o.alto, y0 = o.base, mad = tex.madera({ color: o.marco });
  const oscuro = util.tono(o.marco, 0.75);
  // caballete
  for (const sx of [-1, 1]) p.tubo({ puntos: [[sx * W * 0.42, 0, 0.22], [sx * W * 0.36, y0 + H + 0.25, -0.02]], radio: 0.035, lados: 6, curva: false, color: oscuro });
  p.tubo({ puntos: [[0, 0, -0.7], [0, y0 + H + 0.1, -0.08]], radio: 0.035, lados: 6, curva: false, color: oscuro });
  p.caja({ tam: [W * 0.95, 0.06, 0.2], en: [0, y0 - 0.08, 0.08], textura: mad });   // repisa
  // tablero
  p.caja({ tam: [W + 0.12, H + 0.12, 0.05], en: [0, y0 - 0.06, 0], textura: mad });
  p.caja({ tam: [W, H, 0.01], en: [0, y0, 0.03], color: o.papel, funde: true });
  // ejes y rayitas de escala
  const xb = -W / 2 + 0.16, yb = y0 + 0.12;
  p.caja({ tam: [0.025, H - 0.22, 0.01], en: [xb, yb, 0.04], color: o.tinta, tinta: false });
  p.caja({ tam: [W - 0.26, 0.025, 0.01], en: [xb + (W - 0.26) / 2, yb, 0.04], color: o.tinta, tinta: false });
  for (let k = 1; k <= 4; k++) p.caja({ tam: [0.07, 0.015, 0.01], en: [xb, yb + k * (H - 0.25) / 4.3, 0.04], color: o.tinta, tinta: false });
  // barra USA
  const xu = -W / 2 + 0.55, hu = 0.24, wu = 0.4;
  const usa = p.parte('usa', { en: [xu, yb + 0.012, 0.06] });
  usa.caja({ tam: [wu, hu, 0.08], en: [0, 0, 0], color: o.colorUsa });
  usa.caja({ tam: [wu, 0.05, 0.085], en: [0, hu - 0.05, 0], color: '#f6f3ea', funde: true });
  p.cartel({ texto: 'USA', tam: [0.5, 0.2], en: [xu, yb + hu + 0.15, 0.06], fondo: o.papel, borde: o.papel, colorTexto: o.tinta });
  // barra RECEIPTS: se sale del marco por arriba
  const xr = W / 2 - 0.5, wr = 0.56, hr = o.tope - yb;
  const rec = p.parte('receipts', { en: [xr, yb + 0.012, 0.07] });
  rec.caja({ tam: [wr, hr, 0.12], en: [0, 0, 0], color: o.colorReceipts });
  for (let k = 1; k < 6; k++) rec.caja({ tam: [wr + 0.01, 0.03, 0.125], en: [0, (k * hr) / 6, 0], color: util.tono(o.colorReceipts, 0.82), funde: true, tinta: false });
  rec.cilindro({ radio: 0.4, radio2: 0, alto: 0.3, lados: 4, en: [0, hr, 0], gira: [0, 45, 0], color: '#ffd23f' });
  p.cartel({ texto: 'RECEIPTS', tam: [0.82, 0.22], en: [xr, y0 + H * 0.62, 0.15], fondo: '#fffdf2', borde: o.tinta, colorTexto: '#c0392b' });
  // tizas en la repisa
  p.caja({ tam: [0.12, 0.03, 0.03], en: [-0.3, y0 - 0.02, 0.12], color: '#ffffff' });
  p.caja({ tam: [0.1, 0.03, 0.03], en: [-0.1, y0 - 0.02, 0.14], color: '#ff5d73' });
  return p.fin();
});
