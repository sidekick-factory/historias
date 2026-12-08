// Mueble de mancuernas de dos baldas, lleno.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_mancuernas', {
  mundo: 'comun',
  desc: 'Mueble de mancuernas de 2 m a lo largo de X con dos baldas inclinadas (0,9 m de alto), `n` mancuernas hexagonales por balda, de menor a mayor. El frente mira a +Z.',
  op: { largo: 2, n: 6, color: '#f2c230', pesas: '#2b2e38' },
}, (o) => {
  const p = new Pieza('gimnasio_mancuernas');
  const L = o.largo;
  for (const x of [-L / 2 + 0.05, 0, L / 2 - 0.05]) {
    p.caja({ tam: [0.06, 0.06, 0.62], en: [x, 0, 0], color: o.color });
    p.tubo({ puntos: [[x, 0.05, 0.22], [x, 0.45, 0.16], [x, 0.85, -0.12]], radio: 0.03, curva: false, color: o.color, lados: 6 });
  }
  const baldas = [[0.45, 0.17], [0.82, -0.1]];
  baldas.forEach(([y, z], k) => {
    p.caja({ tam: [L, 0.04, 0.3], en: [0, y - 0.04, z], gira: [12, 0, 0], color: o.color });
    for (let i = 0; i < o.n; i++) {
      const r = 0.055 + (k * o.n + i) * 0.004, x = -L / 2 + 0.17 + (i * (L - 0.34)) / (o.n - 1);
      for (const dz of [-0.11, 0.11]) p.cilindro({ radio: r, alto: 0.08, lados: 6, centro: true, gira: [90, 0, 0], en: [x, y + r, z + dz], color: o.pesas });
      p.cilindro({ radio: 0.018, alto: 0.16, lados: 8, centro: true, gira: [90, 0, 0], en: [x, y + r, z], color: '#cfd4de' });
    }
  });
  return p.fin();
});
