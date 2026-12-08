// Caja de pizza ABIERTA de 0,45 m con tres porciones dentro y la tapa levantada hacia el fondo (−Z). Se apoya en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto-pizza', {
  mundo: 'comun',
  desc: 'Caja de pizza abierta (0,45 m) con porciones; la tapa se levanta hacia −Z.',
  op: { lado: 0.45, carton: '#d9a75f', porciones: 3 },
}, (o) => {
  const p = new Pieza('cuarto-pizza');
  const l = o.lado;
  p.caja({ tam: [l, 0.04, l], color: o.carton });
  p.caja({ tam: [l * 0.9, 0.006, l * 0.9], en: [0, 0.04, 0], color: '#b9884a', funde: true });
  // tapa levantada
  p.caja({ tam: [l, l, 0.012], en: [0, 0.04, -l / 2], gira: [-18, 0, 0], color: o.carton });
  p.cilindro({ radio: l * 0.22, alto: 0.004, centro: true, gira: [72, 0, 0], en: [0, 0.04 + l * 0.48, -l / 2 + 0.02], color: '#e0262b', lados: 16, sombra: false });
  // porciones (cuñas de queso con pepperoni)
  for (let i = 0; i < o.porciones; i++) {
    const a = i * 60 - 30;
    p.cilindro({ radio: l * 0.4, alto: 0.02, arco: 55, lados: 8, en: [0, 0.046, 0], gira: [0, a, 0], color: '#f6c94c' });
    const ar = ((a + 27) * Math.PI) / 180;
    p.cilindro({ radio: 0.025, alto: 0.008, lados: 10, en: [Math.sin(ar) * l * 0.22, 0.066, Math.cos(ar) * l * 0.22], color: '#c8302a', funde: true });
  }
  return p.fin();
});
