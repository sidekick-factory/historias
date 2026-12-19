// Pieza del plató «taller»: bandeja inclinada con 3 filas × 10 pelotas numeradas (0-9) de la pieza compartida `pelota`.
// Cada columna repite su número en las 3 filas. `pintada: true` = todas azules con goteos salvo las columnas de `sin`
// (por defecto el 4 y el 6, que quedan naranjas). Origen = centro de la bandeja sobre la mesa; mira a +Z.
// Las pelotas son de 5 cm de radio (hay que caber en 1,1 m de mesa); partes.tablero (el tablero con todas las pelotas).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './pelota.js';

export const BAND = { radio: 0.05, paso: 0.102, inclina: 35, pivote: [0, 0.02, 0.08], filas: 3, cols: 10 };

/** Centro (en el mundo) de la pelota de la columna n (0-9), fila 0..2, de una bandeja puesta en `origen`. */
export function posBola(n, fila, origen, op = {}) {
  const B = { ...BAND, ...op };
  const x = (n - (B.cols - 1) / 2) * B.paso, y = 0.06 + B.radio + fila * B.paso, z = 0.04;
  const f = -B.inclina * Math.PI / 180;
  const yy = y * Math.cos(f) - z * Math.sin(f), zz = y * Math.sin(f) + z * Math.cos(f);
  return [+(origen[0] + B.pivote[0] + x).toFixed(3), +(origen[1] + B.pivote[1] + yy).toFixed(3), +(origen[2] + B.pivote[2] + zz).toFixed(3)];
}

registrar('taller_bandeja_pelotas', {
  mundo: 'comun',
  desc: 'Bandeja inclinada de 3×10 pelotas numeradas 0-9 (1,1 m de ancho). `pintada: true`: azules con goteos salvo las columnas de `sin` ([4, 6]) que quedan naranjas.',
  op: { pintada: false, sin: [4, 6], radio: 0.05, inclina: 35, tablero: '#f3ead7', borde: '#8a4b2a', color: '#ff8a1f', pintura: '#4f86d6' },
}, (o) => {
  const B = { ...BAND, radio: o.radio, inclina: o.inclina };
  const W = B.cols * B.paso + 0.08, H = B.filas * B.paso + 0.14;
  const p = new Pieza('taller_bandeja_pelotas');
  const t = p.parte('tablero', { en: B.pivote, gira: [-B.inclina, 0, 0] });
  t.caja({ tam: [W, H, 0.02], en: [0, 0, -0.01], color: o.tablero });
  t.caja({ tam: [W + 0.04, 0.05, 0.05], en: [0, -0.01, 0.0], color: o.borde });          // labio delantero
  for (const s of [-1, 1]) t.caja({ tam: [0.035, H, 0.045], en: [s * (W / 2 + 0.005), 0, 0], color: o.borde });
  t.caja({ tam: [W + 0.04, 0.04, 0.045], en: [0, H - 0.03, 0], color: o.borde });
  for (let n = 0; n < B.cols; n++) {
    const pintada = o.pintada && !o.sin.includes(n);
    for (let f = 0; f < B.filas; f++) {
      const g = hacer('pelota', { n, radio: o.radio, pintada, color: o.color, pintura: o.pintura });
      t.pon(g, { en: [(n - (B.cols - 1) / 2) * B.paso, 0.06 + o.radio + f * B.paso, 0.04] });
    }
  }
  // puntales traseros (se ven desde arriba)
  const f = B.inclina * Math.PI / 180;
  const alto = (H * Math.cos(f)) + 0.02, fondo = H * Math.sin(f);
  const len = Math.hypot(alto, fondo + 0.12);
  for (const s of [-1, 1]) p.caja({ tam: [0.03, len, 0.03], en: [s * (W / 2 - 0.05), 0, B.pivote[2] - fondo - 0.12 - 0.03], gira: [Math.atan2(fondo + 0.12, alto) * 180 / Math.PI, 0, 0], color: o.borde });
  return p.fin();
});
export default 'taller_bandeja_pelotas';
