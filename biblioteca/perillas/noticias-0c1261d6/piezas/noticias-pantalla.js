// Pantalla grande de telediario (3,4 × 1,9 m) con el rótulo «PENTIUM BUG», un sobre con arroba y una cinta roja.
// Origen en el CENTRO de la pantalla; mira a +Z. partes.pantalla (el plano que emite).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('noticias_pantalla', { mundo: 'comun', desc: 'Videopared de informativo (3,4 m) con título, sobre/@ y cinta roja; el origen es el centro de la pantalla.', op: { ancho: 3.4, titulo: 'FALLA DEL PENTIUM', cinta: 'BREAKING NEWS  ·  EMAIL TO INTEL  ·  CHIP FLAW', luz: true } }, (o) => {
  const p = new Pieza('noticias_pantalla');
  const W = o.ancho, H = W * 9 / 16, g = 0.1;
  const tx = texturaPropia('noticias_tv:' + o.ancho + o.titulo + o.cinta, null, [1024, 576], (c, w, h) => {
    const fondo = c.createLinearGradient(0, 0, w, h);
    fondo.addColorStop(0, '#1a35c8'); fondo.addColorStop(0.55, '#4a2bb0'); fondo.addColorStop(1, '#0c1a6e');
    c.fillStyle = fondo; c.fillRect(0, 0, w, h);
    c.globalAlpha = 0.16; c.fillStyle = '#7fe8ff';
    for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(w * (0.05 + i * 0.14), 0); c.lineTo(w * (0.12 + i * 0.14), 0); c.lineTo(w * (0.02 + i * 0.14), h); c.lineTo(w * (-0.05 + i * 0.14), h); c.fill(); }
    c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.strokeStyle = '#0b1030'; c.lineWidth = 8;
    // titular: sobre el centro-izquierda (así queda sobre la cabeza de la presentadora)
    c.fillStyle = '#ffd23f'; c.fillRect(w * 0.04, h * 0.04, w * 0.7, h * 0.27);
    c.fillStyle = '#12184f'; c.font = '900 76px Nunito, Arial, sans-serif';
    c.fillText(o.titulo, w * 0.37, h * 0.18);
    // sobre a la izquierda
    const ex = w * 0.12, ey = h * 0.42, ew = w * 0.17, eh = h * 0.27;
    c.fillStyle = '#f6f2e6'; c.fillRect(ex, ey, ew, eh); c.strokeRect(ex, ey, ew, eh);
    c.fillStyle = '#d9d2bd'; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex + ew / 2, ey + eh * 0.62); c.lineTo(ex + ew, ey); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(ex, ey + eh); c.lineTo(ex + ew * 0.38, ey + eh * 0.42); c.moveTo(ex + ew, ey + eh); c.lineTo(ex + ew * 0.62, ey + eh * 0.42); c.stroke();
    // flecha hacia la arroba (queda tras la presentadora)
    c.fillStyle = '#7fe8ff'; c.beginPath(); c.moveTo(w * 0.32, h * 0.5); c.lineTo(w * 0.38, h * 0.5); c.lineTo(w * 0.38, h * 0.45); c.lineTo(w * 0.44, h * 0.55); c.lineTo(w * 0.38, h * 0.65); c.lineTo(w * 0.38, h * 0.6); c.lineTo(w * 0.32, h * 0.6); c.closePath(); c.fill();
    // arroba grande
    const ax = w * 0.58, ay = h * 0.56, ar = h * 0.17;
    c.fillStyle = '#e0208f'; c.beginPath(); c.arc(ax, ay, ar, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '900 ' + Math.round(ar * 2.1) + 'px Nunito, Arial, sans-serif';
    c.fillText('@', ax, ay + ar * 0.1);
    // panel derecho: chip con rótulo y reloj
    c.fillStyle = '#0c1250'; c.fillRect(w * 0.78, h * 0.04, w * 0.2, h * 0.74); c.strokeRect(w * 0.78, h * 0.04, w * 0.2, h * 0.74);
    c.fillStyle = '#d9a82f'; c.fillRect(w * 0.82, h * 0.12, w * 0.12, w * 0.12); c.strokeRect(w * 0.82, h * 0.12, w * 0.12, w * 0.12);
    c.fillStyle = '#2a2f45'; c.fillRect(w * 0.84, h * 0.12 + w * 0.02, w * 0.08, w * 0.08);
    c.fillStyle = '#f6f3ea'; c.font = '900 30px Nunito, Arial, sans-serif'; c.fillText('P5', w * 0.88, h * 0.12 + w * 0.06);
    c.fillStyle = '#ffd23f'; c.font = '900 40px Nunito, Arial, sans-serif'; c.fillText('1.333', w * 0.88, h * 0.5);
    c.fillStyle = '#27e0ff'; c.fillText('LIVE', w * 0.88, h * 0.66);
    // cinta roja corrida
    c.fillStyle = '#0a0f46'; c.fillRect(0, h * 0.82, w, h * 0.12); c.fillStyle = '#27e0ff'; c.fillRect(0, h * 0.815, w, h * 0.012);
    c.fillStyle = '#ffffff'; c.font = '900 44px Nunito, Arial, sans-serif'; c.textAlign = 'left';
    c.fillText(o.cinta, w * 0.06, h * 0.88);
    c.fillStyle = '#ffd23f'; c.fillRect(0, h * 0.94, w, h * 0.06);
  }, 7);
  // marco y peana
  p.caja({ tam: [W + 0.18, H + 0.18, g], en: [0, 0, -g / 2 - 0.005], centro: true, color: '#191c36' });
  p.plano({ tam: [W, H], en: [0, 0, 0.012], textura: tx, emite: true, fuerza: 1.55 });
  p.caja({ tam: [W + 0.3, 0.05, 0.12], en: [0, -H / 2 - 0.12, -0.04], centro: true, color: '#ff2f4f', emite: '#ff2f4f', fuerza: 1.6, sombra: false });
  if (o.luz) p.luz({ en: [0, 0, 0.9], color: '#8fb0ff', fuerza: 1.7, alcance: 6 });
  return p.fin();
});
