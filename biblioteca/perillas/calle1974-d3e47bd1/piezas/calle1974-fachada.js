import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono, azar } = util;

// Fachada de ladrillo de una calle de Nueva York (1974): bajo comercial con toldo y rótulo, pisos con ventanas pintadas
// (la textura abarca todo el ancho: cada ventana lleva su cortina), cornisa y, si se pide, escalera de incendios.
registrar('calle1974_fachada', {
  mundo: 'actual',
  desc: 'Fachada de ladrillo neoyorquina: tienda abajo con toldo y rótulo, pisos con ventanas, cornisa y escalera de incendios opcional (mira a +Z, la cara buena en z = fondo/2).',
  op: { ancho: 8, fondo: 7, pisos: 5, piso: 3.1, bajo: 3.8, color: '#a8503a', trim: '#efe6d2', toldo: '#2a8f6f', toldo2: '#f6f3ea', rotulo: 'TIENDA', colorRotulo: '#fff6dc', fondoRotulo: '#2f3a5a', escape: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle1974_fachada', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, hb = o.bajo, hp = o.pisos * o.piso, H = hb + hp;
  const n = Math.max(2, Math.round(W / 2.5));
  const pxm = 128, tw = Math.round(W * pxm), th = Math.round(o.piso * 2 * pxm);
  const t = texturaPropia('c74fach:' + JSON.stringify([W, o.piso, o.color, o.trim, o.semilla, n]), [W, o.piso * 2], [tw, th], (g, w, h, r) => {
    g.fillStyle = o.color; g.fillRect(0, 0, w, h);
    const bh = 0.075 * pxm, bw = 0.23 * pxm;
    for (let j = 0; j * bh < h; j++) {
      const off = (j % 2) * bw / 2;
      for (let i = -1; i * bw < w; i++) {
        const k = r();
        if (k < 0.16) { g.fillStyle = 'rgba(0,0,0,0.10)'; g.fillRect(i * bw + off, j * bh, bw, bh); }
        else if (k > 0.9) { g.fillStyle = 'rgba(255,230,200,0.10)'; g.fillRect(i * bw + off, j * bh, bw, bh); }
      }
    }
    g.strokeStyle = 'rgba(60,28,24,0.38)'; g.lineWidth = 1.4;
    g.beginPath();
    for (let j = 0; j * bh < h; j++) { g.moveTo(0, j * bh); g.lineTo(w, j * bh); const off = (j % 2) * bw / 2; for (let i = -1; i * bw < w; i++) { g.moveTo(i * bw + off, j * bh); g.lineTo(i * bw + off, (j + 1) * bh); } }
    g.stroke();
    const pp = o.piso * pxm, vano = w / n;
    const cort = ['#e8d9a8', '#c94f5a', '#f2f2ea', '#4a7fb8', '#e0a23a', '#3f4254'];
    for (let f = 0; f < 2; f++) for (let k = 0; k < n; k++) {
      const cx = (k + 0.5) * vano, ww = 0.98 * pxm, wh = 1.7 * pxm, x0 = cx - ww / 2, y0 = f * pp + 0.5 * pxm;
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x0 - 0.1 * pxm + 3, y0 - 0.14 * pxm + 3, ww + 0.2 * pxm, wh + 0.14 * pxm);
      g.fillStyle = o.trim; g.fillRect(x0 - 0.16 * pxm, y0 - 0.16 * pxm, ww + 0.32 * pxm, 0.13 * pxm);
      g.fillRect(x0 - 0.07 * pxm, y0 - 0.04 * pxm, ww + 0.14 * pxm, wh + 0.08 * pxm);
      const gr = g.createLinearGradient(x0, y0, x0 + ww, y0 + wh); gr.addColorStop(0, '#a9d6f2'); gr.addColorStop(0.5, '#5f9bcb'); gr.addColorStop(1, '#3f6ea0');
      g.fillStyle = gr; g.fillRect(x0, y0, ww, wh);
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(x0 + ww * 0.1, y0 + wh); g.lineTo(x0 + ww * 0.45, y0); g.lineTo(x0 + ww * 0.65, y0); g.lineTo(x0 + ww * 0.3, y0 + wh); g.fill();
      const c = r();
      if (c < 0.4) { g.fillStyle = cort[Math.floor(r() * cort.length)]; g.fillRect(x0, y0, ww * (0.35 + r() * 0.2), wh * (0.55 + r() * 0.4)); if (r() < 0.5) g.fillRect(x0 + ww * 0.6, y0, ww * 0.4, wh * 0.4); }
      else if (c < 0.6) { g.fillStyle = 'rgba(245,240,225,0.9)'; g.fillRect(x0, y0, ww, wh * (0.3 + r() * 0.25)); }
      g.fillStyle = o.trim; g.fillRect(x0 + ww / 2 - 0.025 * pxm, y0, 0.05 * pxm, wh); g.fillRect(x0, y0 + wh * 0.45, ww, 0.05 * pxm);
      g.fillStyle = o.trim; g.fillRect(x0 - 0.15 * pxm, y0 + wh + 0.04 * pxm, ww + 0.3 * pxm, 0.1 * pxm);
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x0 - 0.15 * pxm, y0 + wh + 0.14 * pxm, ww + 0.3 * pxm, 0.05 * pxm);
    }
  }, o.semilla);

  // cuerpo: bajo oscuro + pisos de ladrillo con ventanas
  p.caja({ tam: [W, hb, D], color: tono(o.color, 0.7) });
  p.caja({ tam: [W, hp, D], en: [0, hb, 0], textura: t });
  // cornisa y antepecho
  p.caja({ tam: [W + 0.5, 0.18, D + 0.5], en: [0, hb - 0.1, 0], color: o.trim });
  p.caja({ tam: [W + 0.5, 0.45, D + 0.5], en: [0, H - 0.1, 0], color: o.trim });
  p.caja({ tam: [W, 0.55, D], en: [0, H + 0.35, 0], color: tono(o.color, 0.9) });
  // pilastras del bajo y escaparate
  const z = D / 2;
  for (const s of [-1, 1]) p.caja({ tam: [0.45, hb - 0.4, 0.14], en: [s * (W / 2 - 0.22), 0, z + 0.04], color: o.trim });
  const gw = W - 1.5;
  p.caja({ tam: [gw, 0.7, 0.16], en: [0, 0, z + 0.05], color: tono(o.trim, 0.8) });
  p.caja({ tam: [gw, 2.1, 0.08], en: [0, 0.7, z + 0.04], color: '#4a8fc0' });
  const mon = Math.max(2, Math.round(gw / 2.2));
  for (let k = 1; k < mon; k++) p.caja({ tam: [0.08, 2.1, 0.12], en: [-gw / 2 + k * gw / mon, 0.7, z + 0.08], color: '#3a3d4a', funde: true });
  // escaparate con mercancía de colores
  const r = azar(o.semilla + 7);
  for (let k = 0; k < mon * 2; k++) p.caja({ tam: [0.35 + r() * 0.25, 0.25 + r() * 0.5, 0.2], en: [-gw / 2 + 0.4 + k * (gw - 0.8) / (mon * 2 - 1), 0.78, z + 0.14], color: ['#e23b3b', '#f6c32c', '#3d7fd9', '#4faa3c', '#ffffff', '#b06cff'][k % 6] });
  const cart = [['OFERTA', '#e23b3b'], ['ABIERTO', '#1f7a4a'], ['2 x 1', '#f2c230'], ['NUEVO', '#7b3fa0'], ['HOY', '#e07a1f']];
  for (let k = 0; k < Math.min(3, mon); k++) { const [tx, fc] = cart[(k + o.semilla) % cart.length]; p.cartel({ tam: [0.9, 0.5], texto: tx, fondo: fc, colorTexto: fc === '#f2c230' ? '#2a1a2e' : '#ffffff', en: [-gw / 2 + (k + 0.5) * gw / Math.min(3, mon), 2.2, z + 0.1] }); }
  // puerta
  p.caja({ tam: [1.1, 2.3, 0.1], en: [gw / 2 - 1.0, 0, z + 0.12], color: '#2c2e3a' });
  p.caja({ tam: [0.85, 1.7, 0.06], en: [gw / 2 - 1.0, 0.45, z + 0.18], color: '#a9dcff', funde: false });
  // toldo de rayas
  const nt = Math.max(6, Math.round(W / 0.5));
  for (let k = 0; k < nt; k++) p.caja({ tam: [W / nt, 0.07, 1.3], en: [-W / 2 + (k + 0.5) * W / nt, 3.05 + 0.0, z + 0.62], gira: [-14, 0, 0], color: k % 2 ? o.toldo2 : o.toldo, funde: k > 0, centro: true });
  p.caja({ tam: [W, 0.28, 0.05], en: [0, 2.75, z + 1.2], color: o.toldo, funde: false });
  // rótulo sobre el toldo
  p.cartel({ tam: [Math.min(W - 1.6, 4.2), 0.55], texto: o.rotulo, fondo: o.fondoRotulo, colorTexto: o.colorRotulo, en: [0, hb - 0.45, z + 0.13] });
  // escalera de incendios
  if (o.escape) {
    const ex = W * 0.18, ew = 2.3;
    for (let f = 1; f < o.pisos; f++) {
      const y = hb + f * o.piso - 0.9;
      p.caja({ tam: [ew, 0.06, 0.95], en: [ex, y, z + 0.5], color: '#2b2d38' });
      p.caja({ tam: [ew, 0.05, 0.05], en: [ex, y + 0.95, z + 0.97], color: '#2b2d38', funde: true });
      for (const s of [-1, 0, 1]) p.caja({ tam: [0.05, 0.95, 0.05], en: [ex + s * ew / 2, y, z + 0.97], color: '#2b2d38', funde: true });
      p.caja({ tam: [0.05, 0.95, 0.9], en: [ex - ew / 2, y, z + 0.5], color: '#2b2d38', funde: true });
      if (f > 1) p.caja({ tam: [0.5, 0.05, 3.5], en: [ex - 0.55, y - o.piso * 0.5 + 0.2, z + 0.55], gira: [-61, 0, 0], color: '#2b2d38', centro: true, funde: true });
    }
  }
  return p.fin();
});
