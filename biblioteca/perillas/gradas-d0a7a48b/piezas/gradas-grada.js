import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Gradas de aula con pupitre corrido. Fila i: de pie en y = y0 + i·esc, z = z0 − i·dz. Se coloca en el origen.
// La última grada llega hasta la pared (zFondo) y hace de descansillo.
registrar('gradas_grada', {
  mundo: 'comun',
  desc: 'Gradas de madera de aula (filas escalones de esc m) con pupitre corrido delante de cada fila. Se pone en el origen: la fila 0 en z0, y = y0.',
  op: { filas: 4, ancho: 12, dz: 1.1, esc: 0.45, y0: 0.45, z0: 0.2, zFondo: -4.7, madera: '#a56c3a', frente: '#c98a3e', tapa: '#f6e6b8', panel: '#1f7a8c' },
}, (o) => {
  const p = new Pieza('gradas_grada');
  const mad = tex.tablones({ color: o.madera });
  for (let i = 0; i < o.filas; i++) {
    const y = o.y0 + i * o.esc, z = o.z0 - i * o.dz;
    const delante = z + o.dz / 2 + (i === 0 ? 0.05 : 0);
    const detras = i === o.filas - 1 ? o.zFondo + 0.02 : z - o.dz / 2;
    // cuerpo del escalón (la huella con otra textura que el canto)
    p.caja({ tam: [o.ancho, y, delante - detras], en: [0, 0, (delante + detras) / 2], color: o.frente });
    p.caja({ tam: [o.ancho, 0.03, delante - detras], en: [0, y, (delante + detras) / 2], textura: mad, funde: true });
    // franja de color en el canto del escalón
    p.caja({ tam: [o.ancho, 0.07, 0.03], en: [0, y - 0.1, delante + 0.005], color: i % 2 ? '#2e6fd0' : '#d9a441', funde: true });
    // pupitre corrido: tablero, canto y panel frontal, en tramos
    const tramos = Math.round(o.ancho / 2.4), L = o.ancho / tramos - 0.14;
    for (let k = 0; k < tramos; k++) {
      const x = -o.ancho / 2 + (k + 0.5) * (o.ancho / tramos);
      p.caja({ tam: [L, 0.05, 0.46], en: [x, y + 0.72, z + 0.40], color: o.tapa });
      p.caja({ tam: [L, 0.5, 0.04], en: [x, y + 0.24, z + 0.45], color: o.panel });
      for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.5, 0.4], en: [x + s * (L / 2 - 0.03), y + 0.24, z + 0.4], color: o.panel, funde: true });
    }
  }
  return p.fin();
});
