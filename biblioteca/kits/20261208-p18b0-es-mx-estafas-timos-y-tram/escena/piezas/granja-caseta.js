// Caseta del inspector: garita abierta por delante con mostrador a la altura del pecho, letrero, bombilla dentro.
// La tarjeta gigante del tejado va aparte en el plató (pieza del kit `tarjeta`, id `tarjeta`) para poder encuadrarla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('granja_caseta', {
  mundo: 'comun',
  desc: 'Garita del inspector (2,6 × 2,2 m; tejado a 2,5 m): paredes crema con ventanas laterales, frente abierto sobre un mostrador de 1,05 m, letrero «INSPECTION», tejado plano rojo con vuelo (para poner encima la `tarjeta`), sello y tampón en el mostrador y bombilla que da un charco de luz. Se atiende por +Z.',
  op: { ancho: 2.6, fondo: 2.2, alto: 2.5, pared: '#f3ead2', tejado: '#d63c35', mostrador: '#2a57c9', texto: 'INSPECTION', luz: true },
}, (o) => {
  const p = new Pieza('granja_caseta', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, g = 0.12;
  p.caja({ tam: [W + 0.3, 0.06, D + 0.3], en: [0, 0.01, 0], color: '#b7b2ad' });
  p.caja({ tam: [W, H, g], en: [0, 0, -D / 2 + g / 2], color: o.pared });
  for (const sx of [-1, 1]) p.muro({ tam: [D, H, g], en: [sx * (W / 2 - g / 2), 0, 0], gira: [0, 90, 0], huecos: [{ x: 0.1, y: 1.1, ancho: 0.9, alto: 0.8 }], color: o.pared, funde: true });
  // mostrador
  p.caja({ tam: [W, 1.0, 0.14], en: [0, 0, D / 2 - 0.07], color: o.mostrador });
  for (let i = 0; i < 3; i++) p.caja({ tam: [W + 0.005, 0.07, 0.145], en: [0, 0.2 + i * 0.28, D / 2 - 0.07], color: '#ffffff', funde: true });
  p.caja({ tam: [W + 0.12, 0.06, 0.5], en: [0, 1.0, D / 2], color: '#e8e2d6' });
  // pilares y friso con letrero
  for (const sx of [-1, 1]) p.caja({ tam: [0.14, H, 0.14], en: [sx * (W / 2 - 0.07), 0, D / 2 - 0.07], color: o.pared });
  p.caja({ tam: [W, 0.42, 0.16], en: [0, H - 0.42, D / 2 - 0.08], color: o.pared });
  p.cartel({ texto: o.texto, tam: [W * 0.82, 0.32], en: [0, H - 0.21, D / 2 + 0.01], fondo: '#2b3558', colorTexto: '#ffd23f' });
  // tejado
  p.caja({ tam: [W + 0.6, 0.16, D + 0.6], en: [0, H, 0.1], color: o.tejado });
  p.caja({ tam: [W + 0.7, 0.06, D + 0.7], en: [0, H + 0.16, 0.1], color: '#a82c26', funde: true });
  // dentro: estante con archivadores y un calendario
  p.caja({ tam: [W - 0.4, 0.05, 0.3], en: [0, 1.75, -D / 2 + 0.27], color: '#a56c3a' });
  ['#e23b3b', '#3d7fd9', '#4faa3c', '#f6c32c', '#7b4fd9'].forEach((c, i) => p.caja({ tam: [0.12, 0.3, 0.24], en: [-0.8 + i * 0.16, 1.8, -D / 2 + 0.27], color: c, funde: true }));
  p.caja({ tam: [0.5, 0.62, 0.01], en: [0.7, 1.3, -D / 2 + g + 0.01], color: '#ffffff' });
  p.caja({ tam: [0.5, 0.14, 0.012], en: [0.7, 1.78, -D / 2 + g + 0.012], color: '#e0302c', funde: true });
  // sello y tampón sobre el mostrador
  p.caja({ tam: [0.22, 0.03, 0.14], en: [-0.55, 1.06, D / 2 + 0.05], color: '#3f4254' });
  p.caja({ tam: [0.18, 0.012, 0.1], en: [-0.55, 1.09, D / 2 + 0.05], color: '#c0392b', funde: true });
  p.cilindro({ radio: 0.045, alto: 0.12, lados: 10, en: [-0.2, 1.06, D / 2 + 0.05], color: '#2b3558' });
  p.esfera({ radio: 0.06, en: [-0.2, 1.24, D / 2 + 0.05], color: '#e0302c', lados: 10, funde: true });
  // bombilla
  p.cilindro({ radio: 0.01, alto: 0.3, lados: 4, en: [0, H - 0.3, 0], color: '#2f3340' });
  p.esfera({ radio: 0.08, en: [0, H - 0.36, 0], color: '#fff2c0', emite: '#ffd98a', fuerza: 2.2, tinta: false });
  if (o.luz) p.luz({ en: [0, H - 0.55, 0.3], color: '#ffd9a0', fuerza: 1.3, alcance: 5 });
  return p.fin();
});
