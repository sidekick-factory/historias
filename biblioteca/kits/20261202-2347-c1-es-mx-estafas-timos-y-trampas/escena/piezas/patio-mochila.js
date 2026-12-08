// La mochila roja de la historia (plató «patio»): 0,5 m de alto, con dos asas largas que salen a los dos lados para que
// cada niño tire de una.
//   ['patio_mochila', { en: 'mochila', id: 'mochila' }]
// El ORIGEN es el centro de la mochila (no su base): va en el aire, a la altura de las manos de los dos niños.
// partes: bolsa (el cuerpo con su bolsillo), asa_izq, asa_der (cada asa con su pivote donde se cose a la mochila: giran
// en Z para que se tensen o se aflojen). Para el tirón, quien monta mueve la pieza entera (position.x) con alFotograma.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('patio_mochila', {
  mundo: 'comun',
  desc: 'Mochila escolar roja de 0,5 m con asas largas a los dos lados (origen en su centro). partes: bolsa, asa_izq, asa_der.',
  op: { color: '#e5262f', color2: '#a3141d', asas: '#2a2238', alcance: 0.44 },
}, (o) => {
  const p = new Pieza('patio_mochila');
  const W = 0.38, H = 0.5, D = 0.2;
  const b = p.parte('bolsa', { en: [0, 0, 0] });
  // cuerpo con la parte de arriba redonda
  b.caja({ tam: [W, H - W / 2, D], en: [0, -H / 2, 0], color: o.color });
  b.cilindro({ radio: W / 2, alto: D, gira: [90, 0, 0], centro: true, en: [0, H / 2 - W / 2, 0], color: o.color, lados: 20, funde: true });
  // bolsillo de delante con su cremallera y una tira reflectante
  b.caja({ tam: [W * 0.78, H * 0.36, 0.07], en: [0, -H / 2 + 0.04, D / 2], color: o.color2 });
  b.caja({ tam: [W * 0.7, 0.018, 0.02], en: [0, -H / 2 + 0.04 + H * 0.36 - 0.03, D / 2 + 0.07], color: '#ffd23f', tinta: false });
  b.caja({ tam: [W * 0.78 + 0.01, 0.035, 0.02], en: [0, -H / 2 + 0.1, D / 2 + 0.065], color: '#f6f3ea', tinta: false });
  // cremallera de la tapa (arco) y su tirador
  b.tubo({ puntos: [[-W / 2 + 0.03, H / 2 - W / 2, D / 2 + 0.005], [-W * 0.3, H / 2 - 0.06, D / 2 + 0.005], [0, H / 2 - 0.015, D / 2 + 0.005], [W * 0.3, H / 2 - 0.06, D / 2 + 0.005], [W / 2 - 0.03, H / 2 - W / 2, D / 2 + 0.005]], radio: 0.01, color: '#ffd23f', tinta: false });
  b.caja({ tam: [0.03, 0.07, 0.02], en: [W * 0.3, H / 2 - 0.13, D / 2 + 0.012], color: '#ffd23f' });
  // asa de mano de arriba
  b.tubo({ puntos: [[-0.06, H / 2 - 0.01, 0], [-0.04, H / 2 + 0.06, 0], [0.04, H / 2 + 0.06, 0], [0.06, H / 2 - 0.01, 0]], radio: 0.016, color: o.asas });
  // las dos asas largas: del hombro de la mochila hacia fuera, con un lazo para la mano
  const A = o.alcance;
  for (const s of [-1, 1]) {
    const a = p.parte(s < 0 ? 'asa_izq' : 'asa_der', { en: [s * (W / 2 - 0.04), H / 2 - 0.09, D / 2 + 0.02] });
    a.tubo({ puntos: [[0, 0, 0], [s * 0.08, -0.01, 0.03], [s * 0.18, -0.06, 0.06], [s * (A - 0.06), -0.12, 0.07], [s * A, -0.14, 0.06]], radio: 0.022, color: o.asas, lados: 6 });
    a.tubo({ puntos: [[s * A, -0.14, 0.06], [s * (A + 0.05), -0.1, 0.06], [s * (A + 0.08), -0.16, 0.06], [s * (A + 0.04), -0.21, 0.06], [s * (A - 0.01), -0.17, 0.06], [s * A, -0.14, 0.06]], radio: 0.018, color: o.asas, lados: 6, funde: true });
    a.caja({ tam: [0.05, 0.035, 0.035], en: [s * 0.18, -0.075, 0.06], centro: true, color: '#c9ced8', funde: true });
  }
  return p.fin();
});
