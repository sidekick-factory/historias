// Papel continuo de impresora de matriz de puntos: sale por la ranura de arriba de la impresora, hace un arco, cae por el canto
// de la mesa y se amontona en zigzag en el suelo. `en` = pie de la impresora (x, 0, z); `alto` = altura del tablero de la mesa.
// Con `marca: true`, el tramo que cuelga lleva una línea marcada (resaltador y círculo rojo). `frente`: más papel en el suelo.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar, rgba } = util;

function texPapel(marca, semilla) {
  const w = marca ? 384 : 256, h = marca ? 768 : 384;
  return texturaPropia('lab_papel:' + marca + ':' + semilla, null, [w, h], (g, W, H, r) => {
    g.fillStyle = '#f7f8f1'; g.fillRect(0, 0, W, H);
    const filas = marca ? 14 : 8, fh = H / filas;
    for (let i = 0; i < filas; i++) if (i % 2 === 0) { g.fillStyle = '#c7ecc2'; g.fillRect(W * 0.1, i * fh, W * 0.8, fh); }
    // márgenes con agujeros de arrastre
    g.fillStyle = '#e4e6dc'; g.fillRect(0, 0, W * 0.1, H); g.fillRect(W * 0.9, 0, W * 0.1, H);
    g.fillStyle = '#6b7080';
    for (let y = fh / 2; y < H; y += fh) { g.beginPath(); g.arc(W * 0.05, y, W * 0.016, 0, 7); g.fill(); g.beginPath(); g.arc(W * 0.95, y, W * 0.016, 0, 7); g.fill(); }
    g.fillStyle = '#2b2f3c'; g.textBaseline = 'middle'; g.textAlign = 'left';
    for (let i = 0; i < filas; i++) {
      const y = i * fh + fh / 2;
      if (marca && i === 7) continue;
      g.font = `700 ${Math.round(fh * 0.5)}px Nunito, sans-serif`;
      const t = (r() * 99999 | 0).toString().padStart(5, '0') + '  ' + (r() * 9.99).toFixed(2) + '  ' + ['SYS', 'USR', 'LOG', 'ACC'][(r() * 4) | 0];
      g.fillText(t, W * 0.14, y);
    }
    if (marca) {
      const y = 7 * fh;
      g.fillStyle = '#ffe94d'; g.fillRect(W * 0.1, y + 2, W * 0.8, fh - 4);
      g.fillStyle = '#2b2f3c'; g.font = `900 ${Math.round(fh * 0.52)}px Nunito, sans-serif`; g.fillText('USO 0:09  PAGO 0.00', W * 0.14, y + fh / 2);
      g.strokeStyle = '#e8213a'; g.lineWidth = 7; g.beginPath(); g.ellipse(W / 2, y + fh / 2, W * 0.45, fh * 0.62, -0.03, 0, 7); g.stroke();
    }
    g.fillStyle = 'rgba(0,0,0,0.06)'; for (let y = 0; y < H; y += 12) g.fillRect(0, y, W, 1);
  }, semilla);
}

registrar('lab_papel', {
  mundo: 'actual',
  desc: 'Papel continuo de impresora de los 80 que sale de la impresora, cae por el borde de la mesa y se amontona en el suelo. `alto` = altura de la mesa; `marca` pone una línea resaltada.',
  op: { alto: 0.78, ancho: 0.3, corto: false, semilla: 1, frente: false, desvio: 0.2, marca: false },
}, (o) => {
  const p = new Pieza('lab_papel');
  const r = azar(o.semilla), A = o.alto;
  // camino en (z, y) relativo al pie de la impresora
  const pts = o.corto ? [[-0.1, A + 0.3], [0.0, A + 0.46], [0.14, A + 0.44], [0.26, A + 0.27], [0.36, A + 0.015]] : [[-0.1, A + 0.3], [0.0, A + 0.5], [0.17, A + 0.49], [0.31, A + 0.33], [0.4, A + 0.1], [0.47, A + 0.01]];
  const colgado = [[0.47, A + 0.01], [0.55, 0.02]];     // el tramo largo que cuelga
  const suelo = [[0.55, 0.02]];
  const folds = o.frente ? 6 : 3;
  let z = 0.55;
  for (let i = 0; i < folds; i++) { z += 0.13 + r() * 0.04; suelo.push([z, i % 2 ? 0.02 : 0.14 + r() * 0.05]); }
  const tex1 = texPapel(false, o.semilla), tex2 = texPapel(true, 7);
  const seg = (a, b, i, tx, x) => {
    const dz = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dz, dy), ang = Math.atan2(dz, dy) * 180 / Math.PI;
    p.plano({ tam: [o.ancho, L + 0.01], en: [x, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2], gira: [ang, 0, (r() - 0.5) * 6], textura: tx, dobleCara: true, funde: i > 0 });
  };
  let i = 0;
  for (let k = 1; k < pts.length; k++) seg(pts[k - 1], pts[k], i++, tex1, 0);
  // tramo que cuelga: una sola hoja larga (con la línea marcada si `marca`)
  const a = colgado[0], b = colgado[1];
  if (!o.corto) { const dz = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dz, dy), ang = Math.atan2(dz, dy) * 180 / Math.PI;
    p.plano({ tam: [o.ancho, L], en: [0, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2], gira: [ang, 0, 0], textura: o.marca ? tex2 : tex1, dobleCara: true, funde: true }); }
  if (!o.corto) for (let k = 1; k < suelo.length; k++) seg(suelo[k - 1], suelo[k], i++, tex1, Math.sin(k * 1.9 + o.semilla) * o.desvio * 0.25);
  return p.fin();
});
