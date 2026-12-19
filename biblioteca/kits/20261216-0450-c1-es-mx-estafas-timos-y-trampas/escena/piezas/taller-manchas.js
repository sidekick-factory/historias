// Pieza del plató «taller»: lona de protección con salpicaduras de pintura, pegada al suelo (origen en su centro).
// `lona: false` deja solo las manchas (sobre el suelo). `ancho` × `largo` en metros. Centro en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

const COL = ['#e23b3b', '#f6c32c', '#2f6fd0', '#2fa866', '#d6279b'];

registrar('taller_manchas', {
  mundo: 'comun',
  desc: 'Lona de pintor con salpicaduras de colores (o solo manchas sueltas) pegada al suelo.',
  op: { ancho: 2.6, largo: 1.8, lona: true, n: 26, semilla: 1, color: '#ebe3cf' },
}, (o) => {
  const p = new Pieza('taller_manchas');
  const r = azar(o.semilla);
  if (o.lona) {
    p.caja({ tam: [o.ancho, 0.012, o.largo], en: [0, 0, 0], color: o.color, sombra: false });
    p.caja({ tam: [o.ancho * 0.96, 0.002, 0.03], en: [0, 0.0125, o.largo * 0.42], color: '#d9cfb4', tinta: false, sombra: false });
  }
  const base = o.lona ? 0.016 : 0.006;
  for (let i = 0; i < o.n; i++) {
    const ci = Math.floor(r() * COL.length), rr = r.entre(0.05, 0.22);
    const x = r.entre(-o.ancho / 2 + rr, o.ancho / 2 - rr), z = r.entre(-o.largo / 2 + rr, o.largo / 2 - rr);
    p.cilindro({ radio: rr, alto: 0.002, lados: 12, en: [x, base + ci * 0.003, z], gira: r.entre(0, 180), escala: [1, 1, r.entre(0.45, 0.9)], color: COL[ci], tinta: false, sombra: false });
    for (let k = 0; k < 3; k++) p.cilindro({ radio: rr * r.entre(0.12, 0.25), alto: 0.002, lados: 8, en: [x + r.entre(-2, 2) * rr, base + ci * 0.003, z + r.entre(-2, 2) * rr], color: COL[ci], tinta: false, sombra: false });
  }
  return p.fin();
});
export default 'taller_manchas';
