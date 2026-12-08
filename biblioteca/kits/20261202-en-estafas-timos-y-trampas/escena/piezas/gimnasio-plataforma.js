// Plataforma de halterofilia: tablero de madera en el centro y caucho a los lados. Pegada al suelo.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('gimnasio_plataforma', {
  mundo: 'comun',
  desc: 'Plataforma de halterofilia de `ancho` × `fondo` m y 4 cm de alto: madera en el centro, caucho negro a los lados (en X).',
  op: { ancho: 2.6, fondo: 2.2, madera: '#d39a5a', caucho: '#1d1f26' },
}, (o) => {
  const p = new Pieza('gimnasio_plataforma');
  const W = o.ancho, D = o.fondo, m = W * 0.46;
  p.caja({ tam: [m, 0.04, D], en: [0, 0, 0], textura: tex.tablones({ color: o.madera }) });
  for (const s of [-1, 1]) p.caja({ tam: [(W - m) / 2, 0.035, D], en: [s * (m / 2 + (W - m) / 4), 0, 0], color: o.caucho });
  return p.fin();
});
