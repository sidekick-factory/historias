// corte_burbujas: columna de burbujas que suben solas desde y = 0 hasta `alto` (la superficie) y vuelven a salir abajo
// (anima, función pura de t). Cada burbuja es una parte (`burbuja1` …).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar } = util;
const mod = (a, b) => ((a % b) + b) % b;

registrar('corte_burbujas', {
  mundo: 'comun',
  desc: 'Columna de burbujas que suben solas (`alto` m, `n` burbujas, `vel` m/s). Nace en y = 0.',
  op: { n: 7, alto: 5, vel: 0.7, radio: 0.09, color: '#dff8ff', semilla: 1 },
}, (o) => {
  const p = new Pieza('corte_burbujas');
  const r = azar(o.semilla);
  const bs = [];
  for (let i = 0; i < o.n; i++) {
    const rad = o.radio * r.entre(0.5, 1.3);
    const b = p.parte(`burbuja${i + 1}`, { en: [0, 0, 0] });
    b.esfera({ radio: rad, lados: 10, color: o.color, sombra: false });
    b.esfera({ radio: rad * 0.32, lados: 6, en: [-rad * 0.35, rad * 0.4, rad * 0.62], color: '#ffffff', tinta: false, sombra: false });
    bs.push({ nombre: `burbuja${i + 1}`, u: (i + r.entre(0, 0.6)) / o.n, f: r() * 6.28, k: r.entre(0.85, 1.15) });
  }
  p.anima((t, g) => {
    for (const b of bs) {
      const pt = g.userData.partes[b.nombre];
      if (!pt) continue;
      const y = mod(o.vel * b.k * t + b.u * o.alto, o.alto);
      pt.position.set(0.1 * Math.sin(t * 3 * b.k + b.f + y), y, 0.04 * Math.cos(t * 2 + b.f));
      const s = 0.55 + 0.45 * (y / o.alto);
      pt.scale.setScalar(s);
    }
  });
  return p.fin();
});
