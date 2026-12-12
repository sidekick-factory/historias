// Cartel de pared «LOTERÍA ESTATAL» con un edificio de gobierno dibujado, marco con tira roja que brilla.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function tex(texto, sub) {
  return texturaPropia('licoreria-cartel-' + texto + sub, null, [704, 288], (g, w, h) => {
    g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(0, 0, w, h * 0.4);
    // edificio de gobierno a la izquierda
    g.fillStyle = '#1d2c6e';
    const x0 = 28, y0 = 36;
    g.beginPath(); g.moveTo(x0, y0 + 70); g.lineTo(x0 + 90, y0 + 6); g.lineTo(x0 + 180, y0 + 70); g.closePath(); g.fill();
    g.fillRect(x0 + 6, y0 + 74, 168, 14);
    for (let i = 0; i < 5; i++) g.fillRect(x0 + 14 + i * 34, y0 + 92, 16, 110);
    g.fillRect(x0 - 6, y0 + 204, 192, 14); g.fillRect(x0 - 16, y0 + 220, 212, 14);
    g.fillStyle = '#f2c230'; g.beginPath(); g.arc(x0 + 90, y0 + 52, 13, 0, 7); g.fill();
    g.fillStyle = '#1d2c6e'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '900 104px Nunito, sans-serif'; g.fillText(texto, 252, 98);
    g.fillStyle = '#d62f2f'; g.fillRect(252, 158, 414, 10);
    g.fillStyle = '#1d2c6e'; g.font = '900 74px Nunito, sans-serif'; g.fillText(sub, 252, 226);
  });
}

registrar('licoreria_cartel', {
  mundo: 'actual',
  desc: 'Cartel de pared de loteria del estado (2,2 × 0,9 m; espalda en z = 0, centro en `en`) con un edificio de gobierno y el texto en dos líneas. Una tira roja del borde emite.',
  op: { texto: 'LOTERÍA', sub: 'ESTATAL', ancho: 2.2, alto: 0.9 },
}, (o) => {
  const p = new Pieza('licoreria_cartel');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.12, H + 0.12, 0.05], en: [0, 0, 0.025], centro: true, color: '#d62f2f' });
  p.plano({ tam: [W, H], en: [0, 0, 0.056], textura: tex(o.texto, o.sub), letrero: true, sombra: false });
  for (const sy of [-1, 1]) p.caja({ tam: [W + 0.14, 0.025, 0.02], en: [0, sy * (H / 2 + 0.07), 0.06], centro: true, color: '#ff8a6a', emite: '#ff5a3c', fuerza: 1.4, tinta: false });
  return p.fin();
});
