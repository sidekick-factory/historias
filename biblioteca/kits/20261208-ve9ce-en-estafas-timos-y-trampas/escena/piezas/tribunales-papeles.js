// Montañas de papeles del plató «tribunales»: torres de legajos atados con cinta roja, pergaminos enrollados y hojas
// sueltas por el suelo.   ['tribunales-papeles', { en: [x, y, z], torres: 3, alto: 1.2, ancho: 1.2, sueltos: 6 }]
// Exporta `pilaPapeles(p, o)` para que el estrado lleve las suyas encima.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const HOJAS = ['#fbf6e6', '#f3e3b8', '#ffffff', '#eadbb0', '#f7ecd0'];
const CINTA = '#d42a2a';

/** Torres de legajos en un rectángulo `ancho` × `fondo`, centradas en [x0, y0, z0]. */
export function pilaPapeles(p, { x0 = 0, y0 = 0, z0 = 0, torres = 3, alto = 1.2, ancho = 1.2, fondo = 0.6, semilla = 1, pergaminos = 2 } = {}) {
  const r = azar(semilla);
  for (let k = 0; k < torres; k++) {
    const cx = x0 + (torres === 1 ? 0 : -ancho / 2 + 0.2 + (k * (ancho - 0.4)) / (torres - 1)) + (r() - 0.5) * 0.08;
    const cz = z0 + (r() - 0.5) * (fondo - 0.4);
    const h = alto * (0.6 + r() * 0.5);
    let y = y0, inc = 0;
    while (y < y0 + h) {
      const t = 0.08 + r() * 0.07, w = 0.36 + r() * 0.08, d = 0.27 + r() * 0.06;
      inc += (r() - 0.45) * 0.03;
      const col = HOJAS[Math.floor(r() * HOJAS.length)];
      p.caja({ tam: [w, t, d], en: [cx + inc, y, cz], gira: [0, (r() - 0.5) * 24, 0], color: col });
      if (r() < 0.4) p.caja({ tam: [0.04, t + 0.01, d + 0.01], en: [cx + inc, y - 0.005, cz], gira: [0, (r() - 0.5) * 10, 0], color: CINTA, funde: true });
      y += t;
    }
  }
  for (let k = 0; k < pergaminos; k++) {
    const x = x0 + (r() - 0.5) * ancho, z = z0 + fondo / 2 - 0.05;
    p.cilindro({ radio: 0.05, alto: 0.5, centro: true, en: [x, y0 + 0.05, z], gira: [0, (r() - 0.5) * 60, 90], color: '#efdcaa', lados: 10 });
    p.cilindro({ radio: 0.055, alto: 0.05, centro: true, en: [x, y0 + 0.05, z], gira: [0, (r() - 0.5) * 60, 90], color: CINTA, lados: 10, funde: true });
  }
}

registrar('tribunales-papeles', {
  mundo: 'comun',
  desc: 'Montaña de legajos atados con cinta roja (torres de ~1,2 m), pergaminos y hojas sueltas en el suelo.',
  op: { torres: 3, alto: 1.2, ancho: 1.2, fondo: 0.6, sueltos: 6, pergaminos: 2, semilla: 1 },
}, (o) => {
  const p = new Pieza('tribunales-papeles');
  pilaPapeles(p, { torres: o.torres, alto: o.alto, ancho: o.ancho, fondo: o.fondo, semilla: o.semilla, pergaminos: o.pergaminos });
  const r = azar(o.semilla + 17);
  for (let k = 0; k < o.sueltos; k++) {
    const a = r() * 6.28, d = 0.5 + r() * 0.9;
    p.caja({ tam: [0.21, 0.006, 0.3], en: [Math.cos(a) * d * (o.ancho / 1.2 + 0.4), 0.012, Math.sin(a) * d * 0.7 + 0.3], gira: [0, r() * 180, 0], color: tono(HOJAS[k % HOJAS.length], 1), tinta: k % 2 === 0 });
  }
  return p.fin();
});
