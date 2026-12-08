// La caja fuerte de la historia (la comparten los platós «salon» y «juzgado»). La escribió el director antes de repartir.
//   ['caja-humbert', { en: 'caja', id: 'caja', abierta: 0, candado: false, sellos: true }]
// 1,6 m de alto, verde botella con molduras doradas, patas de garra, dos sellos de cera roja con cinta tricolor sobre la
// junta de la puerta. Dentro, solo un botón y una moneda (en la balda de abajo, grandes para que se lean en un detalle).
// partes: puerta (bisagra a la izquierda; rotation.y negativa la abre hacia la cámara), candado (un candado gigante colgado
// del frente: visible solo con `candado: true` o desde alFotograma), sellos (los dos sellos y su cinta), boton, moneda.
import { Pieza, registrar } from '../motor/src/motor.js';

const ORO = '#f6c32c', ROJO = '#d42a2a', TINTA = '#2a1a2e';

registrar('caja-humbert', {
  mundo: 'dinero',
  desc: 'La caja fuerte de la historia: 1,6 m, verde con oro, sellos de cera, candado gigante opcional; dentro un botón y una moneda.',
  op: { ancho: 1.15, alto: 1.45, fondo: 0.9, color: '#1f7a5a', abierta: 0, candado: false, sellos: true },
}, (o) => {
  const p = new Pieza('caja-humbert');
  const W = o.ancho, H = o.alto, D = o.fondo, g = 0.08, y0 = 0.16;
  // patas de garra doradas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.esfera({ radio: 0.09, en: [sx * (W / 2 - 0.12), 0.08, sz * (D / 2 - 0.12)], color: ORO });
  }
  // cuerpo
  p.caja({ tam: [W, H, g], en: [0, y0, -D / 2 + g / 2], color: o.color });
  p.caja({ tam: [g, H, D], en: [-W / 2 + g / 2, y0, 0], color: o.color, funde: true });
  p.caja({ tam: [g, H, D], en: [W / 2 - g / 2, y0, 0], color: o.color, funde: true });
  p.caja({ tam: [W, g, D], en: [0, y0, 0], color: o.color, funde: true });
  p.caja({ tam: [W, g, D], en: [0, y0 + H - g, 0], color: o.color, funde: true });
  // interior oscuro y balda
  p.caja({ tam: [W - g * 2, H - g * 2, 0.02], en: [0, y0 + g, -D / 2 + g + 0.01], color: '#3a2f4a', tinta: false });
  p.caja({ tam: [W - g * 2, 0.04, D - g * 2], en: [0, y0 + H * 0.55, 0], color: '#2c5f4a' });
  // remate dorado arriba y zócalo
  p.caja({ tam: [W + 0.1, 0.1, D + 0.1], en: [0, y0 + H, 0], color: ORO });
  p.caja({ tam: [W + 0.1, 0.08, D + 0.1], en: [0, y0 - 0.06, 0], color: ORO });
  // dentro: un botón y una moneda, en el suelo de la caja, hacia delante
  const bo = p.parte('boton', { en: [-0.17, y0 + g, 0.12] });
  bo.cilindro({ radio: 0.09, alto: 0.035, lados: 18, color: '#e8dcc0' });
  for (const [dx, dz] of [[-0.03, -0.03], [0.03, -0.03], [-0.03, 0.03], [0.03, 0.03]]) bo.cilindro({ radio: 0.012, alto: 0.04, lados: 6, en: [dx, 0.005, dz], color: '#3a2f4a', tinta: false });
  const mo = p.parte('moneda', { en: [0.2, y0 + g, 0.1] });
  mo.cilindro({ radio: 0.11, alto: 0.03, lados: 20, color: '#c98a3a' });
  mo.cilindro({ radio: 0.07, alto: 0.035, lados: 20, color: '#e0a24a', funde: true });
  // puerta
  const d = p.parte('puerta', { en: [-W / 2, y0, D / 2], gira: -o.abierta });
  d.caja({ tam: [W, H, 0.1], en: [W / 2, 0, 0.05], color: o.color });
  d.caja({ tam: [W - 0.22, H - 0.22, 0.02], en: [W / 2, 0.11, 0.11], color: '#279370' });
  d.caja({ tam: [W - 0.3, 0.03, 0.02], en: [W / 2, H - 0.16, 0.12], color: ORO });
  d.caja({ tam: [W - 0.3, 0.03, 0.02], en: [W / 2, 0.13, 0.12], color: ORO });
  d.cilindro({ radio: 0.17, alto: 0.05, lados: 20, en: [W * 0.55, H * 0.6, 0.12], gira: [90, 0, 0], color: '#f1ede2' });
  d.cilindro({ radio: 0.06, alto: 0.06, lados: 10, en: [W * 0.55, H * 0.6, 0.17], gira: [90, 0, 0], color: TINTA });
  d.caja({ tam: [0.36, 0.06, 0.06], en: [W * 0.55, H * 0.35, 0.14], color: ORO });
  d.cilindro({ radio: 0.07, alto: 0.08, lados: 10, en: [W * 0.55, H * 0.35 + 0.03, 0.13], gira: [90, 0, 0], color: ORO });
  // cartela dorada
  d.caja({ tam: [0.5, 0.14, 0.02], en: [W * 0.55, H * 0.82, 0.12], color: ORO });
  // bisagras
  for (const k of [0.2, 0.8]) p.caja({ tam: [0.08, 0.2, 0.08], en: [-W / 2 - 0.03, y0 + H * k - 0.1, D / 2 + 0.03], color: '#2f3545' });
  // sellos de cera sobre la junta (en la puerta, junto al canto derecho) con su cinta tricolor
  const se = p.parte('sellos', { en: [W / 2, y0, D / 2 + 0.11] });
  const cinta = [['#2456c8', -0.05], ['#ffffff', 0], ['#d42a2a', 0.05]];
  for (const [c, dx] of cinta) se.caja({ tam: [0.05, H * 0.9, 0.01], en: [-0.06 + dx, H * 0.05, 0], color: c, tinta: false });
  for (const k of [0.3, 0.72]) {
    se.cilindro({ radio: 0.13, alto: 0.04, lados: 14, en: [-0.06, H * k, 0.02], gira: [90, 0, 0], color: ROJO, plana: true });
    se.cilindro({ radio: 0.07, alto: 0.02, lados: 12, en: [-0.06, H * k, 0.05], gira: [90, 0, 0], color: '#a81c1c', funde: true });
  }
  // candado gigante colgado del frente (con su argolla)
  const ca = p.parte('candado', { en: [W * 0.05, y0 + H * 0.42, D / 2 + 0.2] });
  ca.caja({ tam: [0.62, 0.52, 0.18], en: [0, -0.52, 0], color: '#d9a426' });
  ca.caja({ tam: [0.5, 0.4, 0.02], en: [0, -0.46, 0.1], color: '#f6c32c', funde: true });
  ca.cilindro({ radio: 0.06, alto: 0.03, lados: 10, en: [0, -0.3, 0.1], gira: [90, 0, 0], color: TINTA, tinta: false });
  ca.caja({ tam: [0.04, 0.12, 0.03], en: [0, -0.42, 0.1], color: TINTA, tinta: false });
  ca.tubo({ puntos: [[-0.2, 0, 0], [-0.2, 0.22, 0], [-0.12, 0.36, 0], [0, 0.4, 0], [0.12, 0.36, 0], [0.2, 0.22, 0], [0.2, 0, 0]], radio: 0.05, color: '#c9ced8' });
  const g2 = p.fin();
  const partes = g2.userData.partes || {};
  if (partes.candado) partes.candado.visible = !!o.candado;
  if (partes.sellos) partes.sellos.visible = !!o.sellos;
  return g2;
});
