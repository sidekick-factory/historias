// Globo terráqueo de despacho, sobre pie de madera con meridiano de latón (1,5 m).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('despacho_globo', { mundo: 'comun', desc: 'Globo terráqueo grande en pie de madera (alto 1,5 m, bola de 0,7 m).', op: { radio: 0.38, madera: '#5a2c12', latón: '#e3b33d' } }, (o) => {
  const p = new Pieza('despacho_globo');
  const t = texturaPropia('despacho-globo', null, [512, 256], (c, w, h) => {
    c.fillStyle = '#2a82d6'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#67b957';
    for (const [x, y, rx, ry] of [[110, 90, 55, 45], [150, 160, 28, 50], [270, 85, 40, 30], [290, 150, 32, 48], [370, 80, 70, 38], [410, 170, 30, 22], [60, 60, 25, 18]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
    c.fillStyle = '#e9edf5'; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 14, w, 14);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 32; y < h; y += 48) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  p.cilindro({ radio: 0.28, radio2: 0.2, alto: 0.06, lados: 14, color: o.madera });
  p.cilindro({ radio: 0.05, radio2: 0.08, alto: 0.7, lados: 8, en: [0, 0.06, 0], color: o.madera });
  p.cilindro({ radio: 0.13, radio2: 0.04, alto: 0.12, lados: 10, en: [0, 0.74, 0], color: o.madera });
  const globo = p.parte('globo', { en: [0, 1.17, 0], gira: [0, 0, 23] });
  globo.esfera({ radio: o.radio, en: [0, 0, 0], textura: t, lados: 20 });
  globo.cilindro({ radio: 0.012, alto: 0.95, lados: 6, centro: true, en: [0, 0, 0], color: o.latón, tinta: false });
  p.tubo({ puntos: [[0, 0.8, 0.46], [0.36, 0.95, 0.46], [0.5, 1.17, 0.4], [0.36, 1.4, 0.34], [0, 1.58, 0.3], [-0.36, 1.4, 0.34], [-0.5, 1.17, 0.4], [-0.36, 0.95, 0.46], [0, 0.8, 0.46]], radio: 0.018, color: o.latón, cerrado: true, tinta: false });
  p.anima((t2, g) => { g.userData.partes.globo.rotation.y = t2 * 0.12; });
  return p.fin();
});
