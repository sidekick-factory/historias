// Ayudas de dibujo a tiza para las piezas del plató «pizarra» (no registra ninguna pieza).
// Todo se pinta una sola vez al montar (texturas con clave); nada depende del tiempo.
import { texturaPropia } from '../motor/src/motor.js';

export const TIZA = {
  blanca: '#f6f9ff', amarilla: '#ffe14d', rosa: '#ff7fb0', celeste: '#6fe0ff', verde: '#9af08c', roja: '#ff5547', naranja: '#ffa940',
};
export const F = 'Nunito, sans-serif';

/** Trazo de tiza: dos pasadas con un pequeño temblor, para que no parezca vector. `pts` = [[x, y], ...] en píxeles. */
export function trazo(g, pts, color, ancho, r, { cierra = false, tiembla = 1.4 } = {}) {
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = color;
  for (let pasada = 0; pasada < 2; pasada++) {
    g.globalAlpha = pasada ? 0.55 : 0.95;
    g.lineWidth = pasada ? ancho * 0.55 : ancho;
    g.beginPath();
    pts.forEach(([x, y], i) => {
      const X = x + (r() - 0.5) * tiembla * (pasada ? 2 : 1), Y = y + (r() - 0.5) * tiembla * (pasada ? 2 : 1);
      if (i) g.lineTo(X, Y); else g.moveTo(X, Y);
    });
    if (cierra) g.closePath();
    g.stroke();
  }
  g.restore();
}

/** Rectángulo de esquinas redondas a tiza. */
export function marco(g, x, y, w, h, rad, color, ancho, r) {
  const pts = [];
  const arco = (cx, cy, a0) => { for (let i = 0; i <= 5; i++) { const a = a0 + (i / 5) * (Math.PI / 2); pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]); } };
  arco(x + w - rad, y + rad, -Math.PI / 2); arco(x + w - rad, y + h - rad, 0); arco(x + rad, y + h - rad, Math.PI / 2); arco(x + rad, y + rad, Math.PI);
  trazo(g, pts, color, ancho, r, { cierra: true });
}

/** Texto de tiza (con contorno fino del mismo color para que pese). */
export function texto(g, s, x, y, tam, color, { align = 'center', contorno = 0.06, base = 'middle' } = {}) {
  g.save();
  g.font = `900 ${tam}px ${F}`; g.textAlign = align; g.textBaseline = base;
  g.fillStyle = color; g.strokeStyle = color; g.lineJoin = 'round'; g.lineWidth = tam * contorno;
  g.strokeText(s, x, y); g.fillText(s, x, y);
  g.restore();
}

/** Flecha de tiza de (x0,y0) a (x1,y1) con un poco de curva. */
export function flecha(g, x0, y0, x1, y1, color, ancho, r, curva = 0.18) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / L) * L * curva, cy = my + (dx / L) * L * curva;
  const pts = [];
  for (let i = 0; i <= 14; i++) { const k = i / 14; pts.push([(1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * cx + k * k * x1, (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * cy + k * k * y1]); }
  trazo(g, pts, color, ancho, r);
  const a = Math.atan2(y1 - cy, x1 - cx), h = ancho * 4.2;
  trazo(g, [[x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h], [x1, y1], [x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h]], color, ancho, r);
}

/** Granulado de tiza: borra puntitos al azar de lo ya pintado. */
export function grano(g, w, h, r, n, fuerza = 0.5) {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < n; i++) {
    g.globalAlpha = r.entre(0.15, fuerza);
    g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(0.6, 2.4), r.entre(0.6, 2.0), r() * 3, 0, 7); g.fill();
  }
  g.restore();
}

/** Textura de tiza sobre fondo transparente: `pintar(g, w, h, r)` dibuja, y se le echa el grano. */
export function tizaTex(clave, [w, h], pintar, semilla = 1) {
  return texturaPropia('pz:' + clave, null, [w, h], (g, W, H, r) => {
    g.clearRect(0, 0, W, H);
    pintar(g, W, H, r);
    grano(g, W, H, r, Math.round((W * H) / 900), 0.55);
  }, semilla);
}
