// junta_pizarra: pizarra negra de tiza en caballete (1,7 × 1,15 m; base del tablero a 0,6 m) con «THE SYSTEM»: cuatro etiquetas en ciclo
// y un anillo de flechas que gira sin parar (anima). Mira a +Z. Origen en el suelo, centrada.
// partes.bucle (las flechas que giran), partes.cifra («$5» pequeño en la esquina inferior derecha) y partes.tachon (aspa de tiza,
// escondida con escala 0,001: para tacharlo, partes.tachon.scale.setScalar(1)).
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';
const TIZA = '#f4f1e6', AMAR = '#f6d35a', AZUL = '#8fd0f5', NARA = '#ffa45e';

function tablero() {
  return texturaPropia('junta:pizarra:tablero', null, [1088, 736], (g, w, h, r) => {
    g.fillStyle = '#161a1f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.035})`; g.fillRect(r() * w, r() * h, 20 + r() * 90, 2 + r() * 6); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = AMAR; g.font = `900 78px Nunito, ${SERIF}`; g.fillText('THE SYSTEM', w / 2, 70);
    g.strokeStyle = AMAR; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2 - 270, 118); g.quadraticCurveTo(w / 2, 130, w / 2 + 270, 116); g.stroke();
    const cx = w / 2, cy = 410;
    const caja = (x, y, a, b, col) => {
      g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(x - 150, y - 56, 300, 112);
      g.fillStyle = col; g.font = `900 40px Nunito, ${SERIF}`; g.fillText(a, x, y - 18); g.font = `900 44px Nunito, ${SERIF}`; g.fillText(b, x, y + 24);
    };
    caja(cx, 220, 'FRIENDS', 'SEND BILLS', TIZA);
    caja(cx + 345, cy, 'FRIENDS', 'APPROVE', AZUL);
    caja(cx, 600, 'EVERYONE', 'GETS PAID', NARA);
    caja(cx - 345, cy, 'THE BILL', 'GROWS', AMAR);
    // flechas de ciclo entre las cajas (sentido horario)
    const flecha = (x0, y0, x1, y1, qx, qy, col) => {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(qx, qy, x1, y1); g.stroke();
      const a = Math.atan2(y1 - qy, x1 - qx); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 28 * Math.cos(a - 0.5), y1 - 28 * Math.sin(a - 0.5)); g.lineTo(x1 - 28 * Math.cos(a + 0.5), y1 - 28 * Math.sin(a + 0.5)); g.fill();
    };
    flecha(cx + 160, 214, cx + 345, cy - 66, cx + 330, 220, TIZA);
    flecha(cx + 345, cy + 62, cx + 168, 596, cx + 330, 590, AZUL);
    flecha(cx - 160, 604, cx - 345, cy + 64, cx - 330, 600, NARA);
    flecha(cx - 345, cy - 62, cx - 160, 224, cx - 330, 222, AMAR);
    // garabatos de tiza
    g.strokeStyle = 'rgba(244,241,230,0.55)'; g.lineWidth = 4;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(40, 600 + k * 34); g.bezierCurveTo(90, 580 + k * 34, 140, 640 + k * 34, 200, 610 + k * 34); g.stroke(); }
    g.fillStyle = AMAR; g.font = `900 54px ${SERIF}`; g.fillText('$ $ $', 140, 680);
  });
}
function cifra() {
  return texturaPropia('junta:pizarra:cifra', null, [220, 150], (g, w, h) => {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = TIZA; g.font = `900 84px Nunito, ${SERIF}`; g.fillText('$5', w / 2, h / 2 + 2);
    g.strokeStyle = TIZA; g.lineWidth = 6; g.beginPath(); g.ellipse(w / 2, h / 2, 96, 60, -0.05, 0, 7); g.stroke();
  });
}
function aspa() {
  return texturaPropia('junta:pizarra:aspa', null, [260, 200], (g, w, h) => {
    g.strokeStyle = '#ffd27a'; g.lineWidth = 16; g.lineCap = 'round';
    g.beginPath(); g.moveTo(24, 26); g.quadraticCurveTo(w / 2, h / 2 - 10, w - 24, h - 26); g.moveTo(w - 24, 28); g.quadraticCurveTo(w / 2, h / 2 + 12, 24, h - 24); g.stroke();
  });
}

