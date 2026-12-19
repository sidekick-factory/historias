// Pieza compartida: pelota de ping-pong de atrezo GRANDE (0,2 m de radio por defecto) con su número.
// Limpia = naranja y ligera. `pintada: true` = pesada: cubierta de pintura azul con goteos (la que se queda abajo).
// Mira a +Z (el número sale al frente y a los lados). partes.cuerpo.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const FUENTE = '"Nunito", sans-serif';
function texBola(n, color, goteos) {
  return texturaPropia(`pelota:${n}:${color}:${goteos ? 1 : 0}`, null, [512, 256], (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, 0, w, 14);
    if (goteos) { // goteos de pintura más oscuros y churretes claros alrededor del número
      g.fillStyle = 'rgba(20,40,110,0.55)';
      for (const [x, y, rr] of [[0.12, 0.2, 26], [0.37, 0.8, 30], [0.62, 0.25, 24], [0.88, 0.75, 28], [0.25, 0.1, 20], [0.75, 0.9, 22]]) { g.beginPath(); g.ellipse(x * w, y * h, rr, rr * 0.8, 0, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,0.55)';
      for (const [x, w2, l] of [[0.19, 12, 90], [0.31, 10, 70], [0.69, 12, 100], [0.81, 10, 80]]) { g.beginPath(); g.roundRect(x * w, 0, w2, l, 6); g.fill(); }
    }
    for (const u of [0.25, 0.75]) {  // u = 0,25 mira a +Z
      const x = u * w;
      g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(x, h * 0.5, 54, 54, 0, 0, 7); g.fill();
      g.strokeStyle = '#2a1a2e'; g.lineWidth = 6; g.stroke();
      g.fillStyle = '#2a1a2e'; g.font = `900 86px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(n), x, h * 0.5 + 6);
    }
  });
}

registrar('pelota', {
  mundo: 'comun',
  desc: 'Pelota de ping-pong de atrezo (0,2 m de radio) con número. `pintada: true` la cubre de pintura azul con goteos (pesada). Centro en `en` (apoya con y = radio).',
  op: { n: 4, radio: 0.2, color: '#ff8a1f', pintura: '#4f86d6', pintada: false },
}, (o) => {
  const p = new Pieza('pelota');
  const r = o.radio;
  p.esfera({ radio: r, en: [0, 0, 0], lados: 20, textura: texBola(o.n, o.pintada ? o.pintura : o.color, o.pintada) });
  return p.fin();
});
export default 'pelota';
