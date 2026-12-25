// Pieza «londres_bandera»: asta que sale de la pared (z=0) hacia +Z con una Union Jack ondeando (1871). Origen en la pared.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function union() {
  return texturaPropia('londres:union', null, [512, 256], (g, w, h) => {
    g.fillStyle = '#1b3a9e'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff'; g.lineWidth = 52; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
    g.strokeStyle = '#d4202a'; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(w / 2 - 44, 0, 88, h); g.fillRect(0, h / 2 - 44, w, 88);
    g.fillStyle = '#d4202a'; g.fillRect(w / 2 - 26, 0, 52, h); g.fillRect(0, h / 2 - 26, w, 52);
  });
}

registrar('londres_bandera', { mundo: 'comun', desc: 'Asta inclinada que sale de una pared (z=0) con una Union Jack de 1,8 × 0,9 m que ondea.', op: { largo: 2.2, ancho: 1.8 } }, (o) => {
  const p = new Pieza('londres_bandera');
  p.tubo({ puntos: [[0, 0, 0.05], [0, 0.55, o.largo]], radio: 0.03, lados: 6, color: '#3a2a1c', curva: false });
  p.esfera({ radio: 0.06, en: [0, 0.55, o.largo], lados: 8, color: '#f2c230' });
  const t = union();
  const b = p.parte('tela', { en: [0, 0.22, o.largo * 0.52] });
  b.plano({ tam: [o.ancho, 0.9], gira: [0, 90, 0], en: [0, 0, 0], textura: t, dobleCara: true, letrero: true, sombra: false });
  p.anima((t, g) => { const q = g.userData.partes.tela; if (q) { q.rotation.y = Math.sin(t * 2.4) * 0.08; q.rotation.z = Math.sin(t * 1.7 + 1) * 0.03; } });
  return p.fin();
});
