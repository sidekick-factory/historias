// banco · recibos sueltos por el suelo o por una mesa (pegados: 1 cm por encima).
import { Pieza, registrar } from '../motor/src/motor.js';

const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const PAPELES = ['#fffdf2', '#fff1b8', '#ffd9e2', '#d9efff', '#eaffd2'];

registrar('banco-hojas', {
  mundo: 'comun',
  desc: 'Hojas de recibo sueltas (0,21 × 0,28 m) desparramadas en una zona de `ancho` × `fondo` m, a 1 cm del suelo.',
  op: { n: 9, ancho: 1.6, fondo: 1.0, semilla: 1 },
}, (o) => {
  const p = new Pieza('banco-hojas');
  const r = azar(o.semilla * 104729 + 7);
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [0.21, 0.004, 0.28], en: [(r() - 0.5) * o.ancho, 0.008 + i * 0.002, (r() - 0.5) * o.fondo], gira: [0, r() * 180, 0], color: PAPELES[i % PAPELES.length], sombra: false });
  }
  return p.fin();
});
