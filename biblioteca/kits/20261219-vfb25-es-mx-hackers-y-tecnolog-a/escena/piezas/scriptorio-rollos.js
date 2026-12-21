// Casillero de pared con rollos de pergamino (los extremos de los rollos asoman al frente) y cosas de escriba para la mesa.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('scriptorio_rollos', {
  mundo: 'antiguo',
  desc: 'Casillero de madera para rollos de pergamino (0,9 x 1,5 m, fondo 0,3; trasera en z=0, nace en el suelo o en `en`): 3 filas x 3 nichos con rollos de colores que asoman por +Z.',
  op: { ancho: 0.9, alto: 1.5, fondo: 0.3, color: '#7a4220', semilla: 1 },
}, (o) => {
  const p = new Pieza('scriptorio_rollos');
  const r = util.azar(o.semilla), W = o.ancho, H = o.alto, D = o.fondo, E = 0.04;
  const madera = tex.madera({ color: o.color });
  p.caja({ tam: [W, H, 0.03], en: [0, 0, 0], textura: madera });
  for (const s of [-1, 1]) p.caja({ tam: [E, H, D], en: [s * (W / 2 - E / 2), 0, D / 2], textura: madera });
  for (let k = 0; k <= 3; k++) p.caja({ tam: [W, E, D], en: [0, k * ((H - E) / 3), D / 2], textura: madera });
  for (let i = 0; i < 2; i++) p.caja({ tam: [E, H, D], en: [-W / 6 + i * W / 3, 0, D / 2], textura: madera, sombra: false });
  const cols = ['#f4e2b0', '#e9d08a', '#f7ecd0', '#d9a15a'];
  const tapas = ['#b3202c', '#2f6fe0', '#22a84a', '#ff8a00'];
  const nw = (W - 2 * E) / 3;
  for (let fila = 0; fila < 3; fila++) for (let c = 0; c < 3; c++) {
    const cx = -W / 2 + E + nw * (c + 0.5), by = E + fila * ((H - E) / 3);
    const n = 1 + r.entero(1, 2);
    for (let j = 0; j < n; j++) {
      const x = cx + (j - (n - 1) / 2) * 0.1;
      const rad = 0.045;
      p.cilindro({ radio: rad, alto: D - 0.06, en: [x, by + rad + (j % 2) * 0.0, D / 2], gira: [90, 0, 0], centro: true, lados: 10, color: r.elige(cols), tinta: true });
      p.cilindro({ radio: rad * 0.55, alto: 0.01, en: [x, by + rad, D - 0.025], gira: [90, 0, 0], centro: true, lados: 8, color: r.elige(tapas), tinta: false });
    }
  }
  return p.fin();
});

registrar('scriptorio_pergamino', {
  mundo: 'antiguo',
  desc: 'Cosas de escriba para la mesa (0,6 x 0,4 m, apoyadas en y = 0): pergamino extendido con líneas de texto, un rollo, tintero con pluma. Sin luz.',
  op: { semilla: 1 },
}, (o) => {
  const p = new Pieza('scriptorio_pergamino');
  const hoja = tex.papel({ color: '#f6e3b0' });
  p.caja({ tam: [0.42, 0.012, 0.3], en: [0, 0, 0], gira: [0, 8, 0], textura: hoja });
  for (let i = 0; i < 6; i++) p.caja({ tam: [i % 3 === 2 ? 0.2 : 0.3, 0.002, 0.012], en: [-0.01 + (i % 3 === 2 ? -0.05 : 0), 0.013, -0.1 + i * 0.038], gira: [0, 8, 0], color: '#5a3a2a', tinta: false, sombra: false });
  p.cilindro({ radio: 0.03, alto: 0.34, en: [-0.2, 0.03, 0.2], gira: [0, 0, 90], centro: true, lados: 10, color: '#efd9a0' });
  p.cilindro({ radio: 0.034, alto: 0.01, en: [-0.03, 0.03, 0.2], gira: [0, 0, 90], centro: true, lados: 8, color: '#b3202c', tinta: false });
  // tintero y pluma
  p.cilindro({ radio: 0.04, alto: 0.07, en: [0.26, 0, -0.1], lados: 10, color: '#2f2a6e' });
  p.cilindro({ radio: 0.022, alto: 0.01, en: [0.26, 0.07, -0.1], lados: 8, color: '#10102a', tinta: false });
  p.cilindro({ radio: 0.004, alto: 0.34, en: [0.34, 0.22, -0.1], gira: [0, 0, -28], centro: true, lados: 5, color: '#ffffff', tinta: false });
  p.caja({ tam: [0.06, 0.2, 0.004], en: [0.405, 0.33, -0.1], centro: true, gira: [0, 0, -28], color: '#fff6dc', tinta: true });
  return p.fin();
});

registrar('scriptorio_vigas', {
  mundo: 'antiguo',
  desc: 'Vigas de madera de techo a lo largo de X (`largo` 6,4 m, `n` vigas separadas `sep` en Z; el origen es la cara de abajo de la primera, y = altura del techo menos el canto).',
  op: { largo: 6.4, n: 5, sep: 1.3, canto: 0.28, color: '#7a3a1c' },
}, (o) => {
  const p = new Pieza('scriptorio_vigas');
  const madera = tex.madera({ color: o.color });
  for (let i = 0; i < o.n; i++) p.caja({ tam: [o.largo, o.canto, 0.22], en: [0, 0, i * o.sep], textura: madera });
  return p.fin();
});
