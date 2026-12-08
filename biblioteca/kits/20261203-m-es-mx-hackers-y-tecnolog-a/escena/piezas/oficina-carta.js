// La carta: sobre de correo aéreo de 0,5 x 0,3 m, de pie (cara a +Z) y centrado en su origen. Dos caras iguales.
// Para tumbarla sobre una mesa: gira [-90, 0, 0].
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texSobre() {
  return texturaPropia('oficina-sobre-aereo', null, [512, 320], (g, w, h) => {
    g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h);
    const fr = 26;
    for (let x = -fr; x < w + fr; x += fr) {   // cenefa roja y azul
      for (const [yy, hh] of [[0, 16], [h - 16, 16]]) { g.fillStyle = ((x / fr) | 0) % 2 ? '#d42222' : '#1d3aa8'; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + fr * 0.8, yy); g.lineTo(x + fr * 0.8 - 12, yy + hh); g.lineTo(x - 12, yy + hh); g.fill(); }
      }
    for (let y = 0; y < h; y += fr) for (const xx of [0, w - 16]) { g.fillStyle = ((y / fr) | 0) % 2 ? '#d42222' : '#1d3aa8'; g.fillRect(xx, y, 16, fr * 0.8); }
    g.fillStyle = '#1d3aa8'; g.font = '900 54px sans-serif'; g.textBaseline = 'middle';
    g.fillText('AIR MAIL', 40, 62);
    g.fillStyle = '#d42222'; g.fillRect(40, 94, 190, 5);
    g.fillStyle = '#2b2b38'; for (const [y, ww] of [[150, 230], [186, 270], [222, 200]]) g.fillRect(150, y, ww, 9);
    g.fillStyle = '#f2c230'; g.fillRect(w - 128, 38, 86, 100); g.strokeStyle = '#d42222'; g.lineWidth = 6; g.strokeRect(w - 128, 38, 86, 100);
    g.fillStyle = '#d42222'; g.beginPath(); g.arc(w - 85, 88, 22, 0, 7); g.fill();
    g.strokeStyle = 'rgba(40,40,60,0.5)'; g.lineWidth = 5; g.beginPath(); g.arc(w - 150, 110, 38, 0, 7); g.stroke();
  });
}

registrar('oficina_carta', { mundo: 'actual', desc: 'Sobre de correo aéreo de 0,5 x 0,3 m, de pie y centrado; tumbado con gira [-90,0,0].', op: {} }, () => {
  const p = new Pieza('oficina_carta');
  p.caja({ tam: [0.5, 0.3, 0.012], en: [0, -0.15, 0], color: '#fbf3df' });
  p.plano({ tam: [0.5, 0.3], en: [0, 0, 0.0075], textura: texSobre(), letrero: true, sombra: false });
  p.plano({ tam: [0.5, 0.3], en: [0, 0, -0.0075], gira: [0, 180, 0], textura: texSobre(), letrero: true, sombra: false });
  return p.fin();
});
