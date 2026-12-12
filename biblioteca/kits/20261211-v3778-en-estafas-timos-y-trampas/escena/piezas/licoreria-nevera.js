// Nevera de bebidas con puertas de cristal, latas y paquetes a la vista (espalda en z = 0, mira a +Z).
import { Pieza, registrar } from '../motor/src/motor.js';

const LATAS = ['#d62f2f', '#2a5fd0', '#f2c230', '#c9d3de', '#e8731c', '#7b3fa8', '#e0457b', '#ffffff'];

registrar('licoreria_nevera', {
  mundo: 'actual',
  desc: 'Nevera de tienda de bebidas (1,3 × 2,0 × 0,7 m; espalda en z = 0, mira a +Z): interior luminoso con baldas de latas y botellas, dos puertas de cristal y cabecera con rótulo. `luz: true` añade su charco azulado.',
  op: { ancho: 1.3, alto: 2.0, fondo: 0.7, color: '#2b2f3f', acento: '#d62f2f', texto: 'COLD', semilla: 1, luz: false },
}, (o) => {
  const p = new Pieza('licoreria_nevera');
  let s = o.semilla * 6151 + 5;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const W = o.ancho, H = o.alto, D = o.fondo, T = 0.07;
  p.caja({ tam: [W, 0.14, D], en: [0, 0, D / 2], color: '#1d2030' });
  for (const sx of [-1, 1]) p.caja({ tam: [T, H, D], en: [sx * (W / 2 - T / 2), 0, D / 2], color: o.color });
  p.caja({ tam: [W, 0.32, D + 0.02], en: [0, H - 0.32, D / 2 + 0.01], color: o.acento });
  p.cartel({ tam: [W - 0.2, 0.2], en: [0, H - 0.16, D + 0.025], texto: o.texto, fondo: '#fff6dc', colorTexto: o.acento, borde: '#7a1a1a' });
  p.caja({ tam: [W - T * 2, H - 0.46, 0.03], en: [0, 0.14, 0.04], color: '#eef8ff', emite: '#dff2ff', fuerza: 1.1, tinta: false });
  const n = 4, paso = (H - 0.5) / n;
  for (let b = 0; b < n; b++) {
    const y = 0.14 + b * paso;
    p.caja({ tam: [W - T * 2, 0.02, D - 0.12], en: [0, y, D / 2 - 0.02], color: '#aab6c4', tinta: false });
    const m = Math.floor((W - T * 2 - 0.1) / 0.072);
    for (const fila of [0, 1]) {
      for (let i = 0; i < m; i++) {
        const x = -(m - 1) * 0.036 + i * 0.072 + (fila ? 0.02 : 0);
        const c = LATAS[Math.floor(r() * LATAS.length)];
        const alto = b === 0 ? 0.3 : 0.13;
        p.cilindro({ radio: b === 0 ? 0.045 : 0.033, alto, lados: 8, en: [x, y + 0.01, fila ? D - 0.2 : D - 0.4], color: c });
      }
    }
  }
  // cristal de las puertas, divisoria y tiradores
  p.cristal({ tam: [W - T * 2, H - 0.46], en: [0, 0.14 + (H - 0.46) / 2, D - 0.04], opacidad: 0.12 });
  p.caja({ tam: [0.04, H - 0.44, 0.06], en: [0, 0.14, D - 0.05], color: '#c9d3de' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.025, 0.5, 0.05], en: [sx * 0.07, 0.8, D + 0.0], color: '#e9ebf0' });
  if (o.luz) p.luz({ en: [0, 1.2, D + 0.4], color: '#bfe4ff', fuerza: 0.9, alcance: 3.5 });
  return p.fin();
});
