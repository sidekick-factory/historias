// Escudo «FBI» de pared: sello dorado con escudo azul y letras grandes. Trasera en z = 0, origen en el centro.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';

function texSello() {
  return texturaPropia('fbi:sello', null, [512, 512], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const c = w / 2;
    g.fillStyle = '#f6c32c'; g.beginPath(); g.arc(c, c, 250, 0, 7); g.fill();
    g.fillStyle = '#a5741a'; g.beginPath(); g.arc(c, c, 232, 0, 7); g.fill();
    g.fillStyle = '#12286e'; g.beginPath(); g.arc(c, c, 218, 0, 7); g.fill();
    g.strokeStyle = '#f6c32c'; g.lineWidth = 6; g.beginPath(); g.arc(c, c, 196, 0, 7); g.stroke();
    // letras alrededor (rótulo oficial en arco)
    g.fillStyle = '#ffe9a0'; g.font = '900 34px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const arco = (txt, r, a0, a1, giro) => { for (let i = 0; i < txt.length; i++) { const a = a0 + (a1 - a0) * (i / (txt.length - 1)); g.save(); g.translate(c + Math.cos(a) * r, c + Math.sin(a) * r); g.rotate(a + giro); g.fillText(txt[i], 0, 0); g.restore(); } };
    arco('FEDERAL BUREAU', 172, Math.PI * 1.12, Math.PI * 1.88, Math.PI / 2);
    arco('OF INVESTIGATION', 172, Math.PI * 0.86, Math.PI * 0.14, -Math.PI / 2);
    // escudo
    g.fillStyle = '#f6f3ea'; g.beginPath(); g.moveTo(c - 112, c - 100); g.lineTo(c + 112, c - 100); g.lineTo(c + 112, c + 20); g.quadraticCurveTo(c + 100, c + 100, c, c + 130); g.quadraticCurveTo(c - 100, c + 100, c - 112, c + 20); g.closePath(); g.fill();
    g.fillStyle = '#d62f2f'; for (let i = 0; i < 4; i++) g.fillRect(c - 100 + i * 50, c - 88, 25, 150);
    g.save(); g.beginPath(); g.moveTo(c - 100, c - 88); g.lineTo(c + 100, c - 88); g.lineTo(c + 100, c + 22); g.quadraticCurveTo(c + 90, c + 90, c, c + 116); g.quadraticCurveTo(c - 90, c + 90, c - 100, c + 22); g.closePath(); g.clip();
    g.fillStyle = '#f6f3ea'; g.fillRect(c - 100, c - 88, 200, 150); g.fillStyle = '#d62f2f'; for (let i = 0; i < 4; i++) g.fillRect(c - 100 + i * 50, c - 20, 25, 150);
    g.fillStyle = '#12286e'; g.fillRect(c - 100, c - 88, 200, 68); g.restore();
    g.fillStyle = '#f6c32c'; g.font = '900 78px Nunito, sans-serif'; g.fillText('FBI', c, c - 52);
    g.strokeStyle = '#a5741a'; g.lineWidth = 3; g.strokeText('FBI', c, c - 52);
  });
}

registrar('fbi_escudo', { mundo: 'comun', desc: 'Escudo «FBI» de pared (sello dorado de 1,2 m). Trasera en z=0, origen en su centro.', op: { radio: 0.6 } }, (o) => {
  const p = new Pieza('fbi_escudo');
  const R = o.radio;
  p.cilindro({ radio: R * 1.02, alto: 0.06, lados: 28, en: [0, 0, 0.03], gira: [90, 0, 0], centro: true, color: '#a5741a' });
  p.plano({ tam: [R * 2, R * 2], en: [0, 0, 0.072], textura: texSello(), alfa: 0.5, letrero: true, funde: true, sombra: false });
  return p.fin();
});
