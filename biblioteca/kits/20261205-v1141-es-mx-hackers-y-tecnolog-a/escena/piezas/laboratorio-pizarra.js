// Pizarra blanca del kit con «MISSILE SHIELD» y un cohete dibujado con rotulador.
import { Pieza, texturaPropia, registrar, hacer } from '../motor/src/motor.js';

function texCohete(titulo) {
  return texturaPropia('lab-cohete:' + titulo, null, [640, 384], (g, w, h) => {
    g.fillStyle = '#fbfbf6'; g.fillRect(0, 0, w, h);
    g.lineCap = 'round'; g.lineJoin = 'round';
    // título
    g.fillStyle = '#1f4fbf'; g.textAlign = 'left'; g.textBaseline = 'middle';
    let tam = 70; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(titulo).width > w - 60 && tam > 20) { tam -= 3; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillText(titulo, 30, 56);
    g.strokeStyle = '#1f4fbf'; g.lineWidth = 6; g.beginPath(); g.moveTo(30, 98); g.lineTo(30 + g.measureText(titulo).width, 98); g.stroke();
    // la Tierra con su escudo
    g.strokeStyle = '#2aa84a'; g.lineWidth = 7; g.beginPath(); g.arc(130, 300, 62, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(85, 280); g.quadraticCurveTo(120, 262, 150, 290); g.moveTo(110, 330); g.quadraticCurveTo(140, 318, 170, 336); g.stroke();
    g.strokeStyle = '#1f4fbf'; g.setLineDash([16, 12]); g.lineWidth = 6; g.beginPath(); g.arc(130, 300, 110, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.setLineDash([]);
    // trayectoria
    g.strokeStyle = '#23324f'; g.lineWidth = 5; g.setLineDash([12, 12]); g.beginPath(); g.moveTo(260, 330); g.quadraticCurveTo(380, 140, 470, 200); g.stroke(); g.setLineDash([]);
    // cohete
    g.save(); g.translate(520, 245); g.rotate(0.55);
    g.strokeStyle = '#e02424'; g.fillStyle = 'rgba(224,36,36,0.18)'; g.lineWidth = 8;
    g.beginPath(); g.moveTo(0, -95); g.quadraticCurveTo(34, -50, 30, 40); g.lineTo(-30, 40); g.quadraticCurveTo(-34, -50, 0, -95); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-30, 10); g.lineTo(-58, 62); g.lineTo(-28, 48); g.moveTo(30, 10); g.lineTo(58, 62); g.lineTo(28, 48); g.stroke();
    g.beginPath(); g.arc(0, -30, 13, 0, 7); g.stroke();
    g.strokeStyle = '#ff9f1a'; g.beginPath(); g.moveTo(-16, 52); g.lineTo(0, 92); g.lineTo(16, 52); g.stroke();
    g.restore();
    g.fillStyle = '#e02424'; g.font = '900 40px Nunito, sans-serif'; g.fillText('SDI', 270, 160);
  });
}

registrar('laboratorio_pizarra', {
  mundo: 'actual',
  desc: 'La `pizarra` del kit (1,8 × 1,1 m, con pie y ruedas) con el `texto` de título, la Tierra con su escudo y un cohete dibujados. Mira a +Z.',
  op: { texto: 'MISSILE SHIELD', ancho: 1.8, alto: 1.1 },
}, (o) => {
  const p = new Pieza('laboratorio_pizarra');
  p.pon(hacer('pizarra', { ancho: o.ancho, alto: o.alto, pie: true, texto: ' ' }));
  p.plano({ tam: [o.ancho - 0.1, o.alto - 0.1], en: [0, 0.85 + o.alto / 2, 0.025], textura: texCohete(o.texto), sombra: false, tinta: false });
  return p.fin();
});
