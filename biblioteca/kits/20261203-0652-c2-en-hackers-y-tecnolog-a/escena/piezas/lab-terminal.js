// Terminal de los ochenta: monitor CRT color crema con pantalla de fósforo y teclado. Para poner SOBRE una mesa (y = tablero).
// Mira a +Z. `texto` puede llevar saltos de línea; `traza: true` dibuja una gráfica con su línea verde; `luz: true` da charco.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

const pantalla = (o) => texturaPropia('lab_pant:' + JSON.stringify([o.titulo, o.texto, o.acento, o.fondo, o.semilla, o.traza, o.lineas]), null, [512, 384], (g, w, h, r) => {
  g.fillStyle = o.fondo; g.fillRect(0, 0, w, h);
  g.fillStyle = o.acento; g.fillRect(0, 0, w, 44);
  g.fillStyle = o.fondo; g.font = 'bold 30px monospace'; g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText(o.titulo || 'READY', 16, 24);
  g.globalAlpha = 0.5; g.fillStyle = o.acento;
  const n = o.lineas ?? (o.texto ? 5 : 11);
  for (let i = 0; i < n; i++) {
    let x = 18; const y = 66 + i * 26;
    while (x < 150 + r() * 330) { const l = 14 + r() * 60; g.fillRect(x, y, l, 11); x += l + 11; }
  }
  g.globalAlpha = 1;
  if (o.traza) {
    g.strokeStyle = o.acento; g.lineWidth = 9; g.lineJoin = 'round'; g.beginPath();
    for (let i = 0; i <= 16; i++) { const x = 20 + i * 29, y = 250 - 20 * Math.sin(i * 0.9) - (i > 10 ? 0 : i * 4) + r() * 26; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.stroke();
  }
  if (o.texto) {
    const ls = String(o.texto).split('\n');
    g.fillStyle = o.acento; g.textAlign = 'center';
    let tam = ls.length > 1 ? 70 : 88; g.font = `bold ${tam}px monospace`;
    while (Math.max(...ls.map((l) => g.measureText(l).width)) > w - 40 && tam > 16) { tam -= 4; g.font = `bold ${tam}px monospace`; }
    const y0 = o.traza ? 330 : 250;
    ls.forEach((l, i) => g.fillText(l, w / 2, y0 + (i - (ls.length - 1) / 2) * tam * 1.05));
  }
  g.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2);   // líneas de barrido
  g.fillStyle = o.acento; g.fillRect(18, h - 36, 20, 24);                                       // cursor
}, o.semilla);

registrar('lab_terminal', { mundo: 'actual', desc: 'Terminal CRT de los ochenta con teclado (0,5 m).', op: { color: '#efdcae', titulo: 'READY', texto: '', acento: '#46ff7a', fondo: '#04140a', traza: false, lineas: null, luz: false, colorLuz: '#6dffa0', fuerza: 1.2, semilla: 1, teclado: true } }, (o) => {
  const p = new Pieza('lab_terminal');
  p.caja({ tam: [0.32, 0.03, 0.28], color: tono(o.color, 0.8) });
  p.caja({ tam: [0.5, 0.4, 0.36], en: [0, 0.03, 0], color: o.color });
  p.caja({ tam: [0.36, 0.3, 0.22], en: [0, 0.08, -0.26], color: tono(o.color, 0.88) });
  p.caja({ tam: [0.44, 0.33, 0.02], en: [0, 0.065, 0.18], color: '#4a3f36' });
  p.plano({ tam: [0.37, 0.27], en: [0, 0.23, 0.192], textura: pantalla(o), emite: true, fuerza: 1.7 });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.3, 0.008, 0.012], en: [0, 0.432, -0.02 - i * 0.04], color: tono(o.color, 0.6), funde: true });
  p.cilindro({ radio: 0.014, alto: 0.02, gira: [90, 0, 0], en: [0.17, 0.047, 0.19], lados: 8, color: '#2c2e3a' });
  p.caja({ tam: [0.02, 0.02, 0.012], en: [0.2, 0.052, 0.192], emite: '#ff5a2e', fuerza: 3, funde: true, sombra: false });
  if (o.teclado) {
    p.caja({ tam: [0.46, 0.03, 0.15], en: [0, 0, 0.4], gira: [5, 0, 0], color: tono(o.color, 0.95) });
    const cols = ['#fff6dc', '#fff6dc', '#ffd23f', '#fff6dc', '#ff7a3a'];
    for (let f = 0; f < 4; f++) p.caja({ tam: [0.41, 0.012, 0.026], en: [0, 0.032 + f * 0.003, 0.355 + f * 0.034], gira: [5, 0, 0], color: cols[f % cols.length], funde: true });
    p.caja({ tam: [0.1, 0.012, 0.024], en: [0, 0.038, 0.47], gira: [5, 0, 0], color: '#fff6dc', funde: true });
    p.tubo({ puntos: [[0.12, 0.02, 0.33], [0.16, 0.012, 0.25], [0.08, 0.02, 0.15]], radio: 0.008, color: '#23232c' });
  }
  if (o.luz) p.luz({ en: [0, 0.32, 0.6], color: o.colorLuz, fuerza: o.fuerza, alcance: 4.2 });
  return p.fin();
});
