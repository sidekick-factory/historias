// Placa de pared del FBI: tabla de madera con el sello y las letras «FBI» (cara que no recibe luz: siempre se lee).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function estrella(g, cx, cy, r, color) {
  g.fillStyle = color; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}

function texPlaca(fondo, oro) {
  return texturaPropia(`fbi_placa:${fondo}:${oro}`, null, [1024, 512], (g, w, h) => {
    g.fillStyle = oro; g.fillRect(0, 0, w, h);
    g.fillStyle = fondo; g.fillRect(14, 14, w - 28, h - 28);
    g.strokeStyle = oro; g.lineWidth = 5; g.strokeRect(34, 34, w - 68, h - 68);
    // sello
    const cx = 232, cy = 256;
    g.fillStyle = oro; g.beginPath(); g.arc(cx, cy, 178, 0, 7); g.fill();
    g.fillStyle = tono(fondo, 0.75); g.beginPath(); g.arc(cx, cy, 160, 0, 7); g.fill();
    g.fillStyle = oro; for (let i = 0; i < 13; i++) { const a = -Math.PI / 2 + (i / 13) * Math.PI * 2; estrella(g, cx + Math.cos(a) * 138, cy + Math.sin(a) * 138, 13, oro); }
    // escudo de barras
    g.fillStyle = '#f6f3ea'; g.beginPath(); g.moveTo(cx - 70, cy - 70); g.lineTo(cx + 70, cy - 70); g.lineTo(cx + 70, cy + 10); g.quadraticCurveTo(cx + 66, cy + 80, cx, cy + 104); g.quadraticCurveTo(cx - 66, cy + 80, cx - 70, cy + 10); g.closePath(); g.fill();
    g.save(); g.clip();
    g.fillStyle = '#d0283a'; for (let i = 0; i < 7; i++) g.fillRect(cx - 70 + i * 22, cy - 34, 11, 140);
    g.fillStyle = '#2456c8'; g.fillRect(cx - 70, cy - 70, 140, 36);
    g.restore();
    g.strokeStyle = oro; g.lineWidth = 6; g.stroke();
    estrella(g, cx, cy - 52, 15, '#ffffff');
    // letras
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 250px Nunito, sans-serif';
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillText('FBI', 700, 214);
    g.fillStyle = oro; g.fillText('FBI', 694, 206);
    g.font = '900 44px Nunito, sans-serif'; g.fillStyle = '#f6f3ea';
    g.fillText('FEDERAL BUREAU', 694, 368);
    g.fillText('OF INVESTIGATION', 694, 418);
  });
}

registrar('fbi_letrero', {
  mundo: 'actual',
  desc: 'Placa de pared del FBI (2 × 1 m): marco de madera, sello y letras «FBI». Trasera en z = 0, origen en su centro. Mira a +Z.',
  op: { ancho: 2, alto: 1, fondo: '#1f4fb8', oro: '#f2c230', madera: '#5b3420' },
}, (o) => {
  const p = new Pieza('fbi_letrero');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.14, H + 0.14, 0.05], en: [0, 0, 0.025], centro: true, color: o.madera });
  p.plano({ tam: [W, H], en: [0, 0, 0.052], textura: texPlaca(o.fondo, o.oro), letrero: true, sombra: false, funde: true });
  return p.fin();
});
