// Unidad de cintas magnéticas de los años ochenta: armario con dos carretes que giran, panel de botones y pilotos.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('lab_cintas', {
  mundo: 'actual',
  desc: 'Armario de unidad de cintas (0,8 × 0,7 m, 1,9 de alto): dos carretes que giran (partes.carrete_i / carrete_d), panel de botones y pilotos. Mira a +Z.',
  op: { color: '#ff7a1f', color2: '#f3ecd6', semilla: 1, alto: 1.9 },
}, (o) => {
  const p = new Pieza('lab_cintas');
  const r = azar(o.semilla), W = 0.8, D = 0.7, H = o.alto, zf = D / 2;
  p.caja({ tam: [W, H, D], color: o.color });
  p.caja({ tam: [W + 0.04, 0.05, D + 0.04], en: [0, H, 0], color: tono(o.color, 1.2) });
  p.caja({ tam: [W + 0.03, 0.08, D + 0.03], color: '#2b2f3c', funde: false });
  // ventana oscura con los carretes
  p.caja({ tam: [W - 0.12, 0.62, 0.03], en: [0, 1.06, zf - 0.005], color: '#15182a' });
  p.caja({ tam: [W - 0.16, 0.56, 0.01], en: [0, 1.09, zf + 0.012], color: '#262c4a', funde: true });
  for (const [nombre, x] of [['carrete_i', -0.19], ['carrete_d', 0.19]]) {
    const c = p.parte(nombre, { en: [x, 1.38, zf + 0.03] });
    c.cilindro({ radio: 0.155, alto: 0.03, centro: true, gira: [90, 0, 0], lados: 20, color: o.color2 });
    c.cilindro({ radio: 0.12, alto: 0.034, centro: true, gira: [90, 0, 0], lados: 20, color: '#3b4260', funde: false });
    c.cilindro({ radio: 0.045, alto: 0.04, centro: true, gira: [90, 0, 0], lados: 10, color: '#c9ced8' });
    for (let i = 0; i < 3; i++) c.caja({ tam: [0.025, 0.09, 0.036], centro: true, en: [Math.cos(i * 2.09 + 1.57) * 0.085, Math.sin(i * 2.09 + 1.57) * 0.085, 0], gira: [0, 0, (i * 120 + 90) % 360], color: o.color2, funde: true });
  }
  // cinta que va de un carrete a otro por abajo
  p.tubo({ puntos: [[-0.19, 1.24, zf + 0.04], [-0.12, 1.12, zf + 0.04], [0, 1.1, zf + 0.04], [0.12, 1.12, zf + 0.04], [0.19, 1.24, zf + 0.04]], radio: 0.006, color: '#6b4a2a', tapas: false, tinta: false });
  p.caja({ tam: [0.08, 0.1, 0.03], en: [-0.26, 0.92, zf + 0.02], color: '#9aa3b2' });
  p.caja({ tam: [0.08, 0.1, 0.03], en: [0.26, 0.92, zf + 0.02], color: '#9aa3b2' });
  // panel inferior: botones y pilotos
  p.caja({ tam: [W - 0.12, 0.34, 0.02], en: [0, 0.36, zf + 0.005], color: tono(o.color, 0.78) });
  const bot = ['#49ffa1', '#ffd23f', '#ff5a5a', '#4db8ff', '#f3ecd6'];
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.075, 0.05, 0.03], en: [-0.24 + i * 0.12, 0.5, zf + 0.02], color: bot[(i + o.semilla) % 5], funde: i > 0 });
  for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.014, alto: 0.01, centro: true, gira: [90, 0, 0], lados: 8, en: [-0.25 + i * 0.1, 0.34 + (r() < 0.5 ? 0.04 : 0), zf + 0.02], emite: r() < 0.6 ? '#49ffa1' : '#ffb347', fuerza: 2.6, sombra: false });
  p.caja({ tam: [0.3, 0.1, 0.02], en: [0.12, 0.17, zf + 0.012], color: '#15182a' });
  p.caja({ tam: [0.62, 0.012, 0.012], en: [0, 0.78, zf + 0.01], color: '#2b2f3c' });
  p.anima((t, g) => { g.userData.partes.carrete_i.rotation.z = -t * 1.6; g.userData.partes.carrete_d.rotation.z = -t * 1.6 * 0.8; });
  return p.fin();
});
