// Tablón de corcho de investigador: fotos, fichas, un «WANTED» y el hilo rojo que las une.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

const texCorcho = (semilla) => texturaPropia('fbi_corcho:' + semilla, null, [640, 420], (g, w, h, r) => {
  g.fillStyle = '#c48a52'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(120,70,30,0.35)' : 'rgba(240,200,150,0.3)'; g.fillRect(r() * w, r() * h, 3, 3); }
  const notas = [
    [40, 40, 120, 150, '#f6f3ea', 'foto'], [200, 30, 110, 90, '#fff3a0', 'nota'], [350, 50, 140, 170, '#f6f3ea', 'wanted'],
    [520, 40, 90, 120, '#f6f3ea', 'foto'], [60, 240, 150, 110, '#bfe3ff', 'mapa'], [260, 210, 100, 130, '#f6f3ea', 'foto'],
    [400, 260, 120, 100, '#ffd0d8', 'nota'], [540, 220, 80, 140, '#f6f3ea', 'nota'],
  ];
  const centros = [];
  for (const [x, y, nw, nh, col, tipo] of notas) {
    g.save(); g.translate(x + nw / 2, y + nh / 2); g.rotate(r.entre(-0.08, 0.08));
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-nw / 2 + 4, -nh / 2 + 5, nw, nh);
    g.fillStyle = col; g.fillRect(-nw / 2, -nh / 2, nw, nh);
    if (tipo === 'foto') { g.fillStyle = '#6f87b8'; g.fillRect(-nw / 2 + 10, -nh / 2 + 10, nw - 20, nh - 40); g.fillStyle = '#f1d2b0'; g.beginPath(); g.arc(0, -nh / 2 + 10 + (nh - 40) * 0.45, nw * 0.2, 0, 7); g.fill(); g.fillStyle = '#2b2b3a'; g.fillRect(-nw * 0.3, -nh / 2 + 10 + (nh - 40) * 0.72, nw * 0.6, (nh - 40) * 0.28); }
    else if (tipo === 'wanted') { g.fillStyle = '#2a1a2e'; g.textAlign = 'center'; g.font = '900 28px Nunito, sans-serif'; g.fillText('WANTED', 0, -nh / 2 + 32); g.fillStyle = '#c9a77a'; g.fillRect(-nw / 2 + 18, -nh / 2 + 46, nw - 36, nh - 80); g.fillStyle = '#2a1a2e'; g.beginPath(); g.arc(0, -nh / 2 + 46 + (nh - 80) * 0.45, 26, 0, 7); g.fill(); g.fillRect(-28, nh / 2 - 50, 56, 16); }
    else if (tipo === 'mapa') { g.strokeStyle = '#5a8f4a'; g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-nw / 2 + 8, -nh / 2 + 20 + k * 25); g.bezierCurveTo(-10, -nh / 2 + 5 + k * 25, 20, -nh / 2 + 40 + k * 25, nw / 2 - 8, -nh / 2 + 18 + k * 25); g.stroke(); } }
    else { g.fillStyle = 'rgba(40,40,70,0.55)'; for (let k = 0; k < 5; k++) g.fillRect(-nw / 2 + 10, -nh / 2 + 16 + k * (nh - 24) / 5, (nw - 20) * r.entre(0.5, 1), 5); }
    g.restore();
    centros.push([x + nw / 2, y + 12]);
    g.fillStyle = '#e8394a'; g.beginPath(); g.arc(x + nw / 2, y + 12, 7, 0, 7); g.fill();
  }
  g.strokeStyle = '#d0283a'; g.lineWidth = 3.5; g.beginPath();
  for (const i of [0, 2, 5, 4, 2, 7, 3]) { const [cx, cy] = centros[i]; g.lineTo(cx, cy); }
  g.stroke();
});

registrar('fbi_corcho', {
  mundo: 'actual',
  desc: 'Tablón de corcho de investigador (1,5 × 1 m) con fotos, notas, un «WANTED» y el hilo rojo. Trasera en z = 0, origen en su centro. Mira a +Z.',
  op: { ancho: 1.5, alto: 1, marco: '#6e4a2c', semilla: 3 },
}, (o) => {
  const p = new Pieza('fbi_corcho');
  p.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.04], en: [0, 0, 0.02], centro: true, color: o.marco });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.042], textura: texCorcho(o.semilla), funde: true, sombra: false });
  return p.fin();
});
