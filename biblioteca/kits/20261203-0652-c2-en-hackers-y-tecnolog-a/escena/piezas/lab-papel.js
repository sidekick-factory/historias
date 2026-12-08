// Papel continuo (verde-blanco, con perforaciones y filas de cifras) que sale por detrás de una impresora, pasa por encima y
// cae en cascada hasta el suelo, donde se amontona. `en` = suelo, a la altura del frente de la impresora (el hueco de salida
// queda 0,12 m detrás) · `alto` = altura del tablero · `semilla` cambia el pliegue.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

const hoja = (par) => texturaPropia('lab_hoja_' + par, null, [128, 256], (g, w, h, r) => {
  g.fillStyle = '#fffdf0'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 64) { g.fillStyle = par ? '#9ee6a8' : '#c2f0c4'; g.fillRect(0, y + 32, w, 32); }
  g.fillStyle = '#7fa68a';
  for (let y = 8; y < h; y += 16) { g.beginPath(); g.arc(7, y, 3, 0, 7); g.arc(w - 7, y, 3, 0, 7); g.fill(); }
  g.fillStyle = '#c9c9bd'; g.fillRect(17, 0, 1, h); g.fillRect(w - 18, 0, 1, h);
  g.fillStyle = '#1d1d33'; g.font = 'bold 13px monospace'; g.textBaseline = 'middle';
  for (let y = 12; y < h; y += 16) { let s = ''; for (let i = 0; i < 8; i++) s += (r() < 0.2 ? ' ' : '') + Math.floor(r() * 9999); g.fillText(s.slice(0, 11), 24, y); }
}, 3);

registrar('lab_papel', { mundo: 'actual', desc: 'Papel continuo de impresora matricial: cae en cascada hasta el suelo por delante de la mesa (por el hueco entre impresoras) o por detrás.', op: { alto: 0.78, semilla: 1, ancho: 0.17, frente: true, desvio: 0.31 } }, (o) => {
  const p = new Pieza('lab_papel'), r = azar(o.semilla), H = o.alto, d = o.desvio;
  // puntos [x, z, y] (z hacia la cámara): sale por detrás de la impresora, sube y cae
  const ruta = o.frente
    ? [[0.09, -0.12, H + 0.37], [0.14, 0.0, H + 0.62], [d * 0.9, 0.22, H + 0.64], [d, 0.4, H + 0.5], [d, 0.53, H + 0.2], [d, 0.6, H - 0.15], [d, 0.66, 0.45], [d, 0.68, 0.04]]
    : [[0.09, -0.12, H + 0.37], [0.1, -0.2, H + 0.66], [0.08, -0.36, H + 0.55], [0.06, -0.5, H + 0.2], [0.06, -0.55, H - 0.15], [0.06, -0.58, 0.45], [0.06, -0.6, 0.04]];
  let k = 0;
  for (let i = 1; i < ruta.length; i++) {
    const [x0, z0, y0] = ruta[i - 1], [x1, z1, y1] = ruta[i];
    const dx = x1 - x0, dz = z1 - z0, dy = y1 - y0, L = Math.hypot(dx, dz, dy), n = Math.max(1, Math.round(L / 0.2));
    const rz = (Math.asin(-dx / L) * 180) / Math.PI, fi = (Math.atan2(dz, dy) * 180) / Math.PI;
    for (let j = 0; j < n; j++, k++) {
      const m = (j + 0.5) / n, sg = k % 2 ? 1 : -1;
      p.plano({ tam: [o.ancho, L / n + 0.02], en: [x0 + dx * m + sg * 0.004, y0 + dy * m, z0 + dz * m + sg * 0.012], gira: [fi + sg * 4, 0, rz + sg * 2.5], textura: hoja(k % 2), dobleCara: true, funde: k > 0 });
    }
  }
  const [xf, zf] = ruta[ruta.length - 1].slice(0, 2), pila = 5 + Math.floor(r() * 3);
  for (let i = 0; i < pila; i++) p.plano({ tam: [o.ancho, 0.26], suelo: true, en: [xf + (r() - 0.5) * 0.05, 0.012 + i * 0.012, zf + (o.frente ? 0.12 : -0.12) + (r() - 0.5) * 0.1 + (o.frente ? i * 0.03 : -i * 0.03)], gira: [0, (r() - 0.5) * 30, 0], textura: hoja(i % 2), dobleCara: true, funde: true });
  return p.fin();
});
