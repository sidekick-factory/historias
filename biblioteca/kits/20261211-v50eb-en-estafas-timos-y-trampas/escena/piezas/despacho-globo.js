import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texGlobo() {
  return texturaPropia('despacho-globo', null, [256, 128], (g, w, h, r) => {
    g.fillStyle = '#e8d9a8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#7fae5a';
    for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(r.entre(10, w - 10), r.entre(20, h - 20), r.entre(14, 38), r.entre(8, 22), r() * 3, 0, 7); g.fill(); }
    g.strokeStyle = '#a2402b'; g.lineWidth = 2; for (let y = 16; y < h; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  }, 3);
}

registrar('despacho_globo', { mundo: 'comun', desc: 'Globo terráqueo de despacho (0,55 m) sobre pie de madera con aro de latón.', op: { color: '#6b3a1c', laton: '#d9a21f' } }, (o) => {
  const p = new Pieza('despacho_globo');
  p.cilindro({ radio: 0.14, radio2: 0.1, alto: 0.04, lados: 12, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.025, alto: 0.1, lados: 8, en: [0, 0.04, 0], color: o.color, funde: true });
  p.esfera({ radio: 0.19, en: [0, 0.34, 0], lados: 16, textura: texGlobo() });
  p.cilindro({ radio: 0.205, radio2: 0.205, alto: 0.012, lados: 20, en: [0, 0.34, 0], gira: [0, 0, 0], color: o.laton, funde: true });
  return p.fin();
});
