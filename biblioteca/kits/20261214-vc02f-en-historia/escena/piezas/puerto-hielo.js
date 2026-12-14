// puerto_hielo — témpanos planos de hielo flotando sobre el agua (y = 0), para romper la línea del mar.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('puerto_hielo', { mundo: 'comun', desc: 'Témpanos de hielo (`n`) repartidos en una zona `[ancho, fondo]` alrededor del origen.', op: { n: 8, zona: [10, 6], semilla: 2 } }, (o) => {
  const p = new Pieza('puerto_hielo');
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const rad = r.entre(0.5, 1.4), x = r.entre(-o.zona[0] / 2, o.zona[0] / 2), z = r.entre(-o.zona[1] / 2, o.zona[1] / 2);
    p.cilindro({ radio: rad, radio2: rad * 0.9, alto: 0.16, lados: 7, en: [x, -0.04, z], gira: [0, r.entre(0, 90), 0], color: i % 2 ? '#e8f3ff' : '#d4e8fb', plana: true });
    p.cilindro({ radio: rad * 0.75, radio2: rad * 0.6, alto: 0.05, lados: 7, en: [x, 0.12, z], gira: [0, r.entre(0, 90), 0], color: '#ffffff', plana: true, tinta: false });
  }
  return p.fin();
});
