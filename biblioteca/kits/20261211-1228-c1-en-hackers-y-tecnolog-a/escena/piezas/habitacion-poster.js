// Póster de cuarto de adolescente (de pared: espalda en z = 0, origen en su centro, mira a +Z; 0,7 × 1 m por defecto).
// tipo: 'robot' | 'cohete' | 'dragon' | 'onda' (todo dibujado, sin marcas).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const PINTA = {
  robot(g, w, h) {
    const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#ff3d8b'); f.addColorStop(1, '#6a1fd0'); g.fillStyle = f; g.fillRect(0, 0, w, h);
    g.fillStyle = '#5ce1ff'; g.fillRect(w * 0.28, h * 0.22, w * 0.44, h * 0.3); g.fillStyle = '#11122b'; g.fillRect(w * 0.34, h * 0.29, w * 0.32, h * 0.12);
    g.fillStyle = '#fff44f'; g.beginPath(); g.arc(w * 0.42, h * 0.35, w * 0.035, 0, 7); g.arc(w * 0.58, h * 0.35, w * 0.035, 0, 7); g.fill();
    g.fillStyle = '#5ce1ff'; g.fillRect(w * 0.47, h * 0.14, w * 0.06, h * 0.08); g.beginPath(); g.arc(w / 2, h * 0.13, w * 0.04, 0, 7); g.fill();
    g.fillStyle = '#ffd23f'; g.fillRect(w * 0.22, h * 0.54, w * 0.56, h * 0.3); g.fillStyle = '#11122b'; g.fillRect(w * 0.4, h * 0.6, w * 0.2, h * 0.08);
    g.fillStyle = '#5ce1ff'; g.fillRect(w * 0.08, h * 0.54, w * 0.12, h * 0.25); g.fillRect(w * 0.8, h * 0.54, w * 0.12, h * 0.25);
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.07}px sans-serif`; g.textAlign = 'center'; g.fillText('ROBO RUSH', w / 2, h * 0.93);
  },
  cohete(g, w, h) {
    g.fillStyle = '#0d1a66'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % w, (i * 53) % (h * 0.8), 3, 3);
    g.fillStyle = '#ffb02e'; g.beginPath(); g.arc(w * 0.7, h * 0.28, w * 0.14, 0, 7); g.fill();
    g.fillStyle = '#f2f5ff'; g.beginPath(); g.moveTo(w * 0.5, h * 0.1); g.lineTo(w * 0.64, h * 0.4); g.lineTo(w * 0.64, h * 0.66); g.lineTo(w * 0.36, h * 0.66); g.lineTo(w * 0.36, h * 0.4); g.fill();
    g.fillStyle = '#ff3d3d'; g.beginPath(); g.moveTo(w * 0.5, h * 0.1); g.lineTo(w * 0.6, h * 0.28); g.lineTo(w * 0.4, h * 0.28); g.fill();
    g.fillStyle = '#36b6ff'; g.beginPath(); g.arc(w * 0.5, h * 0.44, w * 0.07, 0, 7); g.fill();
    g.fillStyle = '#ff3d3d'; g.fillRect(w * 0.26, h * 0.5, w * 0.1, h * 0.16); g.fillRect(w * 0.64, h * 0.5, w * 0.1, h * 0.16);
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(w * 0.4, h * 0.66); g.lineTo(w * 0.5, h * 0.88); g.lineTo(w * 0.6, h * 0.66); g.fill();
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.07}px sans-serif`; g.textAlign = 'center'; g.fillText('LEVEL UP', w / 2, h * 0.96);
  },
  dragon(g, w, h) {
    const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#12b886'); f.addColorStop(1, '#0b3d91'); g.fillStyle = f; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffec99'; g.beginPath(); g.arc(w * 0.3, h * 0.25, w * 0.13, 0, 7); g.fill();
    g.fillStyle = '#ff4d4d'; g.beginPath(); g.ellipse(w * 0.55, h * 0.55, w * 0.28, h * 0.17, -0.3, 0, 7); g.fill();
    g.beginPath(); g.moveTo(w * 0.62, h * 0.48); g.lineTo(w * 0.9, h * 0.2); g.lineTo(w * 0.8, h * 0.55); g.fill();
    g.beginPath(); g.arc(w * 0.28, h * 0.5, w * 0.1, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(w * 0.25, h * 0.48, w * 0.025, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(w * 0.24, h * 0.48, w * 0.012, 0, 7); g.fill();
    g.fillStyle = '#ffb02e'; g.beginPath(); g.moveTo(w * 0.18, h * 0.55); g.lineTo(w * 0.04, h * 0.6); g.lineTo(w * 0.18, h * 0.62); g.fill();
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.075}px sans-serif`; g.textAlign = 'center'; g.fillText('DRAGON QUEST', w / 2, h * 0.9);
  },
  onda(g, w, h) {
    g.fillStyle = '#16093f'; g.fillRect(0, 0, w, h);
    const cols = ['#ff3d8b', '#ffd23f', '#3de0ff', '#8a5bff'];
    for (let i = 0; i < 4; i++) { g.strokeStyle = cols[i]; g.lineWidth = w * 0.035; g.beginPath(); for (let x = 0; x <= w; x += 6) { const y = h * (0.3 + i * 0.12) + Math.sin(x / w * 9 + i) * h * 0.06; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    g.fillStyle = '#ff3d8b'; g.beginPath(); g.arc(w / 2, h * 0.14, w * 0.09, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.font = `900 ${h * 0.08}px sans-serif`; g.textAlign = 'center'; g.fillText('NEON NIGHTS', w / 2, h * 0.92);
  },
};

registrar('habitacion_poster', { mundo: 'comun', desc: 'Póster de pared (0,7×1 m) de videojuego/espacio: robot, cohete, dragon, onda. Espalda en z=0.',
  op: { ancho: 0.7, alto: 1, tipo: 'robot', marco: '#f6f3ea' } }, (o) => {
  const p = new Pieza('habitacion_poster');
  const t = texturaPropia('habitacion-poster-' + o.tipo, null, [350, 500], (g, w, h) => (PINTA[o.tipo] || PINTA.robot)(g, w, h), 3);
  p.caja({ tam: [o.ancho + 0.04, o.alto + 0.04, 0.01], en: [0, 0, 0.005], centro: true, color: o.marco, sombra: false });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.012], textura: t, letrero: true, sombra: false });
  return p.fin();
});
