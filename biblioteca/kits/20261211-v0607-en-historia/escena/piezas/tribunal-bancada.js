// tribunal_bancada — banco de público con respaldo (largo × 0,5 m; asiento a 0,45 m, respaldo a 1,0 m).
// El respaldo queda en el lado +Z: quien se sienta mira a −Z (hacia el estrado). `filas` repite el banco hacia +Z
// cada `paso` m (por defecto 1,05). Origen: centro de la primera fila, en el suelo.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_bancada', {
  mundo: 'comun',
  desc: 'Banco de público con respaldo (asiento 0,45 m, respaldo 1,0 m, mira a −Z). `filas` lo repite hacia +Z cada `paso` m.',
  op: { largo: 3, filas: 1, paso: 1.05, color: '#8a3e18', oro: '#e8b230', cojin: null },
}, (o) => {
  const p = new Pieza('tribunal_bancada');
  const L = o.largo;
  for (let i = 0; i < o.filas; i++) {
    const z = i * o.paso;
    p.caja({ tam: [L, 0.06, 0.46], en: [0, 0.4, z], textura: tex.tablones({ color: o.color, tablas: 3, metros: 1 }) });
    p.caja({ tam: [L, 0.46, 0.05], en: [0, 0.5, z + 0.22], textura: tex.tablones({ color: tono(o.color, 0.9), tablas: 3, metros: 1 }) });
    p.caja({ tam: [L + 0.06, 0.05, 0.08], en: [0, 0.96, z + 0.22], color: tono(o.color, 1.2) });
    for (const s of [-1, 1]) {
      p.caja({ tam: [0.07, 1.04, 0.5], en: [s * (L / 2 + 0.02), 0, z + 0.02], color: tono(o.color, 0.8) });
      p.esfera({ radio: 0.05, en: [s * (L / 2 + 0.02), 1.08, z + 0.2], color: o.oro, lados: 8 });
    }
    if (o.cojin) p.caja({ tam: [L - 0.1, 0.05, 0.4], en: [0, 0.46, z - 0.01], color: o.cojin });
  }
  return p.fin();
});
