// Tele grande de cuarto de gamer sobre su mueble bajo, con consola y mando. Mira a +Z. `en` = suelo, centro del mueble.
// La pantalla muestra una partida de plataformas «de dibujos» con el rótulo GAME (sin marcas).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function juego(texto) {
  return texturaPropia('habitacion-juego-' + texto, null, [640, 360], (g, w, h, r) => {
    const cie = g.createLinearGradient(0, 0, 0, h); cie.addColorStop(0, '#2b7bff'); cie.addColorStop(0.7, '#7be0ff'); cie.addColorStop(1, '#ffd0f0');
    g.fillStyle = cie; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff'; for (const [x, y, s] of [[90, 80, 1], [430, 60, 1.3], [300, 130, 0.8]]) { g.beginPath(); g.arc(x, y, 26 * s, 0, 7); g.arc(x + 30 * s, y + 6, 20 * s, 0, 7); g.arc(x - 28 * s, y + 8, 18 * s, 0, 7); g.fill(); }
    g.fillStyle = '#7a3fe0'; g.beginPath(); g.moveTo(0, 270); g.lineTo(130, 150); g.lineTo(260, 270); g.fill(); g.beginPath(); g.moveTo(200, 270); g.lineTo(360, 120); g.lineTo(520, 270); g.fill();
    g.fillStyle = '#2fd16b'; g.fillRect(0, 280, w, 80); g.fillStyle = '#8a4b22'; g.fillRect(0, 312, w, 48);
    g.fillStyle = '#ffdd33'; for (const x of [60, 200, 340, 480, 590]) { g.fillRect(x, 332, 30, 6); }
    g.fillStyle = '#e8453c'; g.fillRect(380, 210, 150, 26); g.fillStyle = '#2fd16b'; g.fillRect(380, 205, 150, 7);
    g.fillStyle = '#ffd23f'; for (const [x, y] of [[420, 170], [460, 150], [500, 170], [160, 230]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); g.strokeStyle = '#c98a00'; g.lineWidth = 4; g.stroke(); }
    g.fillStyle = '#ff3d8b'; g.beginPath(); g.arc(250, 262, 22, 0, 7); g.fill(); g.fillRect(228, 262, 44, 22); g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 256, 7, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(258, 256, 3, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, 0, w, 44);
    g.fillStyle = '#fff'; g.font = '900 30px sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('SCORE 004200', 18, 24);
    g.fillStyle = '#ff4d6d'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(w - 120 + i * 36, 24, 12, 0, 7); g.fill(); }
    g.textAlign = 'center'; g.font = '900 78px sans-serif'; g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillText(texto, w / 2 + 4, 104); g.fillStyle = '#fff44f'; g.fillText(texto, w / 2, 100);
  }, 7);
}

registrar('habitacion_tele', { mundo: 'comun', desc: 'Tele de gamer (1,8 m) con partida en pantalla, sobre mueble bajo con consola, mando y luz de pantalla.',
  op: { ancho: 1.8, texto: 'GAME', mueble: '#2a2a58', color: '#17181f', luz: true, colorLuz: '#8fb6ff', fuerza: 1.6 } }, (o) => {
  const p = new Pieza('habitacion_tele');
  const w = o.ancho, h = w * 0.56, mh = 0.46, my = mh + 0.02;
  // mueble bajo
  p.caja({ tam: [w * 1.05, mh, 0.5], en: [0, 0, 0], color: o.mueble });
  p.caja({ tam: [w * 1.05 + 0.04, 0.03, 0.54], en: [0, mh, 0], color: '#3a3a78', funde: true });
  p.caja({ tam: [w * 0.45, 0.2, 0.02], en: [-w * 0.24, 0.1, 0.26], color: '#15152e', funde: true });
  p.caja({ tam: [w * 0.45, 0.2, 0.02], en: [w * 0.24, 0.1, 0.26], color: '#15152e', funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, 0.012, 0.02], en: [s * w * 0.24, 0.1, 0.27], color: '#ffd23f', emite: '#ffd23f', fuerza: 0.8, tinta: false, funde: true });
  // consola (caja plana con piloto) y mando sobre el mueble, a la derecha
  p.caja({ tam: [0.34, 0.05, 0.22], en: [w * 0.34, my, 0.05], color: '#ececf5' });
  p.caja({ tam: [0.012, 0.012, 0.012], en: [w * 0.34 + 0.12, my + 0.03, 0.17], color: '#3dff9b', emite: '#3dff9b', fuerza: 1.5, tinta: false });
  // tele
  p.caja({ tam: [0.5, 0.025, 0.2], en: [0, my, 0], color: o.color });
  p.caja({ tam: [0.08, 0.1, 0.05], en: [0, my, 0], color: o.color, funde: true });
  const y0 = my + 0.1;
  p.caja({ tam: [w, h, 0.06], en: [0, y0, 0], color: o.color });
  p.plano({ tam: [w - 0.07, h - 0.07], en: [0, y0 + h / 2, 0.032], textura: juego(o.texto), emite: true, fuerza: 1.7 });
  p.caja({ tam: [0.05, 0.012, 0.01], en: [w / 2 - 0.1, y0 + 0.012, 0.033], color: '#ff3b30', emite: '#ff3b30', fuerza: 3, tinta: false });
  if (o.luz) p.luz({ en: [0, y0 + h / 2, 1.0], color: o.colorLuz, fuerza: o.fuerza, alcance: 5.5 });
  return p.fin();
});
