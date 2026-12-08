// Unidad de cinta magnética: armario con ventana y dos carretes que giran (partes.carrete_i / carrete_d). Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('lab_cintas', { mundo: 'actual', desc: 'Unidad de cinta magnética de 0,8 × 1,8 m con dos carretes que giran.', op: { color: '#ff7a1f', color2: '#ffd23f', semilla: 1 } }, (o) => {
  const p = new Pieza('lab_cintas');
  p.caja({ tam: [0.8, 1.8, 0.7], color: o.color });
  p.caja({ tam: [0.84, 0.05, 0.74], en: [0, 1.8, 0], color: tono(o.color, 1.2) });
  p.caja({ tam: [0.7, 0.62, 0.02], en: [0, 1.0, 0.35], color: '#14173a' });
  for (const [nom, x] of [['carrete_i', -0.17], ['carrete_d', 0.17]]) {
    const c = p.parte(nom, { en: [x, 1.31, 0.372] });
    c.cilindro({ radio: 0.14, alto: 0.03, centro: true, gira: [90, 0, 0], lados: 20, color: '#f4f4ee' });
    c.cilindro({ radio: 0.05, alto: 0.045, centro: true, gira: [90, 0, 0], lados: 12, color: o.color2 });
    for (let a = 0; a < 3; a++) c.caja({ tam: [0.26, 0.03, 0.035], centro: true, gira: [0, 0, a * 60], color: '#2c2e3a', funde: true });
  }
  p.tubo({ puntos: [[-0.17, 1.17, 0.385], [-0.1, 1.05, 0.385], [0, 1.0, 0.385], [0.1, 1.05, 0.385], [0.17, 1.17, 0.385]], radio: 0.012, color: '#5a3a24' });
  p.caja({ tam: [0.7, 0.22, 0.02], en: [0, 0.5, 0.35], color: tono(o.color, 0.7) });
  const cols = ['#49ffa1', '#ff4a4a', '#ffd23f', '#49ffa1', '#4db8ff', '#ff4a4a'];
  cols.forEach((c, i) => p.caja({ tam: [0.05, 0.05, 0.012], en: [-0.27 + i * 0.1, 0.56, 0.365], emite: c, fuerza: 2.6, funde: true, sombra: false }));
  p.caja({ tam: [0.7, 0.06, 0.012], en: [0, 0.2, 0.352], color: o.color2, funde: true });
  p.anima((t, g) => { const pt = g.userData.partes; pt.carrete_i.rotation.z = -t * 2.2; pt.carrete_d.rotation.z = -t * 1.9; });
  return p.fin();
});
