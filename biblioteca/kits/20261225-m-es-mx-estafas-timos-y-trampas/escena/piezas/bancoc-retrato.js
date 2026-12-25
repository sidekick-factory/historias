// Retrato enmarcado de Andrew Carnegie para la pared de un banco de 1900: busto con barba blanca, gafas redondas y levita.
// Trasera en z = 0, origen en el centro (como «cuadro»). Mira a +Z.
import { Pieza, tex, registrar, texturaPropia, util } from '../motor/src/motor.js';

function pintaRetrato(g, w, h) {
  // fondo de estudio: verde oscuro con viñeta
  const fondo = g.createRadialGradient(w / 2, h * 0.38, w * 0.1, w / 2, h * 0.45, w * 0.8);
  fondo.addColorStop(0, '#6d7f58'); fondo.addColorStop(1, '#27321f');
  g.fillStyle = fondo; g.fillRect(0, 0, w, h);
  // levita oscura y camisa
  g.fillStyle = '#1d1a22';
  g.beginPath(); g.moveTo(w * 0.06, h); g.quadraticCurveTo(w * 0.1, h * 0.7, w * 0.34, h * 0.66);
  g.lineTo(w * 0.66, h * 0.66); g.quadraticCurveTo(w * 0.9, h * 0.7, w * 0.94, h); g.closePath(); g.fill();
  g.fillStyle = '#f4efe2';
  g.beginPath(); g.moveTo(w * 0.4, h * 0.66); g.lineTo(w * 0.6, h * 0.66); g.lineTo(w * 0.5, h * 0.88); g.closePath(); g.fill();
  g.fillStyle = '#7a1f2a';   // corbata
  g.beginPath(); g.moveTo(w * 0.47, h * 0.7); g.lineTo(w * 0.53, h * 0.7); g.lineTo(w * 0.54, h * 0.9); g.lineTo(w * 0.46, h * 0.9); g.closePath(); g.fill();
  // cabeza
  g.fillStyle = '#e9bd96';
  g.beginPath(); g.ellipse(w * 0.5, h * 0.4, w * 0.2, h * 0.19, 0, 0, 7); g.fill();
  // pelo blanco a los lados
  g.fillStyle = '#f2f0ea';
  g.beginPath(); g.ellipse(w * 0.31, h * 0.38, w * 0.05, h * 0.09, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(w * 0.69, h * 0.38, w * 0.05, h * 0.09, 0, 0, 7); g.fill();
  // barba blanca
  g.beginPath(); g.moveTo(w * 0.3, h * 0.44);
  g.quadraticCurveTo(w * 0.32, h * 0.7, w * 0.5, h * 0.76);
  g.quadraticCurveTo(w * 0.68, h * 0.7, w * 0.7, h * 0.44);
  g.quadraticCurveTo(w * 0.6, h * 0.5, w * 0.5, h * 0.49);
  g.quadraticCurveTo(w * 0.4, h * 0.5, w * 0.3, h * 0.44); g.fill();
  g.strokeStyle = '#b9b5aa'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(w * 0.5, h * 0.52); g.lineTo(w * 0.5, h * 0.74); g.stroke();
  // bigote y boca
  g.fillStyle = '#f7f5ee';
  g.beginPath(); g.ellipse(w * 0.44, h * 0.5, w * 0.07, h * 0.025, -0.2, 0, 7); g.fill();
  g.beginPath(); g.ellipse(w * 0.56, h * 0.5, w * 0.07, h * 0.025, 0.2, 0, 7); g.fill();
  // cejas, ojos, gafas
  g.strokeStyle = '#d9d6cc'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(w * 0.36, h * 0.33); g.lineTo(w * 0.46, h * 0.32); g.moveTo(w * 0.54, h * 0.32); g.lineTo(w * 0.64, h * 0.33); g.stroke();
  g.fillStyle = '#1a1a22';
  g.beginPath(); g.arc(w * 0.41, h * 0.38, 5, 0, 7); g.fill();
  g.beginPath(); g.arc(w * 0.59, h * 0.38, 5, 0, 7); g.fill();
  g.strokeStyle = '#2a2420'; g.lineWidth = 4;
  g.beginPath(); g.arc(w * 0.41, h * 0.38, w * 0.06, 0, 7); g.stroke();
  g.beginPath(); g.arc(w * 0.59, h * 0.38, w * 0.06, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(w * 0.47, h * 0.38); g.lineTo(w * 0.53, h * 0.38); g.stroke();
  // nariz
  g.strokeStyle = '#b98b69'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(w * 0.5, h * 0.4); g.quadraticCurveTo(w * 0.53, h * 0.45, w * 0.49, h * 0.46); g.stroke();
  // reflejo de pintura al óleo
  const brillo = g.createLinearGradient(0, 0, w, h);
  brillo.addColorStop(0, 'rgba(255,255,255,0.16)'); brillo.addColorStop(0.35, 'rgba(255,255,255,0)'); brillo.addColorStop(1, 'rgba(0,0,0,0.12)');
  g.fillStyle = brillo; g.fillRect(0, 0, w, h);
}

registrar('bancoc_retrato', {
  mundo: 'dinero',
  desc: 'Retrato al óleo de Andrew Carnegie (barba blanca, gafas) en marco dorado con placa; trasera en z=0, origen en su centro. `ancho`×`alto`.',
  op: { ancho: 0.7, alto: 0.9, marco: '#c9962f', placa: 'A. CARNEGIE' },
}, (o) => {
  const p = new Pieza('bancoc_retrato');
  const W = o.ancho, H = o.alto, g = 0.08;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.06], en: [0, 0, 0.03], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.6, H + g * 0.6, 0.02], en: [0, 0, 0.065], centro: true, color: util.tono(o.marco, 0.7), funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.078], textura: texturaPropia('bancoc-carnegie', null, [320, 400], pintaRetrato), funde: true });
  // placa de latón bajo el marco
  if (o.placa) {
    p.caja({ tam: [W * 0.55, 0.09, 0.03], en: [0, -H / 2 - g - 0.09, 0.03], centro: true, color: '#e0a83a' });
    p.cartel({ texto: o.placa, tam: [W * 0.5, 0.065], en: [0, -H / 2 - g - 0.09, 0.05], fondo: '#e0a83a', colorTexto: '#3a2a10' });
  }
  return p.fin();
});
