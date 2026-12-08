// Fila de pesas rusas de colores, en el suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_pesas', {
  mundo: 'comun',
  desc: 'Fila de `n` pesas rusas de colores a lo largo de X (de 0,3 a 0,4 m de alto), en el suelo.',
  op: { n: 4, colores: ['#f2c230', '#2a64d6', '#2fa866', '#ff8a2a'], separa: 0.42 },
}, (o) => {
  const p = new Pieza('gimnasio_pesas');
  for (let i = 0; i < o.n; i++) {
    const r = 0.1 + i * 0.012, x = (i - (o.n - 1) / 2) * o.separa, c = o.colores[i % o.colores.length];
    p.esfera({ radio: r, achata: 0.92, en: [x, r * 0.92, 0], color: c, lados: 18 });
    p.caja({ tam: [r * 1.1, 0.025, r * 1.1], en: [x, 0, 0], color: '#2b2e38' });
    p.tubo({ puntos: [[x - r * 0.62, r * 1.5, 0], [x - r * 0.62, r * 2.25, 0], [x, r * 2.5, 0], [x + r * 0.62, r * 2.25, 0], [x + r * 0.62, r * 1.5, 0]], radio: 0.022, color: '#2b2e38', lados: 8 });
  }
  return p.fin();
});
