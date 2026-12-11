// mina_lienzo — cuadro enmarcado de colores vivos (paisaje / retrato / bodegón) para colgar o apoyar. Trasera en z=0, origen en el centro.
import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';

registrar('mina_lienzo', { mundo: 'comun', desc: 'Lienzo de museo con marco dorado y pintura de colores vivos (variante por `semilla` 1-6).', op: { ancho: 0.8, alto: 1.0, semilla: 1, marco: '#e0a526' } }, (o) => {
  const p = new Pieza('mina_lienzo');
  const W = o.ancho, H = o.alto, g = Math.min(W, H) * 0.1, v = ((o.semilla - 1) % 6 + 6) % 6;
  const t = texturaPropia('mina_lienzo:' + v, null, [256, 320], (c, w, h, r) => {
    const paletas = [
      ['#1f6fb5', '#e8c14a', '#3f9a4a', '#c4452e'], ['#7b2d8e', '#f2884a', '#2f5fb5', '#f0d77a'],
      ['#2e8f7a', '#e84a5f', '#f6c32c', '#26335e'], ['#c4452e', '#f6e3a0', '#4a3a8a', '#3f9a4a'],
      ['#e8a317', '#2a7fb8', '#8a2f4a', '#8fd1a6'], ['#3b3f8f', '#f2c230', '#d9534f', '#6fc2a0'],
    ][v];
    const gr = c.createLinearGradient(0, 0, 0, h * 0.6); gr.addColorStop(0, paletas[0]); gr.addColorStop(1, paletas[1]);
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = paletas[2]; c.beginPath(); c.moveTo(0, h);
    for (let i = 0; i <= 6; i++) c.lineTo(i * w / 6, h * (0.55 + r() * 0.2)); c.lineTo(w, h); c.fill();
    if (v % 2) { c.fillStyle = '#f0c9a0'; c.beginPath(); c.arc(w * 0.5, h * 0.36, w * 0.17, 0, 6.3); c.fill(); c.fillStyle = paletas[3]; c.fillRect(w * 0.28, h * 0.54, w * 0.44, h * 0.46); }
    else { c.fillStyle = paletas[3]; c.beginPath(); c.arc(w * (0.25 + r() * 0.5), h * 0.25, w * 0.1, 0, 6.3); c.fill(); c.fillStyle = paletas[1]; c.fillRect(w * 0.2, h * 0.62, w * 0.3, h * 0.2); }
  });
  p.caja({ tam: [W + g * 2, H + g * 2, 0.07], en: [0, 0, 0.035], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.7, H + g * 0.7, 0.02], en: [0, 0, 0.075], centro: true, color: '#8a5a14', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.088], textura: t, funde: true });
  return p.fin();
});
