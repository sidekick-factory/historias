// Plató fbi · escudo redondo «FBI» de pared (sello federal simplificado). Trasera en z = 0, origen en su centro.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texEscudo(o) {
  return texturaPropia('fbi_escudo:' + JSON.stringify(o), null, 512, (g, w) => {
    const c = w / 2;
    g.clearRect(0, 0, w, w);
    // aro dorado con el nombre
    g.fillStyle = o.oro; g.beginPath(); g.arc(c, c, c - 4, 0, 7); g.fill();
    g.strokeStyle = '#2a1a2e'; g.lineWidth = 8; g.beginPath(); g.arc(c, c, c - 8, 0, 7); g.stroke();
    g.fillStyle = o.color; g.beginPath(); g.arc(c, c, c * 0.7, 0, 7); g.fill();
    g.lineWidth = 6; g.beginPath(); g.arc(c, c, c * 0.7, 0, 7); g.stroke();
    // letras alrededor
    const texto = o.lema;
    g.font = '900 40px Nunito, sans-serif'; g.fillStyle = '#1b2350'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const n = texto.length, arco = Math.PI * 1.5;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 - arco / 2 + (i + 0.5) * (arco / n);
      g.save(); g.translate(c + Math.cos(a) * c * 0.85, c + Math.sin(a) * c * 0.85); g.rotate(a + Math.PI / 2);
      g.fillText(texto[i], 0, 0); g.restore();
    }
    // estrellas abajo
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + (i - 2) * 0.17;
      estrella(g, c + Math.cos(a) * c * 0.85, c + Math.sin(a) * c * 0.85, 13, '#1b2350');
    }
    // dentro: corona de estrellas, escudito de barras y «FBI»
    for (let i = 0; i < 13; i++) { const a = (i / 13) * Math.PI * 2; estrella(g, c + Math.cos(a) * c * 0.6, c + Math.sin(a) * c * 0.6, 11, '#ffffff'); }
    // escudito
    const sx = c, sy = c + c * 0.27, sw = c * 0.42, sh = c * 0.28;
    g.save(); g.beginPath(); g.moveTo(sx - sw / 2, sy - sh / 2); g.lineTo(sx + sw / 2, sy - sh / 2); g.lineTo(sx + sw / 2, sy + sh * 0.1);
    g.quadraticCurveTo(sx + sw / 2, sy + sh * 0.5, sx, sy + sh * 0.75); g.quadraticCurveTo(sx - sw / 2, sy + sh * 0.5, sx - sw / 2, sy + sh * 0.1); g.closePath();
    g.clip(); g.fillStyle = '#ffffff'; g.fillRect(sx - sw / 2, sy - sh / 2, sw, sh * 1.3);
    g.fillStyle = '#d62839'; for (let i = 0; i < 7; i += 2) g.fillRect(sx - sw / 2 + (i * sw) / 7, sy - sh / 2, sw / 7, sh * 1.3);
    g.fillStyle = '#1f3a93'; g.fillRect(sx - sw / 2, sy - sh / 2, sw, sh * 0.28);
    g.restore();
    g.strokeStyle = '#2a1a2e'; g.lineWidth = 4; g.stroke();
    // FBI
    g.font = `900 ${Math.round(c * 0.5)}px Nunito, sans-serif`;
    g.lineWidth = 12; g.strokeStyle = '#1b2350'; g.strokeText(o.texto, c, c - c * 0.12);
    g.fillStyle = o.oro; g.fillText(o.texto, c, c - c * 0.12);
  });
}
function estrella(g, x, y, r, col) {
  g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}

registrar('fbi_escudo', {
  mundo: 'comun',
  desc: 'Plató fbi: escudo redondo de pared con «FBI» en grande, aro dorado con el lema y escudito de barras. Trasera en z = 0, origen en su centro; mira a +Z.',
  op: { radio: 0.5, texto: 'FBI', lema: 'FEDERAL BUREAU OF INVESTIGATION', color: '#2456c8', oro: '#f2c230', marco: '#6e4a2c' },
}, (o) => {
  const p = new Pieza('fbi_escudo');
  const R = o.radio;
  p.cilindro({ radio: R * 1.06, alto: 0.05, lados: 32, en: [0, 0, 0.025], gira: [90, 0, 0], centro: true, color: o.marco });
  p.plano({ tam: [R * 2, R * 2], en: [0, 0, 0.056], textura: texEscudo(o), alfa: 0.5, funde: true });
  return p.fin();
});
