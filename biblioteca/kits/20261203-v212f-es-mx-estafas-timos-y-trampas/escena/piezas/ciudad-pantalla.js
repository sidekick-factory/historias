// Pantalla gigante de fachada (plató ciudad): 6 × 3,5 m con el meme del príncipe (cara redonda blanca, corona, bigotazo,
// nariz roja de payaso) y un «LOL» enorme. Emite. `en` = centro del borde de abajo de la trasera (pégala a la fachada,
// trasera en z = 0, mira a +Z). partes.imagen = el meme (visible: false deja la pantalla negra apagada);
// partes.lol = las letras sueltas (para que palpiten con alFotograma, escala en su centro).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const FUENTE = 'Nunito';

function contorno(g, ancho) { g.lineWidth = ancho; g.strokeStyle = '#141018'; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }

/** El meme: fondo de rayos amarillos y la cara del príncipe, sin las letras (van en su propia parte). */
function texMeme() {
  return texturaPropia('ciudad-pantalla-meme-v3', null, [1200, 700], (g, w, h) => {
    const cx = w * 0.3, cy = h * 0.55;
    // fondo: degradado y rayos
    const fondo = g.createRadialGradient(cx, cy, 20, cx, cy, w * 0.7);
    fondo.addColorStop(0, '#fff27a'); fondo.addColorStop(0.55, '#ffc22e'); fondo.addColorStop(1, '#ff7a1a');
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    for (let i = 0; i < 18; i++) {
      const a0 = (i / 18) * Math.PI * 2, a1 = a0 + Math.PI / 18;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * w, cy + Math.sin(a0) * w); g.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * w); g.fill();
    }
    // la cara, centrada
    const fx = cx, fy = h * 0.6, R = h * 0.3;
    // corona
    g.beginPath();
    g.moveTo(fx - R * 0.78, fy - R * 0.72); g.lineTo(fx - R * 0.9, fy - R * 1.55); g.lineTo(fx - R * 0.45, fy - R * 1.12);
    g.lineTo(fx, fy - R * 1.72); g.lineTo(fx + R * 0.45, fy - R * 1.12); g.lineTo(fx + R * 0.9, fy - R * 1.55); g.lineTo(fx + R * 0.78, fy - R * 0.72);
    g.closePath(); g.fillStyle = '#f2c230'; g.fill(); contorno(g, 9);
    for (const [x, y, c] of [[-0.9, -1.55, '#e23b3b'], [0, -1.72, '#2456c8'], [0.9, -1.55, '#e23b3b']]) {
      g.beginPath(); g.arc(fx + x * R, fy + y * R, R * 0.1, 0, 7); g.fillStyle = c; g.fill(); contorno(g, 6);
    }
    g.beginPath(); g.arc(fx, fy - R * 1.0, R * 0.12, 0, 7); g.fillStyle = '#2fa866'; g.fill(); contorno(g, 6);
    // cara
    g.beginPath(); g.arc(fx, fy, R, 0, 7); g.fillStyle = '#ffffff'; g.fill(); contorno(g, 11);
    // mofletes
    g.fillStyle = 'rgba(255,120,140,0.55)';
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(fx + s * R * 0.58, fy + R * 0.12, R * 0.17, R * 0.11, 0, 0, 7); g.fill(); }
    // ojos de risa (^ ^) con lagrimones
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(fx + s * R * 0.55, fy - R * 0.18); g.lineTo(fx + s * R * 0.35, fy - R * 0.4); g.lineTo(fx + s * R * 0.15, fy - R * 0.18);
      contorno(g, 14);
      g.beginPath(); g.moveTo(fx + s * R * 0.62, fy - R * 0.12); g.quadraticCurveTo(fx + s * R * 0.78, fy + R * 0.12, fx + s * R * 0.66, fy + R * 0.2);
      g.quadraticCurveTo(fx + s * R * 0.52, fy + R * 0.12, fx + s * R * 0.62, fy - R * 0.12);
      g.fillStyle = '#5cc8ff'; g.fill(); contorno(g, 5);
    }
    // boca abierta de carcajada
    g.beginPath(); g.moveTo(fx - R * 0.48, fy + R * 0.38); g.quadraticCurveTo(fx, fy + R * 1.12, fx + R * 0.48, fy + R * 0.38); g.closePath();
    g.fillStyle = '#7a1424'; g.fill(); contorno(g, 9);
    g.beginPath(); g.ellipse(fx, fy + R * 0.72, R * 0.2, R * 0.1, 0, 0, 7); g.fillStyle = '#ff6f7d'; g.fill();
    // bigotazo
    g.beginPath();
    g.moveTo(fx, fy + R * 0.2);
    g.bezierCurveTo(fx - R * 0.3, fy + R * 0.02, fx - R * 0.75, fy + R * 0.05, fx - R * 0.95, fy + R * 0.42);
    g.bezierCurveTo(fx - R * 1.05, fy + R * 0.12, fx - R * 0.98, fy + R * 0.02, fx - R * 1.12, fy - R * 0.02);
    g.bezierCurveTo(fx - R * 0.85, fy + R * 0.5, fx - R * 0.3, fy + R * 0.48, fx, fy + R * 0.34);
    g.bezierCurveTo(fx + R * 0.3, fy + R * 0.48, fx + R * 0.85, fy + R * 0.5, fx + R * 1.12, fy - R * 0.02);
    g.bezierCurveTo(fx + R * 0.98, fy + R * 0.02, fx + R * 1.05, fy + R * 0.12, fx + R * 0.95, fy + R * 0.42);
    g.bezierCurveTo(fx + R * 0.75, fy + R * 0.05, fx + R * 0.3, fy + R * 0.02, fx, fy + R * 0.2);
    g.closePath(); g.fillStyle = '#3a2a1a'; g.fill(); contorno(g, 7);
    // nariz de payaso
    g.beginPath(); g.arc(fx, fy + R * 0.08, R * 0.2, 0, 7); g.fillStyle = '#ff2a2a'; g.fill(); contorno(g, 8);
    g.beginPath(); g.arc(fx - R * 0.07, fy + R * 0.01, R * 0.06, 0, 7); g.fillStyle = '#ffffff'; g.fill();
    // «HA HA» pequeños en las esquinas
    g.font = `900 64px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (const [x, y, a] of [[0.66, 0.15, -0.12], [0.9, 0.2, 0.2], [0.68, 0.86, 0.15], [0.9, 0.84, -0.15]]) {
      g.save(); g.translate(w * x, h * y); g.rotate(a);
      g.lineWidth = 12; g.strokeStyle = '#141018'; g.strokeText('HA HA', 0, 0); g.fillStyle = '#ffffff'; g.fillText('HA HA', 0, 0);
      g.restore();
    }
  });
}

/** Las letras LOL sobre fondo transparente. */
function texLol() {
  return texturaPropia('ciudad-pantalla-lol-v2', null, [1024, 400], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.font = `900 340px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const x = w / 2, y = h * 0.54;
    g.lineWidth = 46; g.strokeStyle = '#141018'; g.strokeText('LOL', x + 10, y + 12);
    g.lineWidth = 34; g.strokeStyle = '#ffffff'; g.strokeText('LOL', x, y);
    g.lineWidth = 12; g.strokeStyle = '#141018'; g.strokeText('LOL', x, y);
    g.fillStyle = '#ff2a4a'; g.fillText('LOL', x, y);
  });
}

