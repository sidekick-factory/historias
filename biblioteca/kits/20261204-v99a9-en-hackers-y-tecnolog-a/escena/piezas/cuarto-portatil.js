// Portátil de Khalil: pantalla con la «f» azul; partes.chat (oculta en reposo) tapa la pantalla con una conversación y
// saca una burbuja grande encima (partes.burbuja). Para el plano 19: piezas.portatil.userData.partes.chat.visible = true.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';

const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

const texF = () => texturaPropia('cuarto:pantalla-f', null, [512, 320], (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2b8cff'); gr.addColorStop(1, '#1550d6');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff'; g.font = `900 330px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillText('f', w / 2 + 14, h - 20);
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.18, h); g.lineTo(0, h); g.fill();
});

const texChat = () => texturaPropia('cuarto:pantalla-chat', null, [512, 320], (g, w, h) => {
  g.fillStyle = '#eef2fb'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1b6cf0'; g.fillRect(0, 0, w, 62);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(40, 31, 20, 0, 7); g.fill();
  g.fillStyle = '#1b6cf0'; g.font = `900 26px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('f', 42, 33);
  g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.font = `900 28px ${FUENTE}, sans-serif`; g.fillText('Seguridad', 76, 32);
  g.fillStyle = '#3ddc84'; g.beginPath(); g.arc(w - 36, 31, 9, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; rr(g, 24, 86, 360, 74, 24); g.fill();
  g.fillStyle = '#1b2440'; g.font = `800 30px ${FUENTE}, sans-serif`; g.fillText('Recibimos tu reporte.', 44, 124);
  g.fillStyle = '#ffffff'; rr(g, 24, 176, 420, 74, 24); g.fill();
  g.fillStyle = '#1b2440'; g.fillText('¿Nos das más detalles?', 44, 214);
  g.fillStyle = '#1b6cf0'; rr(g, 300, 262, 188, 44, 20); g.fill();
  g.fillStyle = '#ffffff'; g.font = `900 26px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.fillText('¡Claro!', 394, 285);
});

const texBurbuja = () => texturaPropia('cuarto:burbuja', null, [512, 256], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = '#14122b'; rr(g, 6, 6, w - 12, h - 80, 44); g.fill();
  g.beginPath(); g.moveTo(64, h - 78); g.lineTo(48, h - 6); g.lineTo(140, h - 78); g.closePath(); g.fill();
  g.fillStyle = '#ffffff'; rr(g, 20, 20, w - 40, h - 108, 34); g.fill();
  g.beginPath(); g.moveTo(70, h - 92); g.lineTo(56, h - 24); g.lineTo(130, h - 92); g.closePath(); g.fill();
  g.fillStyle = '#1b6cf0'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 66px ${FUENTE}, sans-serif`; g.fillText('¿Nos das detalles?', w / 2, (h - 88) / 2 + 18, w - 80);
  g.fillStyle = '#3ddc84'; g.beginPath(); g.arc(w - 52, 52, 14, 0, 7); g.fill();
});

registrar('cuarto_portatil', {
  mundo: 'actual',
  desc: 'Portátil de Khalil: pantalla azul con una f; partes.chat (oculta) enseña una conversación y partes.burbuja una burbuja grande.',
  op: { color: '#c5cad4', abierto: 108, luz: true, colorLuz: '#7fb2ff', fuerza: 1.6 },
}, (o) => {
  const p = new Pieza('cuarto_portatil');
  p.caja({ tam: [0.36, 0.018, 0.25], color: o.color });
  p.caja({ tam: [0.31, 0.004, 0.12], en: [0, 0.018, -0.035], color: '#3a3d49', funde: true });
  p.caja({ tam: [0.1, 0.003, 0.06], en: [0, 0.018, 0.075], color: '#a9afbb', funde: true });
  const piv = { en: [0, 0.018, -0.123], gira: [-(o.abierto - 90), 0, 0] };
  const tapa = p.parte('tapa', piv);
  tapa.caja({ tam: [0.36, 0.24, 0.012], en: [0, 0, -0.006], color: o.color });
  tapa.plano({ tam: [0.33, 0.205], en: [0, 0.122, 0.001], textura: texF(), emite: true, fuerza: 1.7 });
  const chat = p.parte('chat', piv);
  chat.plano({ tam: [0.33, 0.205], en: [0, 0.122, 0.004], textura: texChat(), emite: true, fuerza: 1.7 });
  chat.parte('burbuja', { en: [0.06, 0.46, 0.04], gira: [-(90 - o.abierto) * 0 + 18, 0, 0] })
    .plano({ tam: [0.46, 0.23], en: [0, 0, 0], textura: texBurbuja(), letrero: true, alfa: 0.5, sombra: false });
  if (o.luz) p.luz({ en: [0, 0.3, 0.45], color: o.colorLuz, fuerza: o.fuerza, alcance: 3.6 });
  const g = p.fin();
  g.userData.partes.chat.visible = false;
  return g;
});
