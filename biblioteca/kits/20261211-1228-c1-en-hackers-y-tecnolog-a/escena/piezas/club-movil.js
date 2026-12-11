// Móvil gigante sobre un pedestal (1,6 m de móvil + 0,25 de peana). Pantalla con dos caras que se muestran/ocultan.
//   partes: cara_calling (visible: «CALLING…» + NATHAN), cara_group (oculta: «GROUP CALL» + tres caritas),
//           boton_add (pastilla verde «+ ADD», visible junto a cara_calling; se puede encoger para «pulsarla»),
//           pantalla (el grupo que contiene las dos caras), peana.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 0.86, H = 1.6, F = 0.12;          // cuerpo del móvil
const SW = 0.76, SH = 1.44;                 // pantalla
const PX = 512, PY = Math.round(512 * SH / SW);
const K = SW / PX;                          // metros por píxel
const BASE = 0.25;                          // altura de la peana

function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

function fondo(g, w, h, a, b) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,0.8)'; rr(g, 30, 22, 54, 16, 8); g.fill();          // barra de estado
  g.fillStyle = 'rgba(255,255,255,0.8)'; rr(g, w - 100, 22, 70, 16, 8); g.fill();
}

function texCalling() {
  return texturaPropia('club_movil_calling', null, [PX, PY], (g, w, h) => {
    fondo(g, w, h, '#2a2f8f', '#0e1040');
    g.fillStyle = '#3bb54a'; g.beginPath(); g.arc(256, 230, 105, 0, 7); g.fill();
    g.lineWidth = 10; g.strokeStyle = '#a9f5b3'; g.stroke();
    g.fillStyle = '#ffffff'; g.font = '900 150px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('N', 256, 238);
    g.font = '900 62px Nunito, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('NATHAN', 256, 400);
    g.font = '900 84px Nunito, sans-serif'; g.fillStyle = '#7ee8ff'; g.fillText('CALLING…', 256, 500);
    // tres botones redondos (mute, teclado, altavoz)
    for (let i = 0; i < 3; i++) {
      const x = 96 + i * 160;
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.arc(x, 640, 52, 0, 7); g.fill();
      g.strokeStyle = '#e6ecff'; g.lineWidth = 9; g.lineCap = 'round';
      if (i === 0) { rr(g, x - 10, 618, 20, 32, 10); g.stroke(); g.beginPath(); g.arc(x, 640, 24, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); }
      if (i === 1) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { g.fillStyle = '#e6ecff'; g.beginPath(); g.arc(x - 20 + a * 20, 620 + b * 20, 5.5, 0, 7); g.fill(); } }
      if (i === 2) { g.beginPath(); g.moveTo(x - 24, 628); g.lineTo(x - 10, 628); g.lineTo(x + 6, 614); g.lineTo(x + 6, 666); g.lineTo(x - 10, 652); g.lineTo(x - 24, 652); g.closePath(); g.fillStyle = '#e6ecff'; g.fill(); g.beginPath(); g.arc(x + 8, 640, 20, -0.9, 0.9); g.stroke(); }
    }
    // colgar
    g.fillStyle = '#ee3b3b'; g.beginPath(); g.arc(256, 905, 52, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(226, 911); g.quadraticCurveTo(256, 886, 286, 911); g.stroke();
  });
}

