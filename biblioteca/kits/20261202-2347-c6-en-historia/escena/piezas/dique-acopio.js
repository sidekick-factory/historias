// Plató «dique» · el acopio de obra: cestos de mimbre llenos de piedras y pilas de vigas con una escala tumbada.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;

registrar('dique_cesto', {
  mundo: 'medieval',
  desc: 'Cesto de mimbre de 0,6 m lleno de piedras (con dos asas de cuerda).',
  op: { alto: 0.55, radio: 0.34, color: '#c99a55', piedra: '#a9a39a', semilla: 1 },
}, (o) => {
  const p = new Pieza('dique_cesto');
  const r = azar(o.semilla);
  p.cilindro({ radio: o.radio * 0.8, radio2: o.radio, alto: o.alto, lados: 12, textura: tex.paja({ color: o.color, metros: 0.6 }) });
  p.cilindro({ radio: o.radio * 1.04, alto: 0.06, lados: 12, en: [0, o.alto - 0.04, 0], color: tono(o.color, 0.78), funde: true });
  for (let i = 0; i < 5; i++) {
    const a = r() * 6.28, d = r.entre(0, o.radio * 0.55);
    p.esfera({ radio: r.entre(0.12, 0.17), lados: 6, plana: true, en: [Math.cos(a) * d, o.alto + r.entre(-0.02, 0.06), Math.sin(a) * d], escala: [1.2, 0.8, 1], color: tono(o.piedra, r.entre(0.85, 1.12)) });
  }
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * o.radio, o.alto - 0.08, -0.1], [s * (o.radio + 0.1), o.alto + 0.05, 0], [s * o.radio, o.alto - 0.08, 0.1]], radio: 0.02, lados: 5, color: '#7a5a34' });
  return p.fin();
});

registrar('dique_vigas', {
  mundo: 'medieval',
  desc: 'Pila de vigas de madera a lo largo de X (`largo` 5 m, 1 m de alto) sobre dos durmientes; `escalera` le apoya encima una escala tumbada.',
  op: { largo: 5, color: '#b07a45', escalera: true, semilla: 2 },
}, (o) => {
  const p = new Pieza('dique_vigas');
  const r = azar(o.semilla), L = o.largo;
  const t = tex.madera({ color: o.color, metros: 1.6 });
  for (const x of [-L * 0.33, L * 0.33]) p.caja({ tam: [0.3, 0.2, 1.8], en: [x, 0, 0], color: '#5a3920' });
  const filas = [[4, 0.2], [3, 0.5], [2, 0.8]];
  for (const [n, y] of filas) for (let i = 0; i < n; i++) {
    p.caja({ tam: [L + r.entre(-0.3, 0.3), 0.3, 0.3], en: [r.entre(-0.15, 0.15), y, (i - (n - 1) / 2) * 0.34], gira: [0, r.entre(-2, 2), 0], textura: t });
  }
  if (o.escalera) {
    const g = p.parte('escala', { en: [0.2, 1.15, 0.02], gira: [0, -6, -2] });
    for (const z of [-0.28, 0.28]) g.caja({ tam: [L * 0.9, 0.09, 0.09], centro: true, en: [0, 0, z], color: '#c99a55' });
    for (let i = 0; i < 8; i++) g.cilindro({ radio: 0.035, alto: 0.6, centro: true, en: [-L * 0.4 + i * L * 0.8 / 7, 0, 0], gira: [90, 0, 0], lados: 6, color: '#a9703c' });
  }
  return p.fin();
});
