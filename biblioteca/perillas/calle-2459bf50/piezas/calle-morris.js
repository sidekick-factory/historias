// Columna Morris: el cilindro verde de carteles de las aceras de París, con su cúpula y su remate (3,6 m).
//   import '../piezas/calle-morris.js';   ['calle_morris', { en: [-5, 0, 2] }]
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

function texCarteles() {
  return texturaPropia('calle-morris-carteles', null, [1024, 320], (g, w, h) => {
    g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h);
    const carteles = [
      ['#e23b3b', '#fff3c4', 'CIRQUE'], ['#1f4fb8', '#ffffff', 'OPÉRA'], ['#f2c230', '#2a1a2e', 'BAL'],
      ['#2a8f6f', '#ffffff', 'CINÉMA'], ['#f08a3c', '#2a1a2e', 'THÉÂTRE'], ['#8e2a6b', '#ffe9a8', 'CABARET'],
    ];
    const ancho = w / carteles.length;
    carteles.forEach(([fondo, letra, texto], i) => {
      const x = i * ancho + 8, y = 14 + (i % 2) * 18, ww = ancho - 16, hh = h - 40 - (i % 2) * 18;
      g.fillStyle = fondo; g.fillRect(x, y, ww, hh);
      g.fillStyle = tono(fondo, 0.7); g.fillRect(x, y + hh - 26, ww, 26);
      g.fillStyle = letra; g.textAlign = 'center'; g.textBaseline = 'middle';
      let tam = 46; g.font = `900 ${tam}px Nunito, sans-serif`;
      while (g.measureText(texto).width > ww - 14 && tam > 14) { tam -= 2; g.font = `900 ${tam}px Nunito, sans-serif`; }
      g.fillText(texto, x + ww / 2, y + hh * 0.3);
      g.beginPath(); g.arc(x + ww / 2, y + hh * 0.62, Math.min(ww, hh) * 0.16, 0, Math.PI * 2); g.fill();
    });
  });
}

registrar('calle_morris', {
  mundo: 'comun',
  desc: 'Columna Morris de París (3,6 m): zócalo, cilindro de carteles de colores (CIRQUE, OPÉRA, BAL...), cornisa y cúpula verde con remate.',
  op: { color: '#2f6b4a', alto: 2.5 },
}, (o) => {
  const p = new Pieza('calle_morris');
  const c = o.color, h = o.alto;
  p.cilindro({ radio: 0.74, radio2: 0.7, alto: 0.32, lados: 20, color: c });
  p.cilindro({ radio: 0.62, alto: h, lados: 24, en: [0, 0.32, 0], textura: texCarteles(), funde: true });
  p.cilindro({ radio: 0.74, radio2: 0.78, alto: 0.24, lados: 20, en: [0, 0.32 + h, 0], color: c });
  p.cilindro({ radio: 0.66, alto: 0.06, lados: 20, en: [0, 0.56 + h, 0], color: '#f2c230', funde: true });
  p.esfera({ radio: 0.68, media: true, achata: 0.75, lados: 20, en: [0, 0.6 + h, 0], color: tono(c, 1.1) });
  p.cilindro({ radio: 0.09, radio2: 0.05, alto: 0.35, lados: 8, en: [0, 0.6 + h + 0.48, 0], color: c });
  p.esfera({ radio: 0.1, lados: 10, en: [0, 0.6 + h + 0.86, 0], color: '#f2c230' });
  return p.fin();
});
