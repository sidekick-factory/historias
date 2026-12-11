// Bandera de sala de tribunal: asta dorada con lanza, y la tela colgada de un travesaño. `tipo: 'eeuu'` (barras y
// estrellas sencillas) o `'azul'` (bandera azul con sello dorado). `lado`: +1 la tela sale hacia +X, -1 hacia -X.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const ORO = '#f2b51d';

function estrella(g, cx, cy, R) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? R * 0.42 : R; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  g.closePath(); g.fill();
}

function texBandera(tipo) {
  return texturaPropia('juzgado_bandera:' + tipo, null, [512, 320], (g, w, h) => {
    if (tipo === 'eeuu') {
      const fh = h / 13;
      for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fbf6ea' : '#d22b36'; g.fillRect(0, i * fh, w, fh + 1); }
      const cw = w * 0.42, ch = fh * 7;
      g.fillStyle = '#1f3f9e'; g.fillRect(0, 0, cw, ch);
      g.fillStyle = '#ffffff';
      for (let f = 0; f < 5; f++) for (let c = 0; c < (f % 2 ? 4 : 5); c++) estrella(g, cw * ((f % 2 ? 1.5 : 0.5) + c) / 5 * 0.98 + cw * 0.01, ch * (f + 0.5) / 5, 15);
    } else {
      g.fillStyle = '#1f3f9e'; g.fillRect(0, 0, w, h);
      g.strokeStyle = ORO; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
      g.fillStyle = ORO; g.beginPath(); g.arc(w / 2, h / 2, 100, 0, 7); g.fill();
      g.fillStyle = '#1f3f9e'; g.beginPath(); g.arc(w / 2, h / 2, 84, 0, 7); g.fill();
      g.fillStyle = '#fbf6ea'; estrella(g, w / 2, h / 2 + 4, 66);
    }
    // pliegues: bandas verticales suaves de luz y sombra
    for (let x = 0; x < w; x += 64) {
      const gr = g.createLinearGradient(x, 0, x + 64, 0);
      gr.addColorStop(0, 'rgba(0,0,30,0.0)'); gr.addColorStop(0.55, 'rgba(0,0,30,0.26)'); gr.addColorStop(1, 'rgba(255,255,255,0.10)');
      g.fillStyle = gr; g.fillRect(x, 0, 64, h);
    }
  });
}

registrar('juzgado_bandera', {
  mundo: 'comun',
  desc: 'Bandera de tribunal (asta de 3,3 m con lanza dorada; tela de 1,5 × 0,95 m colgada de un travesaño). tipo: eeuu | azul; lado: +1 / -1.',
  op: { tipo: 'eeuu', lado: 1, ancho: 1.5, alto: 0.95, asta: '#9a5a22' },
}, (o) => {
  const p = new Pieza('juzgado_bandera');
  const s = o.lado >= 0 ? 1 : -1;
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.12, lados: 12, color: '#6e3a17' });
  p.cilindro({ radio: 0.04, alto: 3.2, lados: 8, en: [0, 0.12, 0], color: o.asta });
  p.esfera({ radio: 0.07, en: [0, 3.34, 0], lados: 10, color: ORO });
  p.cilindro({ radio: 0.05, radio2: 0, alto: 0.3, lados: 8, en: [0, 3.38, 0], color: ORO, funde: true });
  const yTop = 3.05, zt = 0.07;
  p.cilindro({ radio: 0.022, alto: o.ancho + 0.1, centro: true, en: [s * (o.ancho / 2 + 0.03), yTop + 0.02, zt], gira: [0, 0, 90], lados: 8, color: ORO });
  p.esfera({ radio: 0.04, en: [s * (o.ancho + 0.1), yTop + 0.02, zt], lados: 8, color: ORO, funde: true });
  p.plano({ tam: [o.ancho, o.alto], en: [s * (o.ancho / 2 + 0.03), yTop - o.alto / 2 - 0.02, zt + 0.01], textura: texBandera(o.tipo), dobleCara: true, letrero: true, sombra: false });
  // flecos dorados en el borde de abajo
  p.caja({ tam: [o.ancho, 0.05, 0.02], en: [s * (o.ancho / 2 + 0.03), yTop - o.alto - 0.07, zt + 0.01], color: ORO, tinta: false });
  return p.fin();
});
