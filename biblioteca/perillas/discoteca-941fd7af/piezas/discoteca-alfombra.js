// Alfombra roja con filete dorado, a lo largo de Z (2,6 × 9,6 m por defecto). `en` = centro; va 2 cm sobre el suelo.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texAlfombra() {
  return texturaPropia('disc_alfombra', null, [128, 512], (g, w, h) => {
    g.fillStyle = '#d0102c'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(0, 0, w * 0.5, h);
    g.fillStyle = '#ffe9b0'; g.fillRect(0, 0, 9, h); g.fillRect(w - 9, 0, 9, h);
    g.fillStyle = '#8c0a1e'; g.fillRect(14, 0, 4, h); g.fillRect(w - 18, 0, 4, h);
    g.fillStyle = 'rgba(255,214,236,0.5)'; for (let y = 24; y < h; y += 56) { g.beginPath(); g.moveTo(w / 2, y - 14); g.lineTo(w / 2 + 14, y); g.lineTo(w / 2, y + 14); g.lineTo(w / 2 - 14, y); g.fill(); }
  });
}
registrar('discoteca_alfombra', { mundo: 'actual', desc: 'Alfombra roja larga con filete dorado, a lo largo de Z.', op: { ancho: 2.6, largo: 9.6 } }, (o) => {
  const p = new Pieza('discoteca_alfombra', { tinta: 'suelo' });
  p.plano({ tam: [o.ancho, o.largo], en: [0, 0.02, 0], suelo: true, textura: texAlfombra(), sombra: false });
  return p.fin();
});
