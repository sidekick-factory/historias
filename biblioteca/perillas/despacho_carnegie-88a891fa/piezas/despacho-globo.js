// Globo terráqueo de pie con meridiano de latón y trípode de madera (1,15 m). Para despachos y estudios.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texMundo() {
  return texturaPropia('desp_mundo', null, [512, 256], (g, w, h, r) => {
    g.fillStyle = '#2f78c9'; g.fillRect(0, 0, w, h);
    const tierra = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    tierra(120, 100, 60, 46, '#58a845'); tierra(150, 190, 26, 46, '#6fb350');
    tierra(270, 90, 40, 32, '#e0b04f'); tierra(285, 170, 36, 52, '#58a845');
    tierra(390, 80, 80, 36, '#6fb350'); tierra(440, 190, 28, 18, '#e0b04f');
    tierra(256, 14, 120, 12, '#fff6e6'); tierra(256, 244, 150, 12, '#fff6e6');
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.5; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.stroke(); }
  });
}

registrar('desp_globo', {
  mundo: 'comun',
  desc: 'Globo terráqueo de pie (1,15 m) con meridiano de latón y tres patas de madera. partes.bola gira en Y.',
  op: { madera: '#6b3a1e', latón: '#e3a62f' },
}, (o) => {
  const p = new Pieza('desp_globo');
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.4; p.tubo({ puntos: [[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], [Math.cos(a) * 0.12, 0.5, Math.sin(a) * 0.12], [0, 0.78, 0]], radio: 0.022, curva: false, color: o.madera }); }
  p.cilindro({ radio: 0.07, radio2: 0.04, alto: 0.1, lados: 10, en: [0, 0.74, 0], color: o['latón'] });
  const bola = p.parte('bola', { en: [0, 0.9, 0], gira: [0, 0, 23] });
  bola.esfera({ radio: 0.22, lados: 24, textura: texMundo(), en: [0, 0, 0] });
  const aro = [];
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * Math.PI * 2; aro.push([0, Math.cos(t) * 0.255, Math.sin(t) * 0.255]); }
  p.tubo({ puntos: aro, radio: 0.009, cerrado: true, color: o['latón'], en: [0, 0.9, 0] });
  return p.fin();
});
