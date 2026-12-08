// Cartel de «SE BUSCA» de pared con la silueta del intruso encapuchado (espalda en z = 0, origen en el centro; mira a +Z).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const tex = (texto, sub) => texturaPropia('lab_buscado_' + texto + sub, null, [512, 740], (g, w, h) => {
  g.fillStyle = '#e6cf94'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#6b3d1b'; g.lineWidth = 12; g.strokeRect(18, 18, w - 36, h - 36);
  g.lineWidth = 4; g.strokeRect(36, 36, w - 72, h - 72);
  g.fillStyle = '#7a1d12'; g.font = '900 108px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(texto, w / 2, 120);
  g.fillStyle = '#c7ab6a'; g.fillRect(70, 200, w - 140, 330);
  g.strokeStyle = '#6b3d1b'; g.lineWidth = 6; g.strokeRect(70, 200, w - 140, 330);
  // silueta: capucha morada oscura, cara negra, gafas redondas
  g.fillStyle = '#4a2a85'; g.beginPath(); g.arc(w / 2, 360, 112, 0, 7); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 175, 530); g.quadraticCurveTo(w / 2 - 170, 430, w / 2 - 80, 440); g.lineTo(w / 2 + 80, 440); g.quadraticCurveTo(w / 2 + 170, 430, w / 2 + 175, 530); g.fill();
  g.fillStyle = '#120a22'; g.beginPath(); g.ellipse(w / 2, 372, 74, 84, 0, 0, 7); g.fill();
  g.strokeStyle = '#f2f2f2'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2 - 32, 368, 21, 0, 7); g.arc(w / 2 + 32, 368, 21, 0, 7); g.stroke();
  g.fillStyle = '#f2f2f2'; g.beginPath(); g.arc(w / 2 - 32, 368, 12, 0, 7); g.arc(w / 2 + 32, 368, 12, 0, 7); g.fill();
  g.fillStyle = '#c7ab6a'; g.font = '900 60px Nunito, sans-serif'; g.fillStyle = '#7a1d12'; g.fillText(sub, w / 2, 600);
  g.font = '900 38px Nunito, sans-serif'; g.fillStyle = '#4a2f12'; g.fillText('POR USO NO PAGADO', w / 2, 665);
});

registrar('lab_cartel_buscado', { mundo: 'comun', desc: 'Cartel «BUSCADO» de pared (0,9 × 1,3 m; trasera en z=0, origen en su centro) con la silueta del intruso encapuchado y «75 ¢».', op: { ancho: 0.9, texto: 'BUSCADO', sub: '75 ¢' } }, (o) => {
  const p = new Pieza('lab_cartel_buscado');
  const w = o.ancho, h = w * (740 / 512);
  p.plano({ tam: [w, h], en: [0, 0, 0.012], textura: tex(o.texto, o.sub), letrero: true, sombra: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.16, 0.05, 0.012], en: [sx * (w / 2 - 0.03), h / 2 - 0.02, 0.02], gira: [0, 0, sx * 35], centro: true, color: '#f2e6a8', sombra: false, tinta: false });
  return p.fin();
});
