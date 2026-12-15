// Fachada baja de dos pisos de una discoteca (Los Ángeles, 2005): ladrillo morado, pilastras doradas con bombillas, ventanas con fiesta y pasillo de entrada.
// Origen: centro de la cara delantera (z = 0 es el frente, el edificio queda en −Z). El hueco de la puerta mide 3,5 × 2,7 m y detrás hay un pasillo con un fondo de luces.
import { Pieza, registrar, tex, texturaPropia, util } from '../motor/src/motor.js';
const { tono, azar } = util;

function texVentana(semilla, c1, c2) {
  return texturaPropia('disc_ventana:' + semilla + c1 + c2, null, [128, 192], (g, w, h, r) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const rd = g.createRadialGradient(w * 0.5, h * 0.3, 4, w * 0.5, h * 0.3, w * 0.8); rd.addColorStop(0, 'rgba(255,255,255,0.75)'); rd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rd; g.fillRect(0, 0, w, h);
    // haces de luz
    g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(r() * w, 0); g.lineTo(r() * w, h); g.stroke(); }
    // siluetas de gente bailando
    g.fillStyle = '#1a0838';
    for (let i = 0; i < 4; i++) { const x = 18 + i * 30 + r.entre(-4, 4), y = h - r.entre(70, 92); g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.fillRect(x - 9, y + 10, 18, 70); g.save(); g.translate(x, y + 16); g.rotate(r.entre(-2.4, -0.6)); g.fillRect(0, -3, 26, 6); g.restore(); }
    g.fillRect(0, h - 22, w, 22);
  });
}
function texFondo() {
  return texturaPropia('disc_fondo_pasillo', null, [256, 256], (g, w, h, r) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b0f7a'); gr.addColorStop(0.55, '#c0208f'); gr.addColorStop(1, '#4a1aa8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const rd = g.createRadialGradient(w / 2, h * 0.45, 4, w / 2, h * 0.45, w * 0.55); rd.addColorStop(0, 'rgba(255,255,255,0.9)'); rd.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rd; g.fillRect(0, 0, w, h);
    g.lineWidth = 7; ['#3df2ff', '#ff4ad8', '#fff04a'].forEach((c, k) => { g.strokeStyle = c; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w * (0.15 + 0.35 * k), 0); g.lineTo(r() * w, h); g.stroke(); } });
    g.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) { g.fillRect(r() * w, r() * h * 0.8, 4, 4); }
  });
}

