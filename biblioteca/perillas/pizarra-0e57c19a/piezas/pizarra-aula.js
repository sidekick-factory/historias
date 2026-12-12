// Mobiliario de aula del plató «pizarra»: pupitre de escuela (mesa + silla unidas, el alumno mira hacia −Z, a la pizarra),
// bandera de las barras y estrellas en su asta, y radiador. Todas miran a +Z con el origen en el suelo.
import { Pieza, registrar, tex, texturaPropia } from '../motor/src/motor.js';
import { F } from './pizarra-tiza.js';

function texBandera() {
  return texturaPropia('pz-bandera', null, [512, 320], (g, w, h) => {
    const bh = h / 13;
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fbf7ee' : '#d4313f'; g.fillRect(0, i * bh, w, bh + 1); }
    g.fillStyle = '#26358f'; g.fillRect(0, 0, w * 0.4, bh * 7);
    g.fillStyle = '#ffffff';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.arc(w * 0.4 * (c + 0.5 + (r % 2 ? 0.0 : 0.0)) / 6.0, bh * 7 * (r + 0.5) / 5, 6, 0, 7); g.fill(); }
  });
}

registrar('pizarra_pupitre', {
  mundo: 'comun',
  desc: 'Pupitre de escuela (mesa y silla unidas, 0,62 m de tablero; el alumno mira hacia −Z). Origen: suelo, bajo el tablero. `color` = el asiento.',
  op: { color: '#e0572f', madera: '#d9a15b' },
}, (o) => {
  const p = new Pieza('pizarra_pupitre');
  const M = '#3c4a5e';
  p.caja({ tam: [0.64, 0.04, 0.48], en: [0, 0.7, 0], textura: tex.madera({ color: o.madera }) });
  p.caja({ tam: [0.6, 0.025, 0.1], en: [0, 0.745, 0.22], textura: tex.madera({ color: '#b97f3d' }) });   // canal del lápiz
  for (const sx of [-1, 1]) {
    p.tubo({ puntos: [[sx * 0.27, 0, -0.17], [sx * 0.27, 0.7, -0.17]], radio: 0.016, lados: 6, curva: false, color: M });
    p.tubo({ puntos: [[sx * 0.27, 0.0, -0.17], [sx * 0.27, 0.0, 0.62]], radio: 0.016, lados: 6, curva: false, color: M });
    p.tubo({ puntos: [[sx * 0.27, 0.46, 0.2], [sx * 0.27, 0.46, 0.7], [sx * 0.27, 0.88, 0.72]], radio: 0.015, lados: 6, curva: false, color: M });
    p.tubo({ puntos: [[sx * 0.27, 0, 0.62], [sx * 0.27, 0.46, 0.62]], radio: 0.016, lados: 6, curva: false, color: M });
    p.tubo({ puntos: [[sx * 0.27, 0.69, -0.17], [sx * 0.27, 0.69, 0.2], [sx * 0.27, 0.46, 0.2]], radio: 0.016, lados: 6, curva: false, color: M });
  }
  p.caja({ tam: [0.44, 0.04, 0.4], en: [0, 0.44, 0.5], color: o.color });
  p.caja({ tam: [0.42, 0.24, 0.035], en: [0, 0.66, 0.73], color: o.color });
  p.caja({ tam: [0.56, 0.05, 0.3], en: [0, 0.34, -0.02], color: '#2b3a54', tinta: false });   // cajonera bajo el tablero
  return p.fin();
});

registrar('pizarra_bandera', {
  mundo: 'comun',
  desc: 'Bandera de barras y estrellas en un asta con pie (2,3 m de alto), la tela cuelga en +X. Mira a +Z.',
  op: { alto: 2.3 },
}, (o) => {
  const p = new Pieza('pizarra_bandera');
  p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.07, lados: 14, en: [0, 0, 0], color: '#3b3e4d' });
  p.cilindro({ radio: 0.022, alto: o.alto, lados: 8, en: [0, 0, 0], color: '#c8a24a' });
  p.esfera({ radio: 0.045, en: [0, o.alto + 0.03, 0], lados: 8, color: '#f2c230' });
  p.plano({ tam: [1.1, 0.69], en: [0.58, o.alto - 0.42, 0.01], textura: texBandera(), dobleCara: true, letrero: true });
  return p.fin();
});

registrar('pizarra_radiador', {
  mundo: 'comun',
  desc: 'Radiador de aula de aletas (1,2 × 0,7 m), pegado a una pared (trasera en z = 0).',
  op: { ancho: 1.2, color: '#e8e3d6' },
}, (o) => {
  const p = new Pieza('pizarra_radiador');
  const n = Math.round(o.ancho / 0.1);
  for (let i = 0; i < n; i++) p.caja({ tam: [0.075, 0.62, 0.1], en: [-o.ancho / 2 + 0.05 + i * 0.1, 0.1, 0.08], color: o.color });
  p.caja({ tam: [o.ancho, 0.05, 0.12], en: [0, 0.68, 0.08], color: '#cfc9b8' });
  p.caja({ tam: [o.ancho, 0.05, 0.12], en: [0, 0.07, 0.08], color: '#cfc9b8' });
  p.caja({ tam: [0.05, 0.1, 0.05], en: [-o.ancho / 2 + 0.1, 0.0, 0.04], color: '#8a8f9c' });
  p.caja({ tam: [0.05, 0.1, 0.05], en: [o.ancho / 2 - 0.1, 0.0, 0.04], color: '#8a8f9c' });
  return p.fin();
});

registrar('pizarra_fluorescente', {
  mundo: 'comun',
  desc: 'Tubo fluorescente de techo (1,5 m) con pantalla metálica; emite luz blanca fría. Origen: el punto del techo (cuelga 8 cm).',
  op: { largo: 1.5, luz: true, fuerza: 1.5, alcance: 8, colorLuz: '#d6e6ff' },
}, (o) => {
  const p = new Pieza('pizarra_fluorescente');
  p.caja({ tam: [o.largo + 0.1, 0.05, 0.26], en: [0, -0.07, 0], color: '#aeb7c4' });
  p.caja({ tam: [o.largo, 0.03, 0.1], en: [0, -0.1, 0], color: '#ffffff', emite: '#f2f8ff', fuerza: 1.6, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, -0.5, 0.35], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