registrar('junta_pizarra', { mundo: 'comun', desc: 'Pizarra negra en caballete con «THE SYSTEM»: ciclo de cuatro etiquetas y anillo de flechas que gira solo; partes.bucle, partes.cifra («$5»), partes.tachon (escala 0,001: setScalar(1) para tachar).', op: { ancho: 1.7, alto: 1.15 } }, (o) => {
  const p = new Pieza('junta_pizarra');
  const mad = tex.madera({ color: '#a56a2c' });
  const W = o.ancho, H = o.alto, y0 = 0.6;
  // caballete: dos patas delanteras abiertas, una trasera, travesaños
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.07, 0.12 + y0 + H, 0.07], en: [s * (W / 2 + 0.02), 0, 0.03], gira: [0, 0, -s * 2], textura: mad });
    p.caja({ tam: [0.06, 1.6, 0.06], en: [s * (W / 2 - 0.2), 0, -0.55], gira: [20, 0, 0], textura: mad });
  }
  p.caja({ tam: [W + 0.2, 0.08, 0.1], en: [0, y0 - 0.08, 0.06], textura: mad });          // repisa de tiza
  p.caja({ tam: [W, 0.05, 0.05], en: [0, 0.25, -0.1], textura: mad });
  for (const [i, c] of ['#f4f1e6', '#f6d35a', '#8fd0f5'].entries()) p.caja({ tam: [0.1, 0.022, 0.03], en: [-0.3 + i * 0.16, y0 - 0.0, 0.1], color: c });
  p.caja({ tam: [W, H, 0.05], en: [0, y0, 0], color: '#a56a2c' });                          // marco
  p.plano({ tam: [W - 0.1, H - 0.1], en: [0, y0 + H / 2, 0.027], textura: tablero(), sombra: false });
  // anillo de flechas que gira
  const cyL = y0 + H - 0.05 - (410 / 736) * (H - 0.1);
  const b = p.parte('bucle', { en: [0, cyL - 0.0, 0.05] });
  const R = 0.17;
  const col = [AMAR, TIZA];
  for (let k = 0; k < 3; k++) {
    const a0 = k * 2.0944 + 0.1, a1 = a0 - 1.55, pts = [];
    for (let i = 0; i <= 8; i++) { const a = a0 + (a1 - a0) * i / 8; pts.push([Math.cos(a) * R, Math.sin(a) * R, 0]); }
    b.tubo({ puntos: pts, radio: 0.013, lados: 6, color: col[k % 2], sombra: false });
    b.cilindro({ radio: 0.045, radio2: 0, alto: 0.1, lados: 8, en: [Math.cos(a1) * R, Math.sin(a1) * R, 0], gira: [0, 0, (a1 * 180) / Math.PI + 180], centro: true, color: col[k % 2], sombra: false });
  }
  const ci = p.parte('cifra', { en: [W / 2 - 0.2, y0 + 0.15, 0.03] });
  ci.plano({ tam: [0.24, 0.165], en: [0, 0, 0], textura: cifra(), letrero: true, sombra: false });
  const ta = p.parte('tachon', { en: [W / 2 - 0.2, y0 + 0.15, 0.04] });
  ta.plano({ tam: [0.3, 0.23], en: [0, 0, 0], textura: aspa(), letrero: true, sombra: false });
  p.anima((t, g) => { if (g.userData.partes.bucle) g.userData.partes.bucle.rotation.z = -t * 0.9; });
  const g = p.fin();
  g.userData.partes.tachon.scale.setScalar(0.001);
  return g;
});
