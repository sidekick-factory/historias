// Racimo de globos atado a un pesito del suelo. `en` = el pesito (suelo). Opciones: n 7, alto 2.3 (m hasta los globos), semilla 1, colores.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fiesta_globos', { mundo: 'comun', desc: 'Racimo de globos de colores con hilos atados a un pesito del suelo (alto 2,3 m).',
  op: { n: 7, alto: 2.3, semilla: 1, colores: ['#ff3b5c', '#ffd23f', '#2ec4b6', '#4d7cff', '#ff8a1f', '#b455f0', '#7ed957'] } }, (o) => {
  const p = new Pieza('fiesta_globos'), r = util.azar(o.semilla);
  p.cilindro({ radio: 0.09, alto: 0.1, lados: 10, color: '#6b4a8a' });
  for (let i = 0; i < o.n; i++) {
    const a = (i / o.n) * Math.PI * 2 + r.entre(-0.3, 0.3), rr = r.entre(0.12, 0.38);
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr * 0.6, y = o.alto + r.entre(-0.1, 0.4) * (1 - rr);
    const c = o.colores[i % o.colores.length];
    p.tubo({ puntos: [[0, 0.1, 0], [x * 0.3, y * 0.45, z * 0.3], [x * 0.8, y - 0.2, z * 0.8]], radio: 0.005, lados: 4, color: '#3f3a4a', tinta: false, sombra: false });
    p.esfera({ radio: 0.19, lados: 14, achata: 1.22, en: [x, y, z], color: c });
    p.cilindro({ radio: 0.03, radio2: 0.0, alto: 0.05, lados: 6, en: [x * 0.8, y - 0.2 - 0.0, z * 0.8], color: c, tinta: false });
    p.esfera({ radio: 0.04, lados: 6, achata: 0.6, en: [x - 0.07, y + 0.1, z + 0.14], color: '#ffffff', tinta: false, sombra: false });
  }
  return p.fin();
});