registrar('discoteca_fachada', { mundo: 'actual', desc: 'Fachada de discoteca de dos pisos (18 × 7 m) con puerta de 3,5 × 2,7 m, pilastras con bombillas, ventanas con fiesta, tiras de neón y pasillo al fondo. Frente en z = 0.',
  op: { ancho: 18, alto: 7, color: '#8a35d6', color2: '#2f48c8', oro: '#e6e2ff' } }, (o) => {
  const p = new Pieza('discoteca_fachada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, H1 = 3.25;
  // planta baja con el hueco de la puerta
  p.muro({ tam: [W, H1, 0.5], en: [0, 0, -0.25], huecos: [{ x: 0, y: 0, ancho: 3.5, alto: 2.7 }], textura: tex.ladrillo({ color: o.color, junta: '#2a1050', metros: 1.5 }) });
  for (const s of [-1, 1]) p.caja({ tam: [W / 2 - 1.75, 0.55, 0.62], en: [s * (1.75 + (W / 2 - 1.75) / 2), 0, -0.19], color: '#1b0f3c' });   // zócalo oscuro (sin cruzar la puerta)
  // cornisa y piso de arriba
  p.caja({ tam: [W + 0.3, 0.3, 0.9], en: [0, H1 - 0.05, -0.05], color: '#1b0f3c' });
  p.caja({ tam: [W, H - H1 - 0.55, 0.5], en: [0, H1 + 0.25, -0.25], textura: tex.ladrillo({ color: o.color2, junta: '#141a5a', metros: 1.5, semilla: 3 }) });
  p.caja({ tam: [W + 0.4, 0.6, 0.8], en: [0, H - 0.35, -0.1], color: '#1b0f3c' });                  // pretil
  // tiras de neón
  p.caja({ tam: [W, 0.07, 0.05], en: [0, H1 + 0.04, 0.4], emite: '#ff3fd0', fuerza: 2.6, sombra: false, tinta: false });
  p.caja({ tam: [W, 0.07, 0.05], en: [0, H - 0.3, 0.32], emite: '#33e8ff', fuerza: 2.6, sombra: false, tinta: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.09, 2.5, 0.05], en: [s * 3.4, 0.35, 0.03], emite: s < 0 ? '#33e8ff' : '#ff3fd0', fuerza: 2.6, sombra: false, tinta: false });
  // marco dorado de la puerta con bombillas
  for (const s of [-1, 1]) p.caja({ tam: [0.3, 2.95, 0.4], en: [s * 1.9, 0, 0.1], color: o.oro });
  p.caja({ tam: [4.1, 0.32, 0.4], en: [0, 2.7, 0.1], color: o.oro });
  const bulbo = { emite: '#fff1b0', fuerza: 3.2, sombra: false, tinta: false, funde: true };
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) p.esfera({ radio: 0.055, lados: 6, en: [s * 1.9, 0.25 + i * 0.3, 0.33], ...bulbo });
  for (let i = 0; i < 13; i++) p.esfera({ radio: 0.055, lados: 6, en: [-1.8 + i * 0.3, 2.86, 0.33], ...bulbo });
  for (const x of [-9, -6, -3.2, 3.2, 6, 9]) p.caja({ tam: [0.35, H - H1 - 0.6, 0.56], en: [x, H1 + 0.2, -0.22], color: '#1b0f3c' });
  // ventanas de arriba con la fiesta dentro
  const cols = [['#ff2fb8', '#4a2cff'], ['#2fe4ff', '#c01fe0'], ['#ffe14a', '#e0208f'], ['#6a3cff', '#2fe4d0']];
  [-7.2, -4.7, 4.7, 7.2].forEach((x, i) => {
    p.caja({ tam: [1.7, 2.2, 0.08], en: [x, 3.85, 0.04], color: '#12082a' });
    p.plano({ tam: [1.4, 1.9], en: [x, 4.85, 0.1], textura: texVentana(i, cols[i][0], cols[i][1]), emite: true, fuerza: 1.7, sombra: false });
    p.caja({ tam: [0.07, 1.9, 0.05], en: [x, 3.9, 0.11], color: '#12082a' });
  });
  // pasillo de entrada (el hueco no es un agujero negro)
  for (const s of [-1, 1]) p.caja({ tam: [0.12, 2.85, 2.7], en: [s * 1.75, 0, -1.85], color: '#3a1488' });
  p.caja({ tam: [3.6, 0.15, 2.7], en: [0, 2.7, -1.85], color: '#240c58' });
  p.caja({ tam: [3.5, 0.06, 2.7], en: [0, 0, -1.85], color: '#150a35' });
  p.caja({ tam: [3.5, 0.02, 0.18], en: [0, 0.06, -1.85], emite: '#ff3fd0', fuerza: 2.2, sombra: false, tinta: false, funde: true });
  p.plano({ tam: [3.5, 2.7], en: [0, 1.4, -3.15], textura: texFondo(), emite: true, fuerza: 1.5, sombra: false });
  p.luz({ en: [0, 1.7, -1.4], color: '#ff55d8', fuerza: 2.4, alcance: 8 });
  // azotea: focos que barren el cielo, aire acondicionado, cartel de pie
  for (const [x, c, g] of [[-6.5, '#33e8ff', -14], [6.2, '#ff3fd0', 14]]) {
    p.cilindro({ radio: 0.32, radio2: 0.26, alto: 0.7, lados: 8, en: [x, H + 0.15, -0.4], gira: [0, 0, g * 0.0], color: '#2b2f45' });
    p.cilindro({ radio: 0.12, radio2: 1.7, alto: 18, lados: 12, en: [x, H + 0.7, -0.4], gira: [0, 0, g], color: c, emite: c, fuerza: 1.1, cristal: 0.14, tinta: false, sombra: false });
  }
  p.caja({ tam: [1.4, 0.8, 0.9], en: [-2.5, H + 0.25, -0.8], color: '#8d96a6' });
  p.caja({ tam: [1.1, 0.7, 0.8], en: [2.8, H + 0.25, -0.9], color: '#9aa3b2' });
  return p.fin();
});
