// Mantel de cuadros (vichy) que cubre el tablero y cae un poco por los lados.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const vichy = (c1, c2) => texturaPropia(`cocina-vichy-${c1}-${c2}`, 0.32, 256, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  const n = 4, s = w / n;
  g.globalAlpha = 1;
  for (let i = 0; i < n; i++) { if (i % 2) continue; g.fillStyle = c1; g.fillRect(i * s, 0, s, h); g.fillRect(0, i * s, w, s); }
  g.fillStyle = c2; for (let i = 0; i < n; i += 2) for (let j = 0; j < n; j += 2) g.fillRect(i * s, j * s, s, s);
});

registrar('cocina_mantel', {
  mundo: 'comun',
  desc: 'Mantel de cuadros vichy para `mesa_simple` (tablero de `ancho` × `fondo`, a `alto`): una caja fina que cubre el tablero y cae `caida` m. Su cara de arriba queda en `alto` + 0,005.',
  op: { ancho: 1.4, fondo: 0.8, alto: 0.75, caida: 0.14, color: '#9cc9ff', color2: '#3d7fe0' },
}, (o) => {
  const p = new Pieza('cocina_mantel');
  p.caja({ tam: [o.ancho + 0.05, o.caida + 0.005, o.fondo + 0.05], en: [0, o.alto - o.caida, 0], textura: vichy(o.color, o.color2) });
  return p.fin();
});
