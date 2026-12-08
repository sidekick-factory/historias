// Nevera de los años cincuenta (plató cocina): esquinas de arriba redondeadas, dos puertas con asas cromadas,
// imanes y un dibujo infantil pegado. Mira a +Z; 0,76 × 1,75 m.
//   ['cocina-nevera', { en: [x, 0, zPared + 0.36], id: 'nevera' }]
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const dibujo = () => texturaPropia('cocina-dibujo-nino', null, [256, 320], (g, w, h) => {
  g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7fd0ff'; g.fillRect(0, 0, w, h * 0.62);
  g.fillStyle = '#5cc24a'; g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(w * 0.78, h * 0.18, 30, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#ffb000'; g.lineWidth = 6; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.beginPath(); g.moveTo(w * 0.78 + Math.cos(a) * 38, h * 0.18 + Math.sin(a) * 38); g.lineTo(w * 0.78 + Math.cos(a) * 54, h * 0.18 + Math.sin(a) * 54); g.stroke(); }
  g.fillStyle = '#e23b3b'; g.fillRect(w * 0.18, h * 0.42, w * 0.4, h * 0.26);
  g.fillStyle = '#8a4b2a'; g.beginPath(); g.moveTo(w * 0.12, h * 0.43); g.lineTo(w * 0.38, h * 0.26); g.lineTo(w * 0.64, h * 0.43); g.fill();
  g.fillStyle = '#ffd23f'; g.fillRect(w * 0.3, h * 0.52, w * 0.1, h * 0.16);
  g.strokeStyle = '#2a1a2e'; g.lineWidth = 5;
  for (const [x, hh] of [[0.72, 0.22], [0.86, 0.16]]) { const cx = w * x, y0 = h * 0.86; g.beginPath(); g.arc(cx, y0 - h * hh, 12, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(cx, y0 - h * hh + 12); g.lineTo(cx, y0 - 20); g.moveTo(cx - 14, y0); g.lineTo(cx, y0 - 20); g.lineTo(cx + 14, y0); g.moveTo(cx - 16, y0 - h * hh + 34); g.lineTo(cx + 16, y0 - h * hh + 34); g.stroke(); }
});

registrar('cocina-nevera', { mundo: 'comun', desc: 'Nevera retro de 0,76 × 1,75 m (0,7 de fondo) con dos puertas, asas cromadas, imanes y un dibujo. Mira a +Z.', op: { ancho: 0.76, alto: 1.75, fondo: 0.7, color: '#c4f0dc', dibujo: true } }, (o) => {
  const p = new Pieza('cocina-nevera');
  const W = o.ancho, H = o.alto, D = o.fondo, r = 0.14, y0 = 0.06;
  // ordena el contorno: abajo izq → abajo der → arco der → arco izq
  const cont = [[-W / 2, y0], [W / 2, y0]];
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); cont.push([W / 2 - r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  for (let i = 0; i <= 6; i++) { const a = Math.PI / 2 + (i / 6) * (Math.PI / 2); cont.push([-W / 2 + r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
  p.extrusion({ forma: cont, fondo: D, bisel: 0.015, color: o.color });
  for (const sx of [-1, 1]) p.caja({ tam: [0.08, y0, 0.08], en: [sx * (W / 2 - 0.08), 0, D / 2 - 0.08], color: '#3a3d4a' });
  // junta entre puertas, asas, placa
  const zf = D / 2 + 0.016;
  p.caja({ tam: [W - 0.02, 0.018, 0.01], en: [0, H * 0.7, zf], color: '#5d6578', tinta: false });
  const xa = W / 2 - 0.1;
  p.tubo({ puntos: [[xa, H * 0.74, zf], [xa, H * 0.75, zf + 0.05], [xa, H * 0.88, zf + 0.05], [xa, H * 0.89, zf]], radio: 0.016, curva: false, color: '#dfe4ec' });
  p.tubo({ puntos: [[xa, H * 0.42, zf], [xa, H * 0.43, zf + 0.05], [xa, H * 0.64, zf + 0.05], [xa, H * 0.65, zf]], radio: 0.016, curva: false, color: '#dfe4ec' });
  p.caja({ tam: [0.2, 0.05, 0.01], en: [-0.12, H * 0.66, zf], color: '#dfe4ec' });
  if (o.dibujo) {
    p.plano({ tam: [0.28, 0.35], en: [-0.12, H * 0.43, zf + 0.004], gira: [0, 0, -4], textura: dibujo(), letrero: true });
    for (const [x, y, c] of [[-0.25, 0.92, '#e23b3b'], [0.01, 0.91, '#2a7de1'], [-0.2, 1.5, '#ffd23f'], [0.12, 1.43, '#2fb35a'], [0.05, 1.6, '#ff8a3d']])
      p.cilindro({ radio: 0.025, alto: 0.018, lados: 10, en: [x, y, zf + 0.008], gira: [90, 0, 0], centro: true, color: c });
  }
  return p.fin();
});
