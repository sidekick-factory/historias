// Monitor GIGANTE del timador (1,6 × 1,0 m de pantalla) para poner SOBRE la mesa (y = tablero), mirando a +Z, con su
// teclado y su ratón delante. Cuatro caras de pantalla como partes (visibles o no):
//   partes.email1     DEAR FRIEND / I AM A PRINCE / $30,000,000 / SEND SMALL FEE / PLS SEND MONY!   (visible en reposo)
//   partes.email2     $90,000,000!!! / DEAD UNCLE / BOX OF GOLD / SEND FEE NOW                    (oculta)
//   partes.bandeja0   INBOX (0)                                                                     (oculta)
//   partes.respuesta  1 NEW REPLY! con corazón                                                      (oculta)
// La pantalla queda con su centro a `alto + 0.5` sobre el tablero y su cara en z = +0.035 respecto a la pieza.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito, sans-serif';
const W = 1600, H = 1000;

function rect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function corona(g, cx, cy, s, color = '#f2c230') {
  g.fillStyle = color; g.strokeStyle = '#7a5a00'; g.lineWidth = s * 0.08;
  g.beginPath(); g.moveTo(cx - s, cy + s * 0.55); g.lineTo(cx - s, cy - s * 0.55); g.lineTo(cx - s * 0.5, cy); g.lineTo(cx, cy - s * 0.85);
  g.lineTo(cx + s * 0.5, cy); g.lineTo(cx + s, cy - s * 0.55); g.lineTo(cx + s, cy + s * 0.55); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e23b3b'; for (const dx of [-0.5, 0, 0.5]) { g.beginPath(); g.arc(cx + dx * s, cy + s * 0.25, s * 0.13, 0, 7); g.fill(); }
}
function corazon(g, cx, cy, s, color = '#ff2d55') {
  g.fillStyle = color; g.strokeStyle = '#7a0a22'; g.lineWidth = s * 0.06;
  g.beginPath(); g.moveTo(cx, cy + s * 0.9);
  g.bezierCurveTo(cx - s * 1.3, cy + s * 0.05, cx - s * 0.9, cy - s * 0.95, cx, cy - s * 0.35);
  g.bezierCurveTo(cx + s * 0.9, cy - s * 0.95, cx + s * 1.3, cy + s * 0.05, cx, cy + s * 0.9);
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(cx - s * 0.45, cy - s * 0.3, s * 0.18, s * 0.11, -0.6, 0, 7); g.fill();
}
function texto(g, t, x, y, tam, color, align = 'center') {
  g.font = `900 ${tam}px ${F}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(t, x, y);
}
function cabecera(g, t, fondo = '#e0262b') {
  g.fillStyle = fondo; g.fillRect(0, 0, W, 150);
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 0, W, 60);
  // franjas de aviso
  for (let i = 0; i < 2; i++) { const x0 = i ? W - 170 : 20; for (let k = 0; k < 3; k++) { g.fillStyle = k % 2 ? '#1a1d33' : '#ffd23f'; g.fillRect(x0 + k * 50, 30, 50, 90); } }
  texto(g, t, W / 2, 80, 104, '#ffffff');
}
function papel(g, fondo = '#fbfbf6') {
  g.fillStyle = fondo; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#1a1d33'; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
}

const PINTA = {
  email1(g) {
    papel(g); cabecera(g, 'URGENT!!!');
    texto(g, 'DEAR FRIEND,', 110, 232, 92, '#1a1d33', 'left');
    texto(g, 'I AM A PRINCE', W / 2 - 60, 362, 118, '#1a1d33');
    corona(g, W / 2 + 470, 352, 78);
    texto(g, '$30,000,000', W / 2, 515, 178, '#1d9a3c');
    texto(g, 'SEND SMALL FEE', W / 2, 668, 104, '#1a1d33');
    // «PLS SEND MONY!» con MONY en rojo y el subrayado ondulado del corrector
    g.font = `900 112px ${F}`;
    const a = 'PLS SEND ', b = 'MONY', c = '!!';
    const wa = g.measureText(a).width, wb = g.measureText(b).width, wc = g.measureText(c).width;
    const x0 = W / 2 - (wa + wb + wc) / 2, y = 815;
    g.fillStyle = 'rgba(255,214,0,0.55)'; rect(g, x0 + wa - 14, y - 70, wb + 28, 140, 18); g.fill();
    texto(g, a, x0, y, 112, '#1a1d33', 'left');
    texto(g, b, x0 + wa, y, 112, '#e0262b', 'left');
    texto(g, c, x0 + wa + wb, y, 112, '#1a1d33', 'left');
    g.strokeStyle = '#e0262b'; g.lineWidth = 9; g.beginPath();
    for (let i = 0; i <= 24; i++) { const xx = x0 + wa + (wb * i) / 24, yy = y + 62 + (i % 2 ? 10 : -10); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
    g.stroke();
    texto(g, 'P.S. 100% REAL PRINCE', W / 2, 930, 54, '#7a7f96');
  },
  email2(g) {
    papel(g, '#fff8e6'); cabecera(g, 'URGENT!!! URGENT!!!');
    texto(g, '$90,000,000!!!', W / 2, 300, 196, '#1d9a3c');
    g.strokeStyle = '#1d9a3c'; g.lineWidth = 10; g.beginPath(); g.moveTo(140, 405); g.lineTo(W - 140, 405); g.stroke();
    texto(g, 'DEAD UNCLE', W / 2, 490, 120, '#1a1d33');
    // cofre de oro
    const bx = 1270, by = 640;
    g.fillStyle = '#9a6535'; g.strokeStyle = '#3a2210'; g.lineWidth = 8; rect(g, bx - 95, by - 30, 190, 105, 10); g.fill(); g.stroke();
    g.fillStyle = '#f2c230'; g.beginPath(); g.ellipse(bx, by - 30, 95, 45, 0, Math.PI, 0); g.fill(); g.stroke();
    g.fillStyle = '#f2c230'; g.fillRect(bx - 18, by - 10, 36, 40);
    texto(g, 'BOX OF GOLD', W / 2 - 110, 640, 120, '#c98a00');
    g.fillStyle = '#e0262b'; rect(g, 260, 760, W - 520, 170, 40); g.fill();
    g.strokeStyle = '#7a0a10'; g.lineWidth = 10; g.stroke();
    texto(g, 'SEND FEE NOW', W / 2, 848, 124, '#ffffff');
  },
  bandeja0(g) {
    g.fillStyle = '#e9edf5'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3a5fc8'; g.fillRect(0, 0, W, 150);
    texto(g, 'MAIL', 80, 78, 80, '#ffffff', 'left');
    // filas vacías
    for (let i = 0; i < 3; i++) { g.fillStyle = '#d6dcea'; rect(g, 90, 640 + i * 105, W - 180, 80, 14); g.fill(); }
    texto(g, 'INBOX (0)', W / 2, 340, 210, '#1a1d33');
    texto(g, 'NO NEW MESSAGES', W / 2, 520, 86, '#7a7f96');
    g.strokeStyle = '#1a1d33'; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
  },
  respuesta(g) {
    g.fillStyle = '#fff4c2'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1d9a3c'; g.fillRect(0, 0, W, 150);
    texto(g, 'INBOX (1)', W / 2, 80, 100, '#ffffff');
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; g.strokeStyle = 'rgba(255,180,0,0.55)'; g.lineWidth = 26; g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 170, 420 + Math.sin(a) * 170); g.lineTo(W / 2 + Math.cos(a) * 300, 420 + Math.sin(a) * 300); g.stroke(); }
    corazon(g, W / 2, 400, 150);
    texto(g, '1 NEW REPLY!', W / 2, 700, 190, '#e0262b');
    g.fillStyle = '#ffffff'; rect(g, 180, 820, W - 360, 120, 24); g.fill(); g.strokeStyle = '#1a1d33'; g.lineWidth = 8; g.stroke();
    texto(g, 'RE: I AM A PRINCE', W / 2, 882, 74, '#1a1d33');
    g.strokeStyle = '#1a1d33'; g.lineWidth = 14; g.strokeRect(7, 7, W - 14, H - 14);
  },
};

registrar('cuarto-pantalla', {
  mundo: 'comun',
  desc: 'Monitor gigante de 1,6 × 1,0 m sobre la mesa con teclado: partes email1 (visible), email2, bandeja0, respuesta.',
  op: { ancho: 1.6, alto: 1.0, pie: 0.22, color: '#22242e', luz: true, colorLuz: '#8ff0ea', fuerza: 1.6, brillo: 1.12 },
}, (o) => {
  const p = new Pieza('cuarto-pantalla');
  const w = o.ancho, h = o.alto, cy = o.pie + h / 2 + 0.04;
  // pie y peana
  p.caja({ tam: [0.5, 0.03, 0.3], en: [0, 0, -0.05], color: o.color });
  p.caja({ tam: [0.12, o.pie + 0.1, 0.06], en: [0, 0.03, -0.1], color: '#3a3d4a' });
  // marco
  p.caja({ tam: [w + 0.1, h + 0.1, 0.07], en: [0, cy, 0], centro: true, color: o.color });
  p.caja({ tam: [w * 0.8, h * 0.8, 0.12], en: [0, cy, -0.09], centro: true, color: '#2e3140' });
  p.cilindro({ radio: 0.012, alto: 0.01, centro: true, gira: [90, 0, 0], en: [0, cy + h / 2 + 0.025, 0.036], color: '#111318', lados: 8 });
  p.cilindro({ radio: 0.014, alto: 0.01, centro: true, gira: [90, 0, 0], en: [w / 2 - 0.02, cy - h / 2 - 0.028, 0.036], emite: '#49ffa1', fuerza: 2, lados: 8, sombra: false });
  // pósits pegados al marco
  const posit = [['#ffe14d', -w / 2 - 0.02, cy + h / 2 - 0.05, 8], ['#ff8fc8', w / 2 + 0.03, cy + h / 2 - 0.12, -10], ['#7fe0ff', w / 2 + 0.02, cy - 0.15, 6]];
  for (const [c, x, y, r] of posit) p.caja({ tam: [0.13, 0.13, 0.006], en: [x, y, 0.04], centro: true, gira: [0, 0, r], color: c });
  // las cuatro caras
  const caras = {};
  for (const nombre of Object.keys(PINTA)) {
    const t = texturaPropia('cuarto-pantalla-' + nombre, null, [W, H], (g) => PINTA[nombre](g));
    const parte = p.parte(nombre, { en: [0, cy, 0.037] });
    parte.plano({ tam: [w, h], en: [0, 0, 0], textura: t, emite: true, fuerza: o.brillo, sombra: false });
    caras[nombre] = parte;
  }
  // teclado y ratón
  const kz = 0.42;
  p.caja({ tam: [0.82, 0.035, 0.26], en: [0, 0, kz], gira: [3, 0, 0], color: '#d9dce4' });
  for (let f = 0; f < 4; f++) p.caja({ tam: [0.74, 0.012, 0.04], en: [0, 0.035, kz - 0.09 + f * 0.058], gira: [3, 0, 0], color: '#f6f6f8', funde: true });
  p.caja({ tam: [0.36, 0.012, 0.04], en: [0, 0.035, kz + 0.11], color: '#f6f6f8', funde: true });
  p.esfera({ radio: 0.05, achata: 0.5, lados: 12, en: [0.56, 0.02, kz + 0.02], escala: [0.8, 1, 1.3], color: '#f0f0f4' });
  if (o.luz) p.luz({ en: [0, cy + 0.1, 1.5], color: o.colorLuz, fuerza: o.fuerza, alcance: 5.5 });
  const g = p.fin();
  const partes = g.userData.partes;
  for (const n of ['email2', 'bandeja0', 'respuesta']) partes[n].visible = false;
  return g;
});
