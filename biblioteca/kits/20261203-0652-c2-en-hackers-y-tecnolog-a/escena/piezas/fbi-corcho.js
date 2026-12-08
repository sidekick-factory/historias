// Corcho de pared con fotos de «se busca», notas y una cuerda roja entre chinchetas (1,5 × 1,1 m). Trasera en z = 0, origen en el centro.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';

function texCorcho() {
  return texturaPropia('fbi:corcho', null, [512, 384], (g, w, h, r) => {
    g.fillStyle = '#c98a4c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? '#a8693a' : '#e0a468'; g.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 4); }
  });
}
function texFoto(semilla, tinte) {
  return texturaPropia('fbi:foto' + semilla, null, [160, 200], (g, w, h) => {
    g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, w, h);
    g.fillStyle = tinte; g.fillRect(12, 12, w - 24, h - 56);
    g.fillStyle = '#1c1c26'; g.beginPath(); g.arc(w / 2, 80, 26, 0, 7); g.fill(); g.fillRect(w / 2 - 44, 100, 88, 52);
    g.fillStyle = '#8a5a33'; g.fillRect(24, h - 36, w - 48, 8); g.fillRect(24, h - 22, (w - 48) * 0.6, 6);
  });
}

registrar('fbi_corcho', { mundo: 'comun', desc: 'Corcho de pared con fotos, notas y cuerda roja (1,5 × 1,1 m). Trasera en z=0, origen en su centro.', op: { ancho: 1.5, alto: 1.1 } }, (o) => {
  const p = new Pieza('fbi_corcho');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.1, H + 0.1, 0.05], en: [0, 0, 0.025], centro: true, color: '#6b3a20' });
  p.plano({ tam: [W, H], en: [0, 0, 0.052], textura: texCorcho(), funde: true });
  const tintes = ['#5b9bd5', '#e0b24a', '#7fbf8a', '#d97a8a', '#8f86d8'];
  const fotos = [[-0.5, 0.22, -6], [-0.12, 0.28, 4], [0.28, 0.2, -3], [0.55, 0.12, 8], [-0.3, -0.25, 5], [0.15, -0.2, -8]];
  const pins = [];
  fotos.forEach(([x, y, a], i) => {
    p.plano({ tam: [0.26, 0.33], en: [x * W / 1.2, y * H / 0.8 * 0.8, 0.062 + i * 0.001], gira: [0, 0, a], textura: texFoto(i, tintes[i % 5]), funde: i > 0 });
    pins.push([x * W / 1.2, y * H / 0.8 * 0.8 + 0.13]);
    p.esfera({ radio: 0.02, en: [x * W / 1.2, y * H / 0.8 * 0.8 + 0.14, 0.085], color: i % 2 ? '#e23b3b' : '#2a8fd6', tinta: false });
  });
  p.plano({ tam: [0.2, 0.2], en: [0.58, -0.28, 0.064], gira: [0, 0, -12], color: '#ffe86b', funde: true });
  p.plano({ tam: [0.18, 0.18], en: [-0.62, -0.3, 0.064], gira: [0, 0, 9], color: '#8ff0b4', funde: true });
  const pts = pins.slice(0, 5).map(([x, y]) => [x, y, 0.09]);
  p.tubo({ puntos: pts, radio: 0.006, lados: 4, curva: false, color: '#d62f2f', tinta: false });
  return p.fin();
});
