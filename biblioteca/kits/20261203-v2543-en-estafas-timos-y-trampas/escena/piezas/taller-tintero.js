// Tintero de cristal azul con su pluma de ave, y una lupa de latón tumbada: atrezo de escritorio de falsificador.
//   import '../piezas/taller-tintero.js';   ['taller_tintero', { en: [-0.3, 0.78, -0.75] }]   ['taller_lupa', { en: [...] }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taller_tintero', {
  mundo: 'comun',
  desc: 'Tintero de cristal (0,12 m) con pluma de ave blanca inclinada (0,4 m en total).',
  op: { color: '#2b3f8f', pluma: '#fbf6ea' },
}, (o) => {
  const p = new Pieza('taller_tintero');
  p.torno({ perfil: [[0.06, 0], [0.065, 0.02], [0.06, 0.07], [0.03, 0.085], [0.024, 0.1], [0.028, 0.11], [0.001, 0.11]], lados: 12, plana: true, color: o.color });
  p.esfera({ radio: 0.5, escala: [0.05, 0.3, 0.012], en: [0.07, 0.3, 0], gira: [0, 0, -22], color: o.pluma });
  p.tubo({ puntos: [[0.0, 0.08, 0], [0.12, 0.46, 0]], radio: 0.004, lados: 5, color: '#d9cfb8' });
  return p.fin();
});

registrar('taller_lupa', {
  mundo: 'comun',
  desc: 'Lupa de latón tumbada (lente de 0,15 m y mango de madera hacia +X).',
  op: { laton: '#e0a63a', mango: '#5b3a29' },
}, (o) => {
  const p = new Pieza('taller_lupa');
  p.cilindro({ radio: 0.078, alto: 0.016, lados: 18, color: o.laton });
  p.cilindro({ radio: 0.064, alto: 0.018, lados: 18, en: [0, 0.0005, 0], color: '#bfe7ff', emite: '#9fd8ff', fuerza: 0.35, funde: true });
  p.cilindro({ radio: 0.014, alto: 0.15, lados: 8, en: [0.155, 0.009, 0], gira: [0, 0, 90], centro: true, color: o.mango });
  return p.fin();
});

registrar('taller_bolas', {
  mundo: 'comun',
  desc: 'Bolas de papel arrugado tiradas por el suelo (`n`, en un radio de `radio` m).',
  op: { n: 5, radio: 0.4, semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_bolas');
  let s = o.semilla * 13 + 5;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < o.n; i++) {
    const r = 0.04 + rnd() * 0.025, a = rnd() * 6.283, d = Math.sqrt(rnd()) * o.radio;
    p.esfera({ radio: r, lados: 9, plana: true, achata: 0.85, en: [Math.cos(a) * d, r * 0.75, Math.sin(a) * d], gira: [rnd() * 40, rnd() * 360, 0], color: i % 3 ? '#f6f1e2' : '#efe2bd' });
  }
  return p.fin();
});
