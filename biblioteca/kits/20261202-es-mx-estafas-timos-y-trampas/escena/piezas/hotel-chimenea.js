// Chimenea de mármol blanco con repisa, hogar con fuego encendido y un espejo dorado encima (1,8 m de ancho; espejo
// hasta ~3,3 m). Trasera en z = 0, mira a +Z. partes.llama.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hotel_chimenea', {
  mundo: 'comun',
  desc: 'Chimenea de mármol con fuego encendido, repisa con dos candeleros y espejo dorado encima (1,8 m; espejo hasta 3,3 m). Trasera en z=0, mira a +Z. partes.llama. `luz` da el charco del fuego.',
  op: { color: '#f1ebe0', oro: '#f0b93a', fuego: true, luz: true, fuerza: 1.6, alcance: 5, espejo: true },
}, (o) => {
  const p = new Pieza('hotel_chimenea');
  const W = 1.8, M = o.color, marmol = '#e2d8c8';
  // jambas y dintel
  for (const s of [-1, 1]) p.caja({ tam: [0.32, 1.0, 0.36], en: [s * (W / 2 - 0.16), 0, 0.18], color: M });
  p.caja({ tam: [W, 0.24, 0.36], en: [0, 1.0, 0.18], color: M });
  p.caja({ tam: [W + 0.2, 0.07, 0.48], en: [0, 1.24, 0.24], color: marmol });
  // hogar oscuro
  p.caja({ tam: [W - 0.64, 1.0, 0.04], en: [0, 0, 0.02], color: '#2a1a24' });
  p.caja({ tam: [W - 0.64, 0.04, 0.36], en: [0, 0, 0.18], color: '#3a2a32' });
  // rejilla dorada
  for (let i = 0; i < 6; i++) p.caja({ tam: [0.02, 0.28, 0.02], en: [-0.4 + i * 0.16, 0.02, 0.36], color: o.oro, funde: i > 0 });
  p.caja({ tam: [0.86, 0.03, 0.03], en: [0, 0.28, 0.36], color: o.oro, funde: true });
  // leños y fuego
  p.cilindro({ radio: 0.06, alto: 0.5, lados: 8, en: [-0.05, 0.1, 0.2], gira: [0, 15, 90], centro: true, color: '#7a4a2a' });
  p.cilindro({ radio: 0.055, alto: 0.46, lados: 8, en: [0.05, 0.16, 0.18], gira: [0, -20, 90], centro: true, color: '#8a5a33' });
  if (o.fuego) {
    const f = p.parte('llama', { en: [0, 0.18, 0.2] });
    f.cilindro({ radio: 0.16, radio2: 0, alto: 0.42, lados: 8, en: [0, 0, 0], color: '#ff8a2a', emite: '#ff8a2a', fuerza: 2.2, tinta: false, sombra: false });
    f.cilindro({ radio: 0.1, radio2: 0, alto: 0.3, lados: 8, en: [-0.15, 0, 0.02], color: '#ffb340', emite: '#ffb340', fuerza: 2.4, tinta: false, sombra: false });
    f.cilindro({ radio: 0.1, radio2: 0, alto: 0.34, lados: 8, en: [0.15, 0, 0.02], color: '#ffd25a', emite: '#ffd25a', fuerza: 2.6, tinta: false, sombra: false });
    p.anima((t, g) => { const l = g.userData.partes.llama; if (l) l.scale.y = 1 + 0.12 * Math.sin(t * 11) + 0.06 * Math.sin(t * 23 + 1); });
    if (o.luz) p.luz({ en: [0, 0.5, 0.7], color: '#ffa04a', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.25 });
  }
  // dos candeleros en la repisa
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.06, radio2: 0.025, alto: 0.25, lados: 8, en: [s * 0.72, 1.31, 0.26], color: o.oro });
    p.cilindro({ radio: 0.02, alto: 0.12, lados: 6, en: [s * 0.72, 1.56, 0.26], color: '#fff6e2', tinta: false });
    p.esfera({ radio: 0.028, achata: 1.6, lados: 6, en: [s * 0.72, 1.72, 0.26], emite: '#ffe7a6', fuerza: 3, tinta: false, sombra: false });
  }
  // reloj de repisa
  p.caja({ tam: [0.36, 0.32, 0.16], en: [0, 1.31, 0.24], color: o.oro });
  p.cilindro({ radio: 0.1, alto: 0.02, lados: 16, en: [0, 1.47, 0.33], gira: [90, 0, 0], centro: true, color: '#fff9ea', funde: true });
  // espejo dorado encima
  if (o.espejo) {
    p.caja({ tam: [1.3, 1.6, 0.06], en: [0, 1.55, 0.03], color: o.oro });
    p.esfera({ radio: 0.12, lados: 8, en: [0, 3.17, 0.05], color: o.oro, funde: true });
    p.plano({ tam: [1.1, 1.38], en: [0, 2.35, 0.065], color: '#bcd4e6', emite: '#6f8fae', fuerza: 0.35, sombra: false });
  }
  return p.fin();
});
