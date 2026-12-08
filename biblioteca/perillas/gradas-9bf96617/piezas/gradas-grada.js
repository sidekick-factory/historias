// Gradas de aula: filas de escalones corridos con su pupitre largo delante de cada fila.
// Origen en el centro de la fila 0 (la más cercana a la cámara); las demás suben y se alejan hacia −Z.
// El pupitre tapa de la cintura para abajo a quien se sienta detrás (los alumnos son tarjetas de pie).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('gradas_grada', {
  mundo: 'comun',
  desc: 'Gradas de aula con pupitre corrido por fila (escalón sube hacia −Z).',
  op: { filas: 4, ancho: 13.6, dz: 1, esc: 0.35, madera: '#c98a4a', tapa: '#efc27c', frente: '#a8672f' },
}, (o) => {
  const p = new Pieza('gradas_grada');
  for (let i = 0; i < o.filas; i++) {
    const z = -i * o.dz, h = i * o.esc;
    if (i > 0) {
      p.caja({ tam: [o.ancho, h, o.dz], en: [0, 0, z], textura: tex.tablones({ color: o.madera, semilla: 3 + i }) });
      p.caja({ tam: [o.ancho, 0.03, o.dz], en: [0, h, z], color: '#d9b27a', funde: true });
    }
    // pupitre: tablero con vuelo y faldón por delante
    p.caja({ tam: [o.ancho, 0.05, 0.52], en: [0, h + 0.74, z + 0.3], color: o.tapa });
    p.caja({ tam: [o.ancho - 0.1, 0.74, 0.04], en: [0, h, z + 0.46], color: o.frente });
    // patas/divisores cada 2,6 m
    for (let k = -2; k <= 2; k++) p.caja({ tam: [0.06, 0.74, 0.5], en: [k * 2.6, h, z + 0.28], color: o.frente, funde: true });
  }
  // descansillo del fondo, más alto que la última fila
  const zf = -(o.filas - 1) * o.dz - o.dz * 0.5 - 1.05;
  p.caja({ tam: [o.ancho, (o.filas - 1) * o.esc + 0.4, 2.1], en: [0, 0, zf], textura: tex.tablones({ color: o.madera, semilla: 9 }) });
  return p.fin();
});
