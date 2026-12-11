// Casa de vecindad berlinesa de 1906 (Mietskaserne): fachada de enlucido o ladrillo con ventanas altas, cornisa,
// tejado abuhardillado con chimeneas y buhardillas, balcones de hierro y, abajo, una tienda con toldo o un portal.
// La fachada queda en z = 0 y el edificio crece hacia -Z; centrado en x.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

function texVano({ color, trim, vano, piso, ladrillo, semilla }) {
  const clave = 'calle_vano:' + JSON.stringify({ color, trim, vano, piso, ladrillo, semilla });
  return texturaPropia(clave, [vano, piso], [256, Math.round((256 * piso) / vano)], (g, w, h, r) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    if (ladrillo) {
      const fil = Math.round(h / 8);
      for (let i = 0; i < fil; i++) {
        g.fillStyle = tono(color, 0.9 + 0.2 * r()); g.fillRect(0, i * 8, w, 7);
        for (let x = (i % 2) * 12; x < w; x += 24) { g.fillStyle = tono(color, 0.75); g.fillRect(x, i * 8, 1.5, 7); }
        g.fillStyle = '#d8c9a8'; g.fillRect(0, i * 8 + 7, w, 1);
      }
    } else {
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,245,220' : '60,40,30'},0.045)`; g.fillRect(r() * w, r() * h, 6 + r() * 26, 3 + r() * 14); }
    }
    // franja de forjado
    g.fillStyle = tono(color, 0.86); g.fillRect(0, h - 9, w, 9);
    g.fillStyle = tono(color, 1.12); g.fillRect(0, h - 11, w, 2);
    // ventana alta con recerco
    const ww = w * 0.46, hh = h * 0.6, x = (w - ww) / 2, y = h * 0.16;
    g.fillStyle = 'rgba(40,20,20,0.28)'; g.fillRect(x - 6, y - 4, ww + 16, hh + 16);               // sombra
    g.fillStyle = trim; g.fillRect(x - 10, y - 10, ww + 20, hh + 20);                               // recerco
    g.fillStyle = tono(trim, 0.82); g.fillRect(x - 10, y + hh + 6, ww + 20, 4);
    g.fillStyle = trim; g.fillRect(x - 16, y - 22, ww + 32, 12);                                    // dintel
    g.fillStyle = tono(trim, 0.8); g.fillRect(x - 16, y - 12, ww + 32, 2);
    g.fillStyle = tono(trim, 1.05); g.beginPath(); g.moveTo(x - 10, y - 22); g.lineTo(x + ww / 2, y - 38); g.lineTo(x + ww + 10, y - 22); g.fill();   // frontoncillo
    const gr = g.createLinearGradient(x, y, x + ww, y + hh); gr.addColorStop(0, '#5a7aa8'); gr.addColorStop(1, '#27395e');
    g.fillStyle = gr; g.fillRect(x, y, ww, hh);                                                       // cristal
    g.fillStyle = 'rgba(255,230,180,0.30)'; g.beginPath(); g.moveTo(x, y + hh * 0.6); g.lineTo(x + ww * 0.55, y); g.lineTo(x + ww * 0.8, y); g.lineTo(x, y + hh * 0.9); g.fill();
    if (r() < 0.7) {                                                                                  // cortinas recogidas
      const cort = ['#f4ead0', '#efc3b8', '#f1e0a0'][Math.floor(r() * 3)];
      g.fillStyle = cort;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + ww * 0.36, y); g.quadraticCurveTo(x + ww * 0.1, y + hh * 0.3, x + ww * 0.06, y + hh * 0.75); g.lineTo(x, y + hh * 0.78); g.fill();
      g.beginPath(); g.moveTo(x + ww, y); g.lineTo(x + ww * 0.64, y); g.quadraticCurveTo(x + ww * 0.9, y + hh * 0.3, x + ww * 0.94, y + hh * 0.75); g.lineTo(x + ww, y + hh * 0.78); g.fill();
    }
    g.fillStyle = trim;                                                                               // bastidores
    g.fillRect(x + ww / 2 - 3, y, 6, hh); g.fillRect(x, y + hh * 0.3, ww, 5); g.fillRect(x, y + hh * 0.62, ww, 4);
    // macetero con geranios
    if (r() < 0.75) {
      g.fillStyle = '#6b3a24'; g.fillRect(x - 6, y + hh + 10, ww + 12, 14);
      for (let i = 0; i < 9; i++) { g.fillStyle = r() < 0.5 ? '#d8283a' : '#2f9a3a'; g.beginPath(); g.arc(x + (i + 0.5) * ((ww + 12) / 9) - 6, y + hh + 6 + r() * 4, 7 + r() * 3, 0, 7); g.fill(); }
    }
  }, semilla);
}

