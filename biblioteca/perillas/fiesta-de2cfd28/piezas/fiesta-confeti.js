// Confeti tirado por el suelo (a 1,2 cm). `en` = centro de la zona. Opciones: zona [6, 4] (ancho, fondo), n 60, semilla 1, colores.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fiesta_confeti', { mundo: 'comun', desc: 'Confeti de colores esparcido por el suelo (tiras y circulitos planos, sin tinta).',
  op: { zona: [6, 4], n: 60, semilla: 1, colores: ['#ff2e7e', '#ffd23f', '#00b8a9', '#4d7cff', '#ff7a1a', '#ffffff', '#7b2ff7'] } }, (o) => {
  const p = new Pieza('fiesta_confeti', { tinta: 'suelo' }), r = util.azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const c = o.colores[i % o.colores.length], x = r.entre(-o.zona[0] / 2, o.zona[0] / 2), z = r.entre(-o.zona[1] / 2, o.zona[1] / 2);
    if (i % 3) p.caja({ tam: [r.entre(0.05, 0.1), 0.002, 0.025], en: [x, 0.012, z], gira: [0, r.entre(0, 180), 0], color: c, tinta: false, sombra: false });
    else p.cilindro({ radio: 0.028, alto: 0.002, lados: 8, en: [x, 0.012, z], color: c, tinta: false, sombra: false });
  }
  return p.fin();
});
