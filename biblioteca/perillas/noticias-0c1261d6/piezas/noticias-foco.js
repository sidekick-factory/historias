// Foco de plató colgado de una barra de luces: carcasa negra con aletas, lente que emite y visera. Mira a +Z y baja.
// El origen es el punto de la barra. `luz: true` da un charco de luz.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('noticias_foco', { mundo: 'comun', desc: 'Foco de estudio colgado (carcasa, lente luminosa), apunta a +Z y abajo.', op: { color: '#ffe3b0', luz: false, fuerza: 1.4, alcance: 7, cuelga: 0.35 } }, (o) => {
  const p = new Pieza('noticias_foco');
  p.cilindro({ radio: 0.015, alto: o.cuelga, lados: 5, en: [0, -o.cuelga, 0], color: '#20222c', tinta: false });
  const f = p.parte('cuerpo', { en: [0, -o.cuelga, 0], gira: [28, 0, 0] });
  f.cilindro({ radio: 0.13, radio2: 0.1, alto: 0.3, lados: 12, centro: true, gira: [90, 0, 0], color: '#2a2d3a' });
  for (let i = 0; i < 3; i++) f.cilindro({ radio: 0.135, alto: 0.015, lados: 12, centro: true, en: [0, 0, -0.08 - i * 0.05], gira: [90, 0, 0], color: '#14161f', tinta: false });
  f.cilindro({ radio: 0.105, alto: 0.02, lados: 12, centro: true, en: [0, 0, 0.16], gira: [90, 0, 0], color: o.color, emite: o.color, fuerza: 3.0, sombra: false, tinta: false });
  f.caja({ tam: [0.3, 0.012, 0.1], centro: true, en: [0, 0.15, 0.2], color: '#14161f', tinta: false });
  f.caja({ tam: [0.3, 0.012, 0.1], centro: true, en: [0, -0.15, 0.2], color: '#14161f', tinta: false });
  if (o.luz) p.luz({ en: [0, -o.cuelga - 0.2, 0.5], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
