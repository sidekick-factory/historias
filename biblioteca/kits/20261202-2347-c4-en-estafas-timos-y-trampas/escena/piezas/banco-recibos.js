// banco · montaña de recibos sobre la mesa del jefe. El pivote está en la base: scale.y la hace crecer hasta el techo.
import { Pieza, registrar } from '../motor/src/motor.js';

const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const PAPELES = ['#fffdf2', '#fff1b8', '#ffd9e2', '#d9efff', '#eaffd2', '#ffe7c7'];

registrar('banco-recibos', {
  mundo: 'dinero',
  desc: 'Montaña de recibos de papel de colores claros, atados en fajos torcidos (0,6 × 0,45 m; `alto` 0,5). Base en y = 0: scale.y la hace crecer (×5,6 llega de una mesa al techo de 3,6 m). partes.pila (los fajos) y partes.sueltos (hojas que asoman arriba).',
  op: { alto: 0.5, ancho: 0.6, fondo: 0.45, capas: 16, semilla: 3 },
}, (o) => {
  const p = new Pieza('banco-recibos');
  const r = azar(o.semilla * 7919 + 11);
  const pila = p.parte('pila');
  const h = o.alto / o.capas;
  for (let i = 0; i < o.capas; i++) {
    const w = o.ancho * (0.86 + r() * 0.16), d = o.fondo * (0.84 + r() * 0.16);
    const col = PAPELES[Math.floor(r() * PAPELES.length)];
    pila.caja({ tam: [w, h * 0.96, d], en: [(r() - 0.5) * 0.07, i * h, (r() - 0.5) * 0.05], gira: (r() - 0.5) * 18, color: col });
    // una goma o una cinta en algunos fajos
    if (i % 4 === 1) pila.caja({ tam: [0.035, h * 0.98, d + 0.012], en: [(r() - 0.5) * 0.2, i * h, 0], color: '#d23a3a', funde: true, tinta: false });
  }
  // hojas que asoman por los lados (planas, con su contorno)
  for (let i = 0; i < 7; i++) {
    const y = (0.1 + r() * 0.8) * o.alto, s = i % 2 ? 1 : -1;
    pila.caja({ tam: [0.2, 0.006, 0.26], en: [s * (o.ancho / 2 - 0.02), y, (r() - 0.5) * 0.2], gira: [0, (r() - 0.5) * 60, s * (4 + r() * 10)], color: PAPELES[i % PAPELES.length] });
  }
  const sueltos = p.parte('sueltos', { en: [0, o.alto, 0] });
  for (let i = 0; i < 4; i++) sueltos.caja({ tam: [0.2, 0.006, 0.27], en: [(r() - 0.5) * 0.25, 0.004 + i * 0.007, (r() - 0.5) * 0.15], gira: [(r() - 0.5) * 14, r() * 180, (r() - 0.5) * 14], color: PAPELES[(i + 2) % PAPELES.length] });
  return p.fin();
});
