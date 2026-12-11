// cuadro_vermeer — lienzo enmarcado al estilo de una escena de mesa holandesa del siglo XVII (la «Cena en Emaús» falsa).
// Trasera en z=0, origen en el centro. Opciones: ancho, alto, grietas (craquelado), fresco (brillo húmedo), marco.
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('cuadro_vermeer', { mundo: 'comun', desc: 'Cuadro enmarcado de escena de mesa holandesa (la Cena en Emaús falsa). `grietas` pone craquelado, `fresco` lo deja brillante.', op: { ancho: 1.0, alto: 1.15, grietas: false, fresco: false, marco: '#c9962f' } }, (o) => {
  const p = new Pieza('cuadro_vermeer');
  const W = o.ancho, H = o.alto, g = 0.08;
  const t = texturaPropia('cuadro_vermeer:' + JSON.stringify({ grietas: o.grietas, fresco: o.fresco }), null, [384, 440], (c, w, h, r) => {
    c.fillStyle = '#2a1d2e'; c.fillRect(0, 0, w, h);
    const grad = c.createLinearGradient(0, 0, w, 0); grad.addColorStop(0, '#5b3b2a'); grad.addColorStop(0.5, '#a0724a'); grad.addColorStop(1, '#4a3128');
    c.fillStyle = grad; c.fillRect(0, 0, w, h * 0.62);
    c.fillStyle = '#c8a05a'; c.fillRect(w * 0.06, h * 0.08, w * 0.22, h * 0.34);          // ventana
    c.fillStyle = '#e9d9a8'; c.fillRect(w * 0.09, h * 0.11, w * 0.16, h * 0.28);
    c.fillStyle = '#6c4a2f'; c.fillRect(0, h * 0.58, w, h * 0.42);                          // mesa
    c.fillStyle = '#f2ead8'; c.fillRect(w * 0.08, h * 0.60, w * 0.84, h * 0.1);             // mantel
    const fig = (x, col, col2, y0) => { c.fillStyle = col; c.fillRect(x - w * 0.09, y0 + h * 0.1, w * 0.18, h * 0.34); c.fillStyle = col2; c.fillRect(x - w * 0.09, y0 + h * 0.25, w * 0.18, h * 0.06); c.fillStyle = '#f0c9a0'; c.beginPath(); c.arc(x, y0 + h * 0.06, w * 0.065, 0, 6.3); c.fill(); };
    fig(w * 0.32, '#c4452e', '#f2c230', h * 0.1);
    fig(w * 0.52, '#e8c14a', '#fff2c0', h * 0.04);
    fig(w * 0.72, '#2f5fb5', '#e9e1c8', h * 0.1);
    c.fillStyle = '#fff7e2'; c.beginPath(); c.arc(w * 0.52, h * 0.68, w * 0.07, 0, 6.3); c.fill();    // pan
    c.fillStyle = '#d6b45a'; c.beginPath(); c.arc(w * 0.28, h * 0.66, w * 0.04, 0, 6.3); c.fill();
    if (o.fresco) { const br = c.createLinearGradient(0, 0, w, h); br.addColorStop(0, 'rgba(255,255,255,0.35)'); br.addColorStop(0.4, 'rgba(255,255,255,0)'); c.fillStyle = br; c.fillRect(0, 0, w, h); }
    if (o.grietas) {
      c.strokeStyle = 'rgba(25,12,20,0.75)'; c.lineWidth = 1.6;
      for (let i = 0; i < 26; i++) {
        let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y);
        for (let k = 0; k < 5; k++) { x += (r() - 0.5) * w * 0.2; y += (r() - 0.5) * h * 0.2; c.lineTo(x, y); }
        c.stroke();
      }
    }
  });
  p.caja({ tam: [W + g * 2, H + g * 2, 0.06], en: [0, 0, 0.03], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.6, H + g * 0.6, 0.02], en: [0, 0, 0.065], centro: true, color: '#8a6420', funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.078], textura: t, funde: true });
  return p.fin();
});

// caballete — tres patas de madera que sostienen un lienzo. `cuadro: true` pone encima el cuadro_vermeer (id interno `lienzo`).
registrar('caballete', { mundo: 'comun', desc: 'Caballete de pintor de madera (2 m). `cuadro: true` lleva un cuadro_vermeer; `grietas`, `fresco`, `vacio` (lienzo en blanco).', op: { cuadro: true, grietas: false, fresco: false, vacio: false } }, (o) => {
  const p = new Pieza('caballete');
  const M = '#a9703c';
  p.caja({ tam: [0.06, 2.0, 0.06], en: [-0.5, 0, 0.1], gira: [0, 0, -9], color: M });
  p.caja({ tam: [0.06, 2.0, 0.06], en: [0.5, 0, 0.1], gira: [0, 0, 9], color: M });
  p.caja({ tam: [0.06, 1.9, 0.06], en: [0, 0, -0.55], gira: [-18, 0, 0], color: M });
  p.caja({ tam: [1.1, 0.06, 0.08], en: [0, 0.55, 0.2], color: M });
  if (o.cuadro) {
    p.pon(o.vacio ? hacerVacio() : hacerCuadro(o), { en: [0, 1.28, 0.26] });
  }
  return p.fin();
});

import { hacer } from '../motor/src/motor.js';
function hacerCuadro(o) { return hacer('cuadro_vermeer', { ancho: 0.8, alto: 0.95, grietas: o.grietas, fresco: o.fresco }); }
function hacerVacio() { const q = new Pieza('lienzo_vacio'); q.caja({ tam: [0.8, 0.95, 0.04], en: [0, 0, 0.02], centro: true, color: '#f4efe0' }); return q.fin(); }
