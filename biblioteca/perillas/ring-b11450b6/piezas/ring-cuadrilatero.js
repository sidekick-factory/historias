// Cuadrilátero de boxeo: lona azul de 6 x 6 m a 0,8 m del suelo, faldón rojo con estrellas, cuatro postes con esquinas
// roja (fondo izquierda) y azul (fondo derecha), tres cuerdas por lado. La lona queda en y = 0,8; origen en el centro.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

function estrella(g, cx, cy, R, r, color, borde) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  g.closePath(); g.fillStyle = color; g.fill(); g.lineWidth = 4; g.strokeStyle = borde; g.stroke();
}
function texFaldon(color, estrellas) {
  return texturaPropia(`ring-faldon:${color}:${estrellas}`, null, [1024, 128], (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = tono(color, 0.7); g.fillRect(0, 0, w, 10); g.fillRect(0, h - 12, w, 12);
    for (let i = 0; i < 9; i++) estrella(g, 64 + i * 112, h / 2, 40, 17, estrellas, tono(color, 0.5));
  });
}
function texLona(color, marca) {
  return texturaPropia(`ring-lona:${color}:${marca}`, null, 512, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
    g.strokeStyle = tono(marca, 0.8); g.lineWidth = 6; g.strokeRect(34, 34, w - 68, h - 68);
    g.beginPath(); g.arc(w / 2, h / 2, 150, 0, 7); g.fillStyle = marca; g.fill(); g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.stroke();
    g.fillStyle = tono(color, 0.85); g.font = '900 250px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', w / 2, h / 2 + 12);
  });
}

registrar('ring_cuadrilatero', {
  mundo: 'comun',
  desc: 'Cuadrilátero de boxeo de 6x6 m (lona a y=0,8), faldón con estrellas, 4 postes (rojo fondo-izq, azul fondo-der) y 3 cuerdas.',
  op: { lado: 6, alto: 0.8, lona: '#3560f0', faldon: '#c1272d', frente: true },
}, (o) => {
  const p = new Pieza('ring_cuadrilatero');
  const L = o.lado, h = o.alto, m = L / 2;
  // faldón y lona
  p.caja({ tam: [L, h - 0.1, L], en: [0, 0, 0], color: o.faldon });
  p.caja({ tam: [L + 0.3, 0.12, L + 0.3], en: [0, h - 0.12, 0], color: o.lona });
  const tf = texFaldon(o.faldon, '#ffd23f');
  const alto = h - 0.22, z = m + 0.012;
  p.plano({ tam: [L - 0.3, alto], en: [0, 0.1 + alto / 2, z], textura: tf, funde: true });
  p.plano({ tam: [L - 0.3, alto], en: [0, 0.1 + alto / 2, -z], gira: [0, 180, 0], textura: tf, funde: true });
  p.plano({ tam: [L - 0.3, alto], en: [z, 0.1 + alto / 2, 0], gira: [0, 90, 0], textura: tf, funde: true });
  p.plano({ tam: [L - 0.3, alto], en: [-z, 0.1 + alto / 2, 0], gira: [0, -90, 0], textura: tf, funde: true });
  p.plano({ tam: [L - 0.35, L - 0.35], en: [0, h + 0.012, 0], gira: [-90, 0, 0], textura: texLona(o.lona, '#6f8cff'), funde: true });
  // postes, protectores de esquina y cuerdas
  const esq = [[-1, -1, '#e8262e'], [1, -1, '#2f8bff'], [-1, 1, '#f1efe6'], [1, 1, '#f1efe6']];
  for (const [sx, sz, c] of esq) {
    const x = sx * (m - 0.05), zz = sz * (m - 0.05);
    p.cilindro({ radio: 0.08, alto: 1.7, en: [x, h, zz], lados: 10, color: '#9aa3b8' });
    p.esfera({ radio: 0.11, en: [x, h + 1.72, zz], color: '#c9cfda' });
    p.cilindro({ radio: 0.17, alto: 1.1, en: [x, h + 0.25, zz], lados: 12, color: c });
    p.cilindro({ radio: 0.19, alto: 0.06, en: [x, h + 0.25, zz], lados: 12, color: tono(c, 0.6) });
    p.cilindro({ radio: 0.19, alto: 0.06, en: [x, h + 1.3, zz], lados: 12, color: tono(c, 0.6) });
  }
  const cuerdas = [['#ff3b3b', 1.2], ['#f6f3ea', 0.8], ['#3f86ff', 0.4]];
  const largo = L - 0.1 - 0.34;
  for (const [c, y] of cuerdas) {
    const yy = h + y;
    p.cilindro({ radio: 0.035, alto: largo, en: [0, yy, -(m - 0.05)], gira: [0, 0, 90], centro: true, lados: 8, color: c });
    p.cilindro({ radio: 0.035, alto: largo, en: [-(m - 0.05), yy, 0], gira: [90, 0, 0], centro: true, lados: 8, color: c });
    p.cilindro({ radio: 0.035, alto: largo, en: [m - 0.05, yy, 0], gira: [90, 0, 0], centro: true, lados: 8, color: c });
    if (o.frente) p.cilindro({ radio: 0.035, alto: largo, en: [0, yy, m - 0.05], gira: [0, 0, 90], centro: true, lados: 8, color: c });
  }
  // luz de color en las esquinas
  p.luz({ en: [-m + 0.4, h + 1.6, -m + 0.4], color: '#ff4a52', fuerza: 0.9, alcance: 4.5 });
  p.luz({ en: [m - 0.4, h + 1.6, -m + 0.4], color: '#4a8fff', fuerza: 0.9, alcance: 4.5 });
  return p.fin();
});
