// Franja de arena clara pegada al agua: un prisma de sección trapezoidal (cima a y = 0,02, las orillas bajan al mar).
// `largo` hacia −Z desde `en` (el principio) y `ancho` en X; orilla de arena mojada y una línea de espuma a cada lado.
// Arena con ondulaciones, granos, conchas y huellas. El mar (kit `mar`) debe ir con su superficie a y ≈ −0,09.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

export const arenaTex = () => texturaPropia('hoy-arena-t', 12, 1024, (g, w, h, r) => {
  g.fillStyle = '#fbe6ae'; g.fillRect(0, 0, w, h);
  // manchas anchas más doradas y más rosadas
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = r() * h, rad = r.entre(90, 240);
    for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      gr.addColorStop(0, r() < 0.5 ? 'rgba(255,184,80,0.30)' : 'rgba(238,140,130,0.20)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  // ondulaciones de viento: una cresta clara y una sombra anaranjada al lado
  for (let i = 0; i < 26; i++) {
    const x = r() * w, y = r() * h, L = r.entre(220, 520), a = r.entre(10, 30);
    for (const dx of [0, -w, w]) {
      g.lineCap = 'round';
      g.strokeStyle = 'rgba(226,150,80,0.30)'; g.lineWidth = r.entre(5, 10);
      g.beginPath(); g.moveTo(x + dx, y); g.bezierCurveTo(x + dx + L * 0.3, y - a, x + dx + L * 0.7, y + a, x + dx + L, y); g.stroke();
      g.strokeStyle = 'rgba(255,250,222,0.7)'; g.lineWidth = r.entre(3, 5);
      g.beginPath(); g.moveTo(x + dx, y - 8); g.bezierCurveTo(x + dx + L * 0.3, y - a - 8, x + dx + L * 0.7, y + a - 8, x + dx + L, y - 8); g.stroke();
    }
  }
  // huellas (pares de óvalos) en una hilera, y conchas
  for (let k = 0; k < 7; k++) {
    const x = 120 + k * 120 + r.entre(-8, 8), y = 700 - k * 34 + (k % 2 ? 20 : -20);
    g.fillStyle = 'rgba(170,100,50,0.5)';
    g.beginPath(); g.ellipse(x, y, 17, 32, 0.1, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,240,200,0.5)';
    g.beginPath(); g.ellipse(x - 4, y - 5, 12, 25, 0.1, 0, 7); g.fill();
  }
  for (let i = 0; i < 16; i++) { g.fillStyle = r() < 0.5 ? '#fff4e0' : '#e9a98a'; g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(4, 8), r.entre(3, 5), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.6 ? 'rgba(255,255,235,0.8)' : 'rgba(190,120,60,0.5)'; const s = r.entre(1.5, 3); g.fillRect(r() * w, r() * h, s, s); }
}, 5);

const espumaTex = () => texturaPropia('hoy-espuma-t', 4, 512, (g, w, h, r) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const x = r() * w, y = r() * h, rr = r.entre(14, 40);
    for (const dy of [0, -h, h]) { g.fillStyle = 'rgba(255,255,255,0.95)'; g.beginPath(); g.ellipse(x, y + dy, rr * 1.5, rr * 0.8, 0, 0, 7); g.fill(); }
  }
}, 2);

registrar('hoy_arena', {
  mundo: 'naturaleza',
  desc: 'Franja de arena clara de `largo` m hacia −Z (desde `en`) y `ancho` m de cima, con orillas que bajan al mar y espuma. Cima en y=0,02.',
  op: { largo: 54, ancho: 24, talud: 3.2, espuma: true, color: '#ffffff' },
}, (o) => {
  const p = new Pieza('hoy_arena', { tinta: 'suelo' });
  const A = o.ancho, L = o.largo, T = o.talud, t = arenaTex();
  p.extrusion({ forma: [[-A / 2 - T, -0.4], [A / 2 + T, -0.4], [A / 2, 0.02], [-A / 2, 0.02]], fondo: L, en: [0, 0, -L / 2], textura: t, tinte: o.color });
  // arena mojada: banda más oscura y rojiza cerca del agua
  for (const s of [-1, 1]) {
    p.plano({ suelo: true, tam: [1.7, L], en: [s * (A / 2 - 0.35), 0.035, -L / 2], color: '#d7a45e', tinta: false, sombra: false });
    if (o.espuma) p.plano({ suelo: true, tam: [1.1, L], en: [s * (A / 2 + T * 0.34), -0.07, -L / 2], textura: espumaTex(), alfa: 0.5, tinta: false, sombra: false });
  }
  return p.fin();
});
