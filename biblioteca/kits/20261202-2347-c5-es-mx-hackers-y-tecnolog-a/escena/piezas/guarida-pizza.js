// Guarida: cajas de pizza apiladas (0,42 × 0,42 m cada una); `abierta` deja la de arriba con la tapa levantada y media
// pizza dentro. Mira a +Z (la tapa se abre hacia el fondo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_pizza', {
  mundo: 'comun',
  desc: 'Cajas de pizza de cartón apiladas (0,42 m, 5 cm cada una) con el logo rojo en la tapa; `abierta` levanta la tapa de la de arriba y enseña media pizza. Mira a +Z.',
  op: { n: 3, abierta: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('guarida_pizza');
  const L = 0.42, h = 0.05;
  let s = o.semilla * 7919 + 13;
  const azar = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < o.n; i++) {
    const ultima = i === o.n - 1;
    const g = (azar() - 0.5) * 18;
    const c = p.parte('caja' + i, { en: [(azar() - 0.5) * 0.04, i * h, (azar() - 0.5) * 0.04], gira: g });
    c.caja({ tam: [L, h * 0.96, L], en: [0, 0, 0], color: '#d9b27c' });
    if (ultima && o.abierta) {
      // fondo de la caja por dentro y media pizza
      c.caja({ tam: [L - 0.03, 0.006, L - 0.03], en: [0, h * 0.96, 0], color: '#c49a62', funde: true });
      c.cilindro({ radio: 0.17, alto: 0.022, lados: 20, arco: 200, en: [0, h * 0.96, 0], color: '#e9a640' });
      c.cilindro({ radio: 0.15, alto: 0.01, lados: 20, arco: 200, en: [0, h * 0.96 + 0.02, 0], color: '#e8442c', funde: true });
      for (let k = 0; k < 5; k++) { const a = 0.4 + k * 0.62; c.cilindro({ radio: 0.025, alto: 0.008, lados: 8, en: [Math.cos(a) * 0.09, h * 0.96 + 0.028, -Math.sin(a) * 0.09], color: '#9e1b2a', funde: true }); }
      const tapa = c.parte('tapa', { en: [0, h * 0.96, -L / 2], gira: [-105, 0, 0] });
      tapa.caja({ tam: [L, 0.012, L], en: [0, 0, L / 2], color: '#e2bd88' });
      tapa.cilindro({ radio: 0.1, alto: 0.004, lados: 18, en: [0, 0.012, L / 2], color: '#d4202e', funde: true });
    } else {
      c.cilindro({ radio: 0.1, alto: 0.004, lados: 18, en: [0, h * 0.96, 0], color: '#d4202e', funde: true });
      c.caja({ tam: [0.14, 0.004, 0.03], en: [0, h * 0.96 + 0.003, 0], color: '#fff3d6', funde: true });
    }
  }
  return p.fin();
});
