// Pieza de roma: mosaico de suelo con orla y roseta central. `en` = centro, pegado al suelo (súbelo 1-2 cm).
// Opciones: ancho 4.4, largo 3.2, c1 fondo crema, c2 terracota, c3 dorado, c4 turquesa, c5 oscuro.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const pinta = (o) => texturaPropia('roma_mosaico:' + JSON.stringify(o), null, [Math.round(o.ancho * 200), Math.round(o.largo * 200)], (g, w, h) => {
  g.fillStyle = o.c5; g.fillRect(0, 0, w, h);
  g.fillStyle = o.c2; g.fillRect(10, 10, w - 20, h - 20);
  g.fillStyle = o.c1; g.fillRect(40, 40, w - 80, h - 80);
  // orla de cuadritos alternos
  const s = 20;
  for (let x = 14; x < w - 14; x += s) for (const y of [14, h - 14 - s]) { g.fillStyle = ((x / s) | 0) % 2 ? o.c3 : o.c5; g.fillRect(x, y, s, s); }
  for (let y = 14; y < h - 14; y += s) for (const x of [14, w - 14 - s]) { g.fillStyle = ((y / s) | 0) % 2 ? o.c3 : o.c5; g.fillRect(x, y, s, s); }
  g.strokeStyle = o.c5; g.lineWidth = 6; g.strokeRect(46, 46, w - 92, h - 92);
  // roseta
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
  const anillos = [[R, o.c5], [R * 0.92, o.c3], [R * 0.78, o.c2], [R * 0.64, o.c1], [R * 0.34, o.c4], [R * 0.2, o.c3]];
  for (const [r, c] of anillos) { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2; g.save(); g.translate(cx + Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5); g.rotate(a);
    g.fillStyle = i % 2 ? o.c2 : o.c4; g.beginPath(); g.ellipse(0, 0, R * 0.16, R * 0.07, 0, 0, 7); g.fill(); g.restore();
  }
  // esquinas
  for (const [x, y] of [[0.12, 0.2], [0.88, 0.2], [0.12, 0.8], [0.88, 0.8]]) {
    g.fillStyle = o.c3; g.beginPath(); g.arc(w * x, h * y, 26, 0, 7); g.fill(); g.fillStyle = o.c2; g.beginPath(); g.arc(w * x, h * y, 14, 0, 7); g.fill();
  }
});

registrar('roma_mosaico', { mundo: 'comun', desc: 'Mosaico romano de suelo (4,4 × 3,2 m) con orla de cuadritos y roseta; pegado al suelo.',
  op: { ancho: 4.4, largo: 3.2, c1: '#f0dfb8', c2: '#b4432c', c3: '#e5ac2f', c4: '#2a7f8f', c5: '#2a1a1f' } }, (o) => {
  const p = new Pieza('roma_mosaico', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.largo], en: [0, 0.015, 0], suelo: true, textura: pinta(o), sombra: false });
  return p.fin();
});
