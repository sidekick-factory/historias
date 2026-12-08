// Orilla del plató `caribe`: arena (extrusión con la ensenada del embarcadero), franja de arena mojada y espuma.
// La arena está en y = 0 y el mar en y ≈ -0.17; la orilla es z = zOrilla(x) (arena hacia +Z).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** z de la orilla en x: -3,6 de media y una ensenada (z = 0,75) entre x = -1 y 8,4 donde atraca el barco. */
export function zOrilla(x) {
  const base = -3.6 + 0.7 * Math.sin(x * 0.28 + 1) + 0.35 * Math.sin(x * 0.71);
  const k = suave(-3.4, -1.0, x) * (1 - suave(8.4, 11.2, x));
  return base * (1 - k) + 0.75 * k;
}

const texArena = (color) => texturaPropia('caribe-arena-' + color, 4, 512, (g, w, h, r) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  const claros = ['#fff0bd', '#ffe7a0', '#f3cf80', '#e9c070'];
  for (let i = 0; i < 2600; i++) { g.fillStyle = claros[i % 4]; g.globalAlpha = 0.5; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
  g.globalAlpha = 0.18; g.strokeStyle = '#d9a84f'; g.lineWidth = 3;      // rizos de arena
  for (let i = 0; i < 9; i++) { g.beginPath(); const y = (i + 0.5) * h / 9; g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 5); g.stroke(); }
  g.globalAlpha = 1;
});

registrar('caribe_playa', { mundo: 'comun', desc: 'Playa del Caribe: arena con orilla ondulada y ensenada para un embarcadero, arena mojada y espuma. Ver zOrilla(x).', op: { color: '#f6dc98', x0: -70, x1: 70, fondo: 46 } }, (o) => {
  const p = new Pieza('caribe_playa', { tinta: 'suelo' });
  const xs = []; for (let x = o.x0; x <= o.x1 + 0.01; x += 0.5) xs.push(x);
  // arena: en la forma, y = -z
  const forma = [[o.x0, -o.fondo], [o.x1, -o.fondo], ...xs.slice().reverse().map((x) => [x, -zOrilla(x)])];
  p.extrusion({ forma, fondo: 0.3, en: [0, -0.15, 0], gira: [-90, 0, 0], textura: texArena(o.color), sombra: false, tinta: false });
  // arena mojada (más oscura y rojiza) pegada a la orilla
  const mojada = [...xs.map((x) => [x, -(zOrilla(x) + 0.95 + 0.25 * Math.sin(x * 0.9))]), ...xs.slice().reverse().map((x) => [x, -(zOrilla(x) - 0.05)])];
  p.extrusion({ forma: mojada, fondo: 0.02, en: [0, 0.0, 0], gira: [-90, 0, 0], color: '#d8a65e', sombra: false, tinta: false });
  // espuma: dos cintas blancas en el agua
  for (const [d, a, c] of [[0.1, 0.38, '#ffffff'], [0.75, 0.2, '#e8fffb']]) {
    const f = [...xs.map((x) => [x, -(zOrilla(x) - d + 0.05 * Math.sin(x * 1.3))]), ...xs.slice().reverse().map((x) => [x, -(zOrilla(x) - d - a - 0.12 * (1 + Math.sin(x * 1.7 + d * 5)) / 2)])];
    p.extrusion({ forma: f, fondo: 0.02, en: [0, -0.09, 0], gira: [-90, 0, 0], color: c, sombra: false, tinta: false });
  }
  return p.fin();
});
