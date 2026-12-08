// Plafón fluorescente de techo: `en` es el punto del techo (el panel cuelga hacia abajo). Emite, sin luz puntual.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('lab_fluor', { mundo: 'comun', desc: 'Plafón fluorescente de techo (1,3 × 0,3 m) que emite sin luz puntual.', op: { largo: 1.3, ancho: 0.3, fuerza: 1.5 } }, (o) => {
  const p = new Pieza('lab_fluor');
  p.caja({ tam: [o.largo + 0.06, 0.04, o.ancho + 0.06], en: [0, -0.04, 0], color: '#cfd6de', tinta: false });
  p.caja({ tam: [o.largo, 0.02, o.ancho], en: [0, -0.055, 0], emite: '#f2fbff', fuerza: o.fuerza, tinta: false, sombra: false });
  return p.fin();
});

// Bandeja de cables de techo (a lo largo de X, `largo` m) con tres mazos de colores; `en` es el punto del techo.
registrar('lab_bandeja', { mundo: 'comun', desc: 'Bandeja portacables de techo a lo largo de X con mazos de cables de colores.', op: { largo: 8, ancho: 0.34 } }, (o) => {
  const p = new Pieza('lab_bandeja');
  p.caja({ tam: [o.largo, 0.07, o.ancho], en: [0, -0.22, 0], color: '#7f8a99' });
  for (const sx of [-1, 1]) p.caja({ tam: [o.largo, 0.07, 0.03], en: [0, -0.15, sx * (o.ancho / 2)], color: '#9aa5b4', funde: true });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.03, alto: o.largo - 0.4, lados: 6, gira: [0, 0, 90], centro: true, en: [0, -0.14, (i - 1.5) * 0.07], color: ['#ffd23f', '#e83a4a', '#4db8ff', '#49d17f'][i] });
  for (const x of [-o.largo * 0.35, 0, o.largo * 0.35]) p.caja({ tam: [0.05, 0.22, 0.05], en: [x, -0.2, 0], color: '#5d6578' });
  return p.fin();
});
