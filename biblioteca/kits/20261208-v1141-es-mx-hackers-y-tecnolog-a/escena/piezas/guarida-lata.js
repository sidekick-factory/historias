// Latas de refresco de atrezo (algo grandes, para que se lean en cuadro): de pie o tumbadas, en grupo.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('guarida_lata', {
  mundo: 'comun',
  desc: 'Latas de refresco de 17 cm (un poco grandes para que se lean): `n` latas repartidas con `semilla`, alguna tumbada si `tumbadas`. `colores` de las latas.',
  op: { n: 1, alto: 0.17, colores: ['#e23b3b', '#2f6fe0', '#f2d43a', '#e8e8f0'], tumbadas: true, separa: 0.2, semilla: 1 },
}, (o) => {
  const p = new Pieza('guarida_lata');
  const r = util.azar(o.semilla), R = o.alto * 0.3;
  for (let i = 0; i < o.n; i++) {
    const col = o.colores[Math.floor(r() * o.colores.length) % o.colores.length];
    const x = o.n === 1 ? 0 : r.entre(-o.separa, o.separa), z = o.n === 1 ? 0 : r.entre(-o.separa, o.separa);
    const tumbada = o.tumbadas && o.n > 1 && r() < 0.35;
    if (tumbada) {
      const g = r.entre(0, 180);
      p.cilindro({ radio: R, alto: o.alto, lados: 14, centro: true, en: [x, R, z], gira: [0, g, 90], color: col });
    } else {
      p.cilindro({ radio: R, alto: o.alto, lados: 14, en: [x, 0, z], color: col });
      p.cilindro({ radio: R * 1.002, alto: o.alto * 0.22, lados: 14, en: [x, o.alto * 0.4, z], color: '#f6f3ea', funde: true });
      p.cilindro({ radio: R * 0.82, alto: 0.008, lados: 14, en: [x, o.alto, z], color: '#c9ced8', funde: true });
    }
  }
  return p.fin();
});
