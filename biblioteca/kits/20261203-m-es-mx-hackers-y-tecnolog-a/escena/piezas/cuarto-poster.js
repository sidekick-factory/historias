// Póster de un candado dorado sobre fondo violeta (pared: trasera en z = 0, origen en el centro).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';

registrar('cuarto_poster', { mundo: 'actual', desc: 'Póster de un candado dorado (0,7 × 0,95 m) para la pared.', op: { ancho: 0.7, alto: 0.95, fondo: '#5b2fc9', texto: 'PRIVADO' } }, (o) => {
  const p = new Pieza('cuarto_poster');
  const t = texturaPropia('cuarto:poster:' + o.fondo + o.texto, null, [448, 608], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.fondo); gr.addColorStop(1, '#241060');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2fe0c8'; g.lineWidth = 10; g.strokeRect(16, 16, w - 32, h - 32);
    g.strokeStyle = '#ffd23f'; g.lineWidth = 46; g.lineCap = 'round';
    g.beginPath(); g.arc(w / 2, 220, 92, Math.PI, 0); g.lineTo(w / 2 + 92, 270); g.moveTo(w / 2 - 92, 220); g.lineTo(w / 2 - 92, 270); g.stroke();
    g.fillStyle = '#ffd23f'; g.fillRect(w / 2 - 140, 270, 280, 210);
    g.fillStyle = '#241060'; g.beginPath(); g.arc(w / 2, 350, 30, 0, 7); g.fill(); g.fillRect(w / 2 - 12, 350, 24, 70);
    g.fillStyle = '#ffffff'; g.font = `900 64px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(o.texto, w / 2, 546, w - 60);
  });
  p.caja({ tam: [o.ancho + 0.05, o.alto + 0.05, 0.02], en: [0, 0, -0.011], centro: true, color: '#1a1030' });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.002], textura: t, letrero: true, sombra: false });
  return p.fin();
});