function carita(g, x, y, r, color, boca) {
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.stroke();
  g.fillStyle = '#1a1230';
  g.beginPath(); g.ellipse(x - r * 0.34, y - r * 0.16, r * 0.1, r * 0.15, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(x + r * 0.34, y - r * 0.16, r * 0.1, r * 0.15, 0, 0, 7); g.fill();
  g.strokeStyle = '#1a1230'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath();
  if (boca === 'risa') { g.moveTo(x - r * 0.45, y + r * 0.22); g.quadraticCurveTo(x, y + r * 0.78, x + r * 0.45, y + r * 0.22); g.closePath(); g.fillStyle = '#1a1230'; g.fill(); }
  else { g.arc(x, y + r * 0.05, r * 0.46, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
}

function texGroup() {
  return texturaPropia('club_movil_group', null, [PX, PY], (g, w, h) => {
    fondo(g, w, h, '#7a1fa8', '#240a4a');
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 96px Nunito, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('GROUP', 256, 150);
    g.fillStyle = '#ff7ad1'; g.fillText('CALL', 256, 252);
    // tres caritas: Grant (naranja), Eli (azul), Nathan (verde)
    carita(g, 256, 440, 82, '#ff7a1a', 'risa');
    carita(g, 130, 600, 82, '#3d7fd9', 'sonrisa');
    carita(g, 382, 600, 82, '#3bb54a', 'sonrisa');
    g.fillStyle = 'rgba(255,255,255,0.22)'; rr(g, 70, 740, 372, 70, 35); g.fill();
    g.font = '900 44px Nunito, sans-serif'; g.fillStyle = '#9dffb9'; g.fillText('● 3 ON THE CALL', 256, 776);
    g.fillStyle = '#ee3b3b'; g.beginPath(); g.arc(256, 905, 52, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(226, 911); g.quadraticCurveTo(256, 886, 286, 911); g.stroke();
  });
}

function texAdd() {
  return texturaPropia('club_movil_add', null, [360, 130], (g, w, h) => {
    g.fillStyle = '#18c25a'; rr(g, 6, 6, w - 12, h - 12, 56); g.fill();
    g.lineWidth = 8; g.strokeStyle = '#c8ffd9'; g.stroke();
    g.fillStyle = '#ffffff'; g.font = '900 78px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+ ADD', w / 2, h / 2 + 4);
  });
}

function redondo(w, h, r, n = 6) {
  const pts = [];
  for (const [cx, cy, a0] of [[w / 2 - r, h - r, 0], [-w / 2 + r, h - r, 90], [-w / 2 + r, r, 180], [w / 2 - r, r, 270]])
    for (let i = 0; i <= n; i++) { const a = ((a0 + (i / n) * 90) * Math.PI) / 180; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return pts;
}

registrar('club_movil', {
  mundo: 'actual',
  desc: 'Móvil gigante de 1,6 m sobre peana (0,25). Pantalla hacia +Z. partes: cara_calling (visible), cara_group (oculta), boton_add, pantalla.',
  op: { color: '#232634', luz: true },
}, (o) => {
  const p = new Pieza('club_movil');
  // peana: dos escalones y un aro de neón
  p.cilindro({ radio: 0.66, alto: 0.1, lados: 28, color: '#3a2a6e' });
  p.cilindro({ radio: 0.58, alto: 0.15, en: [0, 0.1, 0], lados: 28, color: '#5b3fa8' });
  p.cilindro({ radio: 0.664, alto: 0.03, en: [0, 0.035, 0], lados: 28, emite: '#ff3fb0', fuerza: 2.2, tinta: false, funde: true });
  p.cilindro({ radio: 0.585, alto: 0.02, en: [0, 0.248, 0], lados: 28, color: '#f2c230', funde: true });
  // cuerpo del móvil
  p.extrusion({ forma: redondo(W, H, 0.12).map(([x, y]) => [x, y]), fondo: F, bisel: 0.014, color: o.color, en: [0, BASE, 0] });
  // marco interior y pantalla
  p.caja({ tam: [SW + 0.04, SH + 0.04, 0.004], en: [0, BASE + H / 2, F / 2 + 0.013], centro: true, color: '#06070d', funde: true });
  // botones laterales y altavoz / cámara
  p.caja({ tam: [0.02, 0.2, 0.05], en: [W / 2 + 0.008, BASE + 1.1, 0], color: '#1a1c28' });
  p.caja({ tam: [0.02, 0.1, 0.05], en: [-W / 2 - 0.008, BASE + 1.15, 0], color: '#1a1c28' });
  p.caja({ tam: [0.02, 0.1, 0.05], en: [-W / 2 - 0.008, BASE + 0.95, 0], color: '#1a1c28' });
  p.caja({ tam: [0.22, 0.025, 0.01], en: [0, BASE + H - 0.028, F / 2 + 0.018], color: '#0c0c12', funde: true });
  p.cilindro({ radio: 0.016, alto: 0.01, en: [0.18, BASE + H - 0.03, F / 2 + 0.014], gira: [90, 0, 0], color: '#3a4a8a', lados: 10, funde: true });

  const yc = BASE + H / 2;
  const z = F / 2 + 0.019;
  const pant = p.parte('pantalla', { en: [0, yc, z] });
  const c1 = pant.parte('cara_calling', { en: [0, 0, 0] });
  c1.plano({ tam: [SW, SH], textura: texCalling(), emite: true, fuerza: 1.7 });
  const c2 = pant.parte('cara_group', { en: [0, 0, 0.001] });
  c2.plano({ tam: [SW, SH], textura: texGroup(), emite: true, fuerza: 1.7 });
  // botón «+ ADD»: centro en (256, 790) px de la pantalla
  const by = (PY / 2 - 770) * K;
  const b = pant.parte('boton_add', { en: [0, by, 0.003] });
  b.plano({ tam: [360 * K, 130 * K], textura: texAdd(), emite: true, fuerza: 1.9, alfa: 0.5 });

  if (o.luz) p.luz({ en: [0, BASE + H * 0.62, 1.1], color: '#8fb8ff', fuerza: 1.3, alcance: 4.5 });
  const g = p.fin();
  g.userData.partes.cara_group.visible = false;
  return g;
});