function texToldo(c1, c2) {
  return texturaPropia('calle_toldo:' + c1 + c2, null, [256, 64], (g, w, h) => {
    const n = 8;
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect((i * w) / n, 0, w / n + 1, h); }
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, h * 0.7, w, h * 0.3);
  });
}

registrar('calle_vecindad', {
  mundo: 'comun',
  desc: 'Casa de vecindad berlinesa de 1906: 4-5 pisos de ventanas altas, cornisa, mansarda con chimeneas, balcones y tienda con toldo abajo. Fachada en z = 0, crece hacia -Z. `tienda` pone rótulo y escaparate; `portal` un portón de piedra.',
  op: { ancho: 7.5, fondo: 7, pisos: 4, color: '#e8b04a', trim: '#f6ecd2', tejado: '#8a3b2c', toldo: '#c0392b', toldo2: '#f6eedb', texto: 'BROT', escaparate: '#e8a85c', ladrillo: false, portal: false, balcones: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_vecindad', { tinta: 'edificio' });
  const A = o.ancho, F = o.fondo, PB = 3.4, PH = 3.0;
  const n = Math.max(2, Math.round(A / 2.5)), vano = A / n;
  const H = PB + o.pisos * PH;
  const sem = o.semilla;
  // cuerpo
  p.caja({ tam: [A, PB, F], en: [0, 0, -F / 2], color: tono(o.color, 0.8) });
  p.caja({ tam: [A, o.pisos * PH, F], en: [0, PB, -F / 2], textura: texVano({ color: o.color, trim: o.trim, vano, piso: PH, ladrillo: o.ladrillo, semilla: sem }) });
  p.caja({ tam: [A + 0.12, 0.22, F + 0.12], en: [0, PB - 0.11, -F / 2], color: tono(o.trim, 0.95) });                  // imposta
  p.caja({ tam: [A + 0.5, 0.45, F + 0.5], en: [0, H - 0.1, -F / 2], color: tono(o.trim, 1.0) });                         // cornisa
  p.caja({ tam: [A + 0.3, 0.16, F + 0.3], en: [0, H - 0.3, -F / 2], color: tono(o.trim, 0.8) });
  // mansarda
  const Fp = F / 2 + 0.5;
  const tej = tex.tejas({ color: o.tejado });
  p.extrusion({ forma: [[-Fp, 0], [Fp, 0], [Fp * 0.86, 1.5], [Fp * 0.5, 2.5], [-Fp * 0.5, 2.5], [-Fp * 0.86, 1.5]], fondo: A + 0.5, gira: [0, 90, 0], en: [0, H + 0.35, -F / 2], textura: tej, color: o.tejado });
  // buhardillas
  const nb = Math.max(1, Math.round(A / 3.4));
  for (let i = 0; i < nb; i++) {
    const x = -A / 2 + ((i + 0.5) * A) / nb;
    p.caja({ tam: [0.95, 1.05, 0.6], en: [x, H + 0.5, -0.05], color: o.trim });
    p.caja({ tam: [0.6, 0.65, 0.04], en: [x, H + 0.68, 0.26], color: '#23304a' });
    p.tejado({ tam: [1.15, 0.5, 0.8], en: [x, H + 1.55, -0.05], gira: [0, 90, 0], color: tono(o.tejado, 0.9) });
  }
  // chimeneas de ladrillo
  for (const [fx, fz] of [[-0.3, -0.62], [0.28, -0.4]]) {
    p.caja({ tam: [0.7, 1.9, 0.7], en: [A * fx, H + 2.2, -F * 0.5 + F * fz * 0.3], color: '#a8452c' });
    p.caja({ tam: [0.88, 0.16, 0.88], en: [A * fx, H + 4.05, -F * 0.5 + F * fz * 0.3], color: '#6a6a74' });
  }
  // balcones de hierro en el segundo piso
  if (o.balcones) {
    const bw = vano * 0.72, y0 = PB + PH + 0.28;
    const cuales = n >= 4 ? [1, n - 2] : [Math.floor(n / 2)];
    for (const k of cuales) {
      const x = -A / 2 + (k + 0.5) * vano;
      p.caja({ tam: [bw, 0.1, 0.55], en: [x, y0, 0.27], color: '#2d2f3a' });
      p.caja({ tam: [bw, 0.05, 0.05], en: [x, y0 + 0.95, 0.52], color: '#2d2f3a', tinta: false });
      for (let j = 0; j <= 7; j++) p.caja({ tam: [0.025, 0.85, 0.025], en: [x - bw / 2 + 0.04 + (j * (bw - 0.08)) / 7, y0 + 0.1, 0.52], color: '#2d2f3a', tinta: false });
      p.caja({ tam: [0.05, 0.95, 0.5], en: [x - bw / 2, y0 + 0.05, 0.27], color: '#2d2f3a', tinta: false });
      p.caja({ tam: [0.05, 0.95, 0.5], en: [x + bw / 2, y0 + 0.05, 0.27], color: '#2d2f3a', tinta: false });
    }
  }
  // planta baja
  const zf = 0.02;
  if (o.portal) {
    // portal de piedra con puerta de madera a un lado y escaparate pequeño
    const px = -A / 2 + vano * 0.9;
    p.caja({ tam: [1.9, 3.05, 0.2], en: [px, 0, zf + 0.04], color: '#d9cdb4' });
    p.caja({ tam: [1.25, 2.5, 0.12], en: [px, 0, zf + 0.16], color: '#5a3520' });
    p.caja({ tam: [0.05, 2.5, 0.05], en: [px, 0, zf + 0.23], color: '#2a1a12', funde: true });
    p.caja({ tam: [0.1, 0.1, 0.06], en: [px + 0.2, 1.1, zf + 0.25], color: '#e0b53a', tinta: false });
    p.caja({ tam: [1.9, 0.14, 0.7], en: [px, 0, 0.35], color: '#b8aea0' });
  }
  if (o.texto) {
    const x0 = o.portal ? 1.0 : 0, aw = A - (o.portal ? 2.0 : 0.8), cx = x0 * 0.5;
    // rótulo
    p.cartel({ tam: [Math.min(aw * 0.8, 4.2), 0.55], en: [cx, 3.12, zf + 0.03], texto: o.texto, fondo: tono(o.toldo, 0.55), colorTexto: '#ffe9a8', borde: '#2a1a14' });
    // escaparate
    const ew = aw * 0.74;
    p.caja({ tam: [ew + 0.2, 2.15, 0.1], en: [cx, 0.25, zf + 0.02], color: tono(o.trim, 0.75) });
    p.caja({ tam: [ew, 1.95, 0.06], en: [cx, 0.35, zf + 0.09], color: '#a8683a' });
    for (let i = 0; i < 7; i++) {
      const gx = cx - ew / 2 + 0.3 + (i * (ew - 0.6)) / 6, alto = 0.22 + 0.2 * ((i * 7 + sem) % 4) / 3;
      p.caja({ tam: [0.28, alto, 0.22], en: [gx, 0.95 + (i % 2) * 0.55, zf + 0.22], color: ['#e8a85c', '#d9553a', '#f2d37a', '#9a6a3a'][(i + sem) % 4], tinta: false });
    }
    p.caja({ tam: [ew, 0.05, 0.3], en: [cx, 0.95, zf + 0.22], color: '#7a5a3a', tinta: false });
    p.caja({ tam: [ew, 0.05, 0.3], en: [cx, 1.5, zf + 0.22], color: '#7a5a3a', tinta: false });
    // toldo rayado
    const tl = texToldo(o.toldo, o.toldo2), tw = ew + 0.5;
    p.plano({ tam: [tw, 1.2], en: [cx, 2.43, zf + 0.44], gira: [-45, 0, 0], textura: tl, dobleCara: true, sombra: false });
    p.caja({ tam: [tw, 0.22, 0.05], en: [cx, 1.8, zf + 0.88], textura: tl, tinta: false });
  }
  return p.fin();
});
