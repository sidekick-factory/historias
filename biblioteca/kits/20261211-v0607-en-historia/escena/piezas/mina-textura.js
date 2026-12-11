// Textura de roca de sal estratificada: bandas onduladas rosa, ocre, naranja y blanquecinas, con grietas y cristalitos.
import { texturaPropia, util } from '../motor/src/motor.js';

export function texSal({ metros = 4, semilla = 1, oscuro = 1 } = {}) {
  return texturaPropia('mina_sal:' + metros + ':' + semilla + ':' + oscuro, metros, 512, (g, w, h, r) => {
    const k = (c) => { const n = parseInt(c.slice(1), 16); const f = (v) => Math.max(0, Math.min(255, Math.round(v * oscuro))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
    const bandas = ['#e0775a', '#e99a70', '#cf5f4a', '#eeaa88', '#c0503f', '#e88a5a', '#b84a42', '#e9a58c'];
    g.fillStyle = k('#e58a6a'); g.fillRect(0, 0, w, h);
    let y = -14, i = 0;
    while (y < h + 20) {
      const alto = r.entre(24, 70) + 24, col = bandas[(i++ + Math.floor(r() * 3)) % bandas.length];
      g.fillStyle = k(col); g.beginPath(); g.moveTo(0, y);
      const fase = r() * 6, amp = r.entre(3, 12);
      for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 70 + fase) * amp);
      for (let x = w; x >= 0; x -= 16) g.lineTo(x, y + alto + Math.sin(x / 70 + fase + 0.4) * amp);
      g.fill(); y += alto - 20;
    }
    for (let n = 0; n < 40; n++) {
      const x = r() * w, yy = r() * h, s = r.entre(8, 30);
      g.fillStyle = r() < 0.5 ? 'rgba(255,225,205,0.16)' : 'rgba(80,25,35,0.2)';
      g.beginPath(); for (let a = 0; a < 5; a++) g.lineTo(x + Math.cos(a * 1.26 + n) * s, yy + Math.sin(a * 1.26 + n) * s * 0.7); g.fill();
    }
    g.strokeStyle = 'rgba(70,20,30,0.45)'; g.lineWidth = 2;
    for (let n = 0; n < 9; n++) { let x = r() * w, yy = r() * h; g.beginPath(); g.moveTo(x, yy); for (let q = 0; q < 5; q++) { x += r.entre(-30, 30); yy += r.entre(8, 40); g.lineTo(x, yy); } g.stroke(); }
  });
}
