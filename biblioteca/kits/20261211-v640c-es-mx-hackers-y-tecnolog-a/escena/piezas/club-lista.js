// Atril de portero con una lista de invitados en un portapapeles grande; en una línea, «ME» escrito a mano con bolígrafo.
// Base en y=0 y z=0 (el pie). El centro del portapapeles queda a 1,2 m de altura (marca `lista`). Mira a +Z.
//   partes: tablero (portapapeles; pivota en su centro), me (ancla vacía sobre las letras «ME»).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const PW = 512, PH = 700;

function pluma(g, trazos, ox, oy, sx, sy, r) {
  g.strokeStyle = '#1536d6'; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let pasada = 0; pasada < 2; pasada++) {
    g.lineWidth = 11 - pasada * 3; g.globalAlpha = pasada ? 0.9 : 1;
    for (const tr of trazos) {
      g.beginPath();
      tr.forEach(([x, y], i) => { const px = ox + x * sx + (pasada ? r.entre(-1.5, 1.5) : 0), py = oy + y * sy + (pasada ? r.entre(-1.5, 1.5) : 0); i ? g.lineTo(px, py) : g.moveTo(px, py); });
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

function texLista(nombres) {
  return texturaPropia('club_lista_' + nombres.join('|').length, null, [PW, PH], (g, w, h, r) => {
    g.fillStyle = '#f7f1dc'; g.fillRect(0, 0, w, h);
    // renglones
    g.strokeStyle = 'rgba(70,90,160,0.35)'; g.lineWidth = 3;
    for (let y = 150; y < h - 30; y += 74) { g.beginPath(); g.moveTo(24, y); g.lineTo(w - 24, y); g.stroke(); }
    g.fillStyle = '#9a1b2f'; g.fillRect(70, 0, 4, h);
    g.fillStyle = '#242436'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 64px Nunito, sans-serif'; g.fillText('GUEST LIST', w / 2 + 10, 66);
    g.fillRect(100, 108, w - 150, 6);
    g.textAlign = 'left'; g.font = '800 44px Nunito, sans-serif';
    const filas = [0, 1, 2, 3, null, 4, 5];
    filas.forEach((n, i) => {
      const y = 186 + i * 74 - 12;
      if (n === null) return;
      g.fillStyle = '#383a50'; g.fillText(nombres[n], 112, y);
      g.strokeStyle = '#2a8f4a'; g.lineWidth = 6; g.lineCap = 'round';   // visto bueno
      g.beginPath(); g.moveTo(w - 100, y - 4); g.lineTo(w - 82, y + 12); g.lineTo(w - 52, y - 24); g.stroke();
    });
    // «ME» a mano con bolígrafo, en la fila vacía (la 5ª): fila central
    const yMe = 186 + 4 * 74 - 12;
    const M = [[[0, 70], [8, 0], [34, 52], [60, 0], [68, 70]]];
    const E = [[[132, 6], [92, 4], [88, 30], [124, 34]], [[124, 34], [92, 38], [90, 70], [134, 68]]];
    pluma(g, [...M, ...E], 118, 450, 1.75, 0.98, r);
    g.strokeStyle = '#1536d6'; g.lineWidth = 6; g.beginPath(); g.moveTo(112, 517); g.quadraticCurveTo(230, 526, 360, 513); g.stroke();
  }, 5);
}

registrar('club_lista', {
  mundo: 'actual',
  desc: 'Atril de portero (1,15 m) con portapapeles grande a 1,2 m: lista de invitados con «ME» escrito a mano con bolígrafo en una línea. partes: tablero, me.',
  op: { nombres: ['J. MORGAN', 'A. PATEL', 'L. ROSSI', 'K. NOVAK', 'D. FISCHER', 'S. TANAKA'], lampara: true },
}, (o) => {
  const p = new Pieza('club_lista');
  // pie y base (el pie queda 0,32 m por delante del portapapeles: el portero se pone detrás)
  p.cilindro({ radio: 0.26, radio2: 0.22, alto: 0.06, en: [0, 0, 0.32], lados: 20, color: '#2a2d3a' });
  p.cilindro({ radio: 0.04, alto: 0.78, en: [0, 0.05, 0.32], lados: 10, color: '#e3b33d' });
  p.esfera({ radio: 0.065, en: [0, 0.86, 0.32], lados: 10, color: '#e3b33d' });
  p.caja({ tam: [0.1, 0.06, 0.34], en: [0, 0.82, 0.16], color: '#e3b33d' });
  // tablero: portapapeles inclinado hacia atrás
  const t = p.parte('tablero', { en: [0, 1.2, 0], gira: [-18, 0, 0] });
  t.caja({ tam: [0.66, 0.84, 0.035], centro: true, color: '#7a4a2a' });
  t.plano({ tam: [0.56, 0.7], en: [0, -0.03, 0.0215], textura: texLista(o.nombres), letrero: true, tinta: false });
  t.caja({ tam: [0.26, 0.09, 0.05], en: [0, 0.385, 0.02], centro: true, color: '#c9ced8' });
  t.caja({ tam: [0.12, 0.05, 0.06], en: [0, 0.41, 0.02], centro: true, color: '#9aa3b2' });
  // bolígrafo atado
  t.cilindro({ radio: 0.011, alto: 0.3, en: [0.33, -0.02, 0.025], gira: [0, 0, 8], lados: 6, color: '#2a46d6' });
  t.parte('me', { en: [-0.02, -0.175, 0.03] });   // ancla (vacía) sobre las letras «ME»: ahí van los `brillos`
  if (o.lampara) {
    p.tubo({ puntos: [[0.34, 0.0, 0.34], [0.38, 0.5, 0.34], [0.34, 0.95, 0.3]], radio: 0.012, lados: 6, color: '#2a2d3a' });
    p.cilindro({ radio: 0.07, radio2: 0.03, alto: 0.08, en: [0.34, 1.0, 0.3], lados: 10, gira: [-40, 0, 0], color: '#2a2d3a' });
    p.esfera({ radio: 0.03, en: [0.34, 0.98, 0.34], lados: 8, emite: '#ffe2a8', fuerza: 2.2, tinta: false });
    p.luz({ en: [0.2, 1.3, 0.7], color: '#ffe2a8', fuerza: 1.0, alcance: 2.4 });
  }
  return p.fin();
});
