// Estantería de tienda de esquina llena de productos de colores (cajas, latas, botellas, bolsas). Sin verdes.
import { Pieza, registrar } from '../motor/src/motor.js';

function rng(s) { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const COL = ['#e63b3b', '#f6c32c', '#2f6fe0', '#ff8a2a', '#e8509a', '#8a4fd6', '#ffffff', '#5bc0f0', '#ff6b4a', '#c0392b'];

registrar('tienda_estante', {
  mundo: 'actual',
  desc: 'Estantería de tienda de 1,25 × 1,85 m y 0,4 de fondo con 5 baldas de madera llenas de cajas, latas, botellas y bolsas de colores (cambian con `semilla`). El frente mira a +Z.',
  op: { ancho: 1.25, alto: 1.85, fondo: 0.4, baldas: 5, madera: '#b9783a', trasera: '#f6d98a', semilla: 1 },
}, (o) => {
  const p = new Pieza('tienda_estante');
  const W = o.ancho, H = o.alto, D = o.fondo, az = rng(o.semilla * 97 + 5);
  p.caja({ tam: [W, 0.1, D], color: '#5a3a2a' });
  for (const s of [-1, 1]) p.caja({ tam: [0.04, H, D], en: [s * (W / 2 - 0.02), 0, 0], color: o.madera });
  p.caja({ tam: [W - 0.08, H - 0.1, 0.02], en: [0, 0.1, -D / 2 + 0.01], color: o.trasera });
  p.caja({ tam: [W, 0.04, D + 0.02], en: [0, H, 0], color: o.madera });
  const paso = (H - 0.14) / o.baldas;
  for (let b = 0; b < o.baldas; b++) {
    const y = 0.1 + b * paso;
    if (b) p.caja({ tam: [W - 0.08, 0.03, D - 0.02], en: [0, y - 0.03, 0.0], color: o.madera });
    const ymax = paso - 0.07;
    let x = -W / 2 + 0.07;
    while (x < W / 2 - 0.12) {
      const w = 0.07 + az() * 0.07, tipo = az(), c = COL[Math.floor(az() * COL.length)], c2 = COL[Math.floor(az() * COL.length)];
      if (x + w > W / 2 - 0.06) break;
      const cx = x + w / 2, zf = D / 2 - 0.04 - az() * 0.03;
      if (tipo < 0.4) {
        const h = Math.min(ymax, 0.16 + az() * 0.14);
        p.caja({ tam: [w, h, 0.12], en: [cx, y, zf - 0.06], color: c });
        p.caja({ tam: [w * 0.85, h * 0.32, 0.006], en: [cx, y + h * 0.35, zf + 0.004], color: c2 === c ? '#ffffff' : c2, funde: true });
      } else if (tipo < 0.65) {
        const h = Math.min(ymax, 0.1 + az() * 0.06);
        p.cilindro({ radio: w * 0.45, alto: h, en: [cx, y, zf - 0.05], lados: 12, color: c });
        p.cilindro({ radio: w * 0.455, alto: h * 0.35, en: [cx, y + h * 0.3, zf - 0.05], lados: 12, color: '#ffffff', funde: true });
      } else if (tipo < 0.85) {
        const h = Math.min(ymax - 0.02, 0.2 + az() * 0.06);
        p.cilindro({ radio: w * 0.4, alto: h * 0.7, en: [cx, y, zf - 0.05], lados: 12, color: c });
        p.cilindro({ radio: w * 0.17, alto: h * 0.3, en: [cx, y + h * 0.7, zf - 0.05], lados: 10, color: c, funde: true });
        p.cilindro({ radio: w * 0.2, alto: 0.025, en: [cx, y + h, zf - 0.05], lados: 10, color: '#ffd23a' });
      } else {
        const h = Math.min(ymax, 0.2 + az() * 0.07);
        p.caja({ tam: [w * 1.1, h, 0.06], en: [cx, y, zf - 0.04], gira: [0, 0, (az() - 0.5) * 8], color: c });
        p.caja({ tam: [w * 0.9, h * 0.25, 0.007], en: [cx, y + h * 0.45, zf - 0.005], color: '#fff6dc', funde: true });
      }
      x += w + 0.015 + az() * 0.03;
    }
  }
  return p.fin();
});
