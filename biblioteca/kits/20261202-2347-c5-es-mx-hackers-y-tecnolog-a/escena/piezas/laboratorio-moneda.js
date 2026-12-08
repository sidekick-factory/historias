// Plató «laboratorio»: la moneda gigante de la historia con «75¢» bien legible (el símbolo de moneda_gigante no cabe
// con tres caracteres). De canto sobre el suelo, cara hacia +Z. partes.disco (gira en Y para enseñar la otra cara).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';
import { tono } from '../motor/src/util.js';

function texCara(texto, color) {
  return texturaPropia(`laboratorio-moneda:${texto}:${color}`, null, [512, 512], (g, w, h) => {
    const c = w / 2;
    g.clearRect(0, 0, w, h);
    g.fillStyle = tono(color, 0.7); g.beginPath(); g.arc(c, c, 252, 0, 7); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(c, c, 226, 0, 7); g.fill();
    g.strokeStyle = tono(color, 0.72); g.lineWidth = 10; g.beginPath(); g.arc(c, c, 196, 0, 7); g.stroke();
    // estrías del canto
    g.strokeStyle = tono(color, 0.8); g.lineWidth = 5;
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(c + Math.cos(a) * 230, c + Math.sin(a) * 230); g.lineTo(c + Math.cos(a) * 248, c + Math.sin(a) * 248); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(170, 140, 70, 28, -0.7, 0, 7); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let tam = 230; g.font = `900 ${tam}px ${FUENTE}, sans-serif`;
    while (g.measureText(texto).width > 330 && tam > 40) { tam -= 6; g.font = `900 ${tam}px ${FUENTE}, sans-serif`; }
    g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#fff3b0'; g.strokeText(texto, c, c + 14);
    g.fillStyle = '#6b3a06'; g.fillText(texto, c, c + 14);
  });
}

registrar('laboratorio_moneda', {
  mundo: 'dinero',
  desc: 'Moneda de oro gigante (1,1 m de diámetro) de canto en el suelo, con «75¢» grande en las dos caras. Cara a +Z. partes.disco.',
  op: { radio: 0.55, color: '#f6c32c', texto: '75¢', brillo: 0.25 },
}, (o) => {
  const p = new Pieza('laboratorio_moneda');
  const R = o.radio, g = R * 0.17, t = texCara(o.texto, o.color);
  const m = p.parte('disco', { en: [0, R, 0], gira: [90, 0, 0] });
  m.cilindro({ radio: R, alto: g, lados: 32, en: [0, -g / 2, 0], color: tono(o.color, 0.92), emite: o.color, fuerza: o.brillo });
  m.plano({ tam: [R * 2, R * 2], en: [0, g / 2 + 0.004, 0], suelo: true, textura: t, alfa: 0.5, tinta: false, sombra: false });
  m.plano({ tam: [R * 2, R * 2], en: [0, -g / 2 - 0.004, 0], suelo: true, gira: [180, 0, 0], textura: t, alfa: 0.5, tinta: false, sombra: false });
  // calzo para que no ruede: una cuña pequeña delante y otra detrás
  for (const s of [-1, 1]) p.caja({ tam: [0.22, 0.06, 0.1], en: [0, 0, s * (g / 2 + 0.05)], color: '#7a5a3a' });
  return p.fin();
});
