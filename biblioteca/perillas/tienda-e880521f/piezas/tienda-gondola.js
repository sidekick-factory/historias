// Góndola de supermercado de los años 60: estantes de acero con latas, cajas de cereales y botellas de colores
// saturados, y una cabecera con rótulo. Mira a +Z (para la pared izquierda: gira 90). 1,4 × 1,9 m, fondo 0,45.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const ETIQUETAS = ['#e23b3b', '#f2b632', '#2fa866', '#2e7fd9', '#ff7a2f', '#d6336c', '#8e44ad', '#22b8cf'];

registrar('tienda_gondola', { mundo: 'comun', desc: 'Góndola de supermercado con latas, cajas y botellas de colores en 4 estantes y cabecera con rótulo (1,4 × 1,9 m). Mira a +Z. `doble` pone también productos por detrás.',
  op: { ancho: 1.4, alto: 1.9, fondo: 0.45, baldas: 4, color: '#f1ead8', acento: '#e23b3b', rotulo: 'LATAS', rotuloColor: '#ff9f1c', semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_gondola');
  const r = util.azar(o.semilla), W = o.ancho, H = o.alto, D = o.fondo, g = 0.04;
  p.caja({ tam: [W, 0.14, D], color: o.acento });                              // pedestal
  p.caja({ tam: [W, H, 0.03], en: [0, 0, -D / 2 + 0.015], color: '#c9ced8' });  // fondo de chapa
  for (const s of [-1, 1]) p.caja({ tam: [g, H, D], en: [s * (W / 2 - g / 2), 0, 0], color: '#b6bcc8' });
  const paso = (H - 0.14) / o.baldas;
  for (let i = 1; i <= o.baldas; i++) p.caja({ tam: [W - g * 2, 0.03, D - 0.02], en: [0, 0.14 + (i - 1) * paso + 0.0, 0.01], color: i % 2 ? '#e9edf3' : '#dfe4ec', funde: i > 1 });
  // productos: cada balda se llena de grupos de un mismo producto
  for (let i = 0; i < o.baldas; i++) {
    const y = 0.14 + i * paso + 0.03, hueco = paso - 0.07;
    let x = -W / 2 + g + 0.04;
    while (x < W / 2 - g - 0.1) {
      const tipo = r(), c = r.elige(ETIQUETAS), n = 2 + Math.floor(r() * 3);
      if (tipo < 0.55) { // latas en dos filas
        const rl = 0.048, hl = Math.min(hueco - 0.05, r.entre(0.11, 0.17));
        for (let k = 0; k < n; k++) for (let fila = 0; fila < 2; fila++) {
          const px = x + rl + k * (rl * 2 + 0.006); if (px + rl > W / 2 - g - 0.01) break;
          p.cilindro({ radio: rl, alto: hl, lados: 9, en: [px, y, D / 2 - 0.09 - fila * 0.13], color: c, funde: fila > 0 });
          if (fila === 0) p.cilindro({ radio: rl * 1.02, alto: 0.022, lados: 9, en: [px, y + hl - 0.022, D / 2 - 0.09], color: '#e9edf3', funde: true });
        }
        x += n * (rl * 2 + 0.006) + 0.03;
      } else if (tipo < 0.85) { // cajas de cereales
        const bw = r.entre(0.1, 0.15), bh = Math.min(hueco - 0.03, r.entre(0.24, 0.34)), k = 1 + Math.floor(r() * 2);
        for (let j = 0; j < k; j++) { const px = x + bw / 2 + j * (bw + 0.01); if (px + bw / 2 > W / 2 - g - 0.01) break;
          p.caja({ tam: [bw, bh, 0.08], en: [px, y, D / 2 - 0.1], color: c, funde: j > 0 });
          p.caja({ tam: [bw * 0.8, bh * 0.35, 0.005], en: [px, y + bh * 0.4, D / 2 - 0.058], color: '#fff6dc', tinta: false }); }
        x += k * (bw + 0.01) + 0.03;
      } else { // botellas
        for (let k = 0; k < 2; k++) { const px = x + 0.045 + k * 0.1; if (px + 0.045 > W / 2 - g - 0.01) break;
          const bh = Math.min(hueco - 0.03, r.entre(0.24, 0.3));
          p.cilindro({ radio: 0.042, alto: bh * 0.7, lados: 9, en: [px, y, D / 2 - 0.12], color: c });
          p.cilindro({ radio: 0.018, alto: bh * 0.3, lados: 7, en: [px, y + bh * 0.7, D / 2 - 0.12], color: c, funde: true }); }
        x += 0.24;
      }
    }
  }
  // cabecera con rótulo
  p.caja({ tam: [W + 0.06, 0.32, 0.1], en: [0, H, -0.02], color: o.rotuloColor });
  if (o.rotulo) p.cartel({ texto: o.rotulo, tam: [W * 0.8, 0.22], en: [0, H + 0.16, 0.035], fondo: o.rotuloColor, colorTexto: '#fff6dc', borde: o.rotuloColor });
  return p.fin();
});