registrar('ciudad-pantalla', { mundo: 'comun', desc: 'Pantalla gigante de fachada (6 × 3,5 m) con el meme del príncipe y «LOL». Trasera en z = 0, `en` = centro de abajo; mira a +Z. partes.imagen (el meme), partes.lol (las letras).',
  op: { ancho: 6, alto: 3.5, marco: '#23252f', fuerza: 1.5, luz: true, colorLuz: '#ffd27a', fuerzaLuz: 2.2, alcance: 16 } }, (o) => {
  const p = new Pieza('ciudad-pantalla', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, m = 0.25, fondo = 0.4;
  // escuadras a la fachada y marco
  for (const s of [-1, 1]) p.caja({ tam: [0.3, 0.3, 0.3], en: [s * W * 0.35, -0.3, 0], color: '#3a3d4a' });
  p.caja({ tam: [W + 2 * m, H + 2 * m, fondo], en: [0, -m, 0], color: o.marco });
  // franja de leds de abajo y focos arriba
  p.caja({ tam: [W + 2 * m, 0.08, 0.06], en: [0, -m + 0.06, fondo + 0.005], color: '#ff3b6b', emite: '#ff3b6b', fuerza: 2, tinta: false, funde: true });
  for (const s of [-1, 0, 1]) {
    p.caja({ tam: [0.08, 0.5, 0.08], en: [s * W * 0.38, H + m - 0.05, 0.12], color: '#3a3d4a' });
    p.cilindro({ radio: 0.16, radio2: 0.12, alto: 0.3, lados: 10, en: [s * W * 0.38, H + m + 0.42, 0.25], gira: [60, 0, 0], color: '#3a3d4a' });
  }
  // pantalla apagada (negra) detrás de la imagen
  p.plano({ tam: [W, H], en: [0, H / 2, fondo + 0.01], color: '#0c0d14', tinta: false, funde: true });
  const img = p.parte('imagen', { en: [0, H / 2, fondo + 0.02] });
  img.plano({ tam: [W, H], textura: texMeme(), emite: true, fuerza: o.fuerza, tinta: false, sombra: false });
  const lol = p.parte('lol', { en: [W * 0.23, H * 0.5, fondo + 0.04] });
  lol.plano({ tam: [W * 0.5, W * 0.5 * 400 / 1024], textura: texLol(), emite: true, fuerza: o.fuerza + 0.25, alfa: 0.5, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, H * 0.4, 3], color: o.colorLuz, fuerza: o.fuerzaLuz, alcance: o.alcance });
  return p.fin();
});
