// Reloj de bolsillo de oro con su cadena (pieza compartida de la historia). Se cuelga por la anilla: en y = 0 está la
// punta de la cadena; el reloj cuelga a `cadena` m. Mira a +Z. `abierto` no existe: la esfera siempre se ve.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('reloj_oro', { mundo: 'comun', desc: 'Reloj de bolsillo de oro con cadena, 0,3 m de diámetro, para atrezo grande.', op: { radio: 0.15, cadena: 0.35, color: '#f6c32c' } }, (o) => {
  const p = new Pieza('reloj_oro');
  const r = o.radio, cy = o.cadena + r;
  // cadena: eslabones
  for (let i = 0; i < 6; i++) p.caja({ tam: [0.03, o.cadena / 6 * 0.9, 0.03], en: [0, o.cadena - (i + 1) * (o.cadena / 6), 0], color: '#e3a71c' });
  // caja del reloj (disco), esfera blanca, aros y agujas
  p.cilindro({ radio: r, alto: 0.05, en: [0, cy, 0], gira: [90, 0, 0], centro: true, color: o.color, lados: 28 });
  p.cilindro({ radio: r * 0.82, alto: 0.01, en: [0, cy, 0.03], gira: [90, 0, 0], centro: true, color: '#fff7df', lados: 28 });
  p.cilindro({ radio: r * 0.2, alto: 0.07, en: [0, cy + r + 0.03, 0], gira: [90, 0, 0], centro: true, color: o.color, lados: 12 });
  p.caja({ tam: [0.012, r * 0.55, 0.01], en: [0, cy + r * 0.27, 0.04], color: '#2a1d1d', centro: true });
  p.caja({ tam: [r * 0.4, 0.012, 0.01], en: [r * 0.2, cy, 0.04], color: '#2a1d1d', centro: true });
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; p.caja({ tam: [0.01, 0.02, 0.008], en: [Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7, 0.04], gira: [0, 0, a * 57.3 + 90], color: '#2a1d1d', centro: true }); }
  p.luz({ en: [0, cy, 0.5], color: '#ffe2a8', fuerza: 0.4, alcance: 2 });
  return p.fin();
});
