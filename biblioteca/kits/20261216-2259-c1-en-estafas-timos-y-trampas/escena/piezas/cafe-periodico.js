// Periódico en su varilla de madera (de los que cuelgan en un café) y periódico doblado sobre la mesa.
// `colgado: true` (por defecto): varilla de 0,5 m con las hojas colgando 0,8 m, espalda en z=0, origen en la varilla.
// `colgado: false`: periódico doblado sobre una superficie (0,3 × 0,22 m).
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('cafe_periodico', { mundo: 'comun', desc: 'Periódico: colgado de su varilla (0,5 × 0,8 m, espalda en z=0) o doblado sobre la mesa (colgado:false).', op: { colgado: true, color: '#efe6cf', titular: '#2a2420' } }, (o) => {
  const p = new Pieza('cafe_periodico');
  if (o.colgado) {
    p.caja({ tam: [0.56, 0.03, 0.03], en: [0, -0.015, 0.03], color: '#4a2a16' });
    p.caja({ tam: [0.5, 0.8, 0.012], en: [0, -0.82, 0.02], color: o.color });
    p.caja({ tam: [0.46, 0.07, 0.006], en: [0, -0.2, 0.03], color: o.titular, tinta: false });
    for (let i = 0; i < 6; i++) p.caja({ tam: [0.2, 0.02, 0.006], en: [(i % 2 ? 0.12 : -0.12), -0.32 - Math.floor(i / 2) * 0.17, 0.03], color: '#8a8070', tinta: false });
    for (let i = 0; i < 6; i++) p.caja({ tam: [0.2, 0.09, 0.006], en: [(i % 2 ? 0.12 : -0.12), -0.4 - Math.floor(i / 2) * 0.17, 0.03], color: tono(o.color, 0.9), tinta: false });
  } else {
    p.caja({ tam: [0.3, 0.012, 0.22], en: [0, 0.002, 0], gira: [0, 12, 0], color: o.color });
    p.caja({ tam: [0.26, 0.004, 0.04], en: [0, 0.015, -0.06], gira: [0, 12, 0], color: o.titular, tinta: false });
    p.caja({ tam: [0.12, 0.004, 0.08], en: [-0.06, 0.015, 0.04], gira: [0, 12, 0], color: '#8a8070', tinta: false });
  }
  return p.fin();
});
