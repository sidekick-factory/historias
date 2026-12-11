// Columna de anuncios (Litfaßsäule) cubierta de carteles de colores, con tejadillo de cinc. Cilindro de 1,1 m de diámetro y 3 m.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

function texCarteles(semilla, colores) {
  return texturaPropia('calle_carteles:' + semilla + colores.join(''), null, [512, 512], (g, w, h, r) => {
    g.fillStyle = '#e9dfc7'; g.fillRect(0, 0, w, h);
    const filas = [[0, 0.34], [0.34, 0.68], [0.68, 1]];
    filas.forEach(([a, b], fi) => {
      let x = 0;
      while (x < w) {
        const ancho = 90 + r() * 130, c = colores[Math.floor(r() * colores.length)];
        g.fillStyle = c; g.fillRect(x + 3, a * h + 3, Math.min(ancho, w - x) - 6, (b - a) * h - 6);
        g.fillStyle = tono(c, 0.7); g.fillRect(x + 12, a * h + 14, Math.min(ancho, w - x) * 0.5, 14);
        g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x + 12, a * h + 42, Math.min(ancho, w - x) * 0.7, 8); g.fillRect(x + 12, a * h + 60, Math.min(ancho, w - x) * 0.4, 8);
        g.fillStyle = tono(c, 1.25); g.beginPath(); g.arc(x + ancho * 0.6, a * h + (b - a) * h * 0.65, 22 + r() * 12, 0, 7); g.fill();
        x += ancho;
      }
    });
  }, semilla);
}

registrar('calle_columna', {
  mundo: 'comun',
  desc: 'Columna de anuncios berlinesa con carteles de colores y capuchón de cinc (3 m de alto, 1,1 de diámetro).',
  op: { alto: 3.0, radio: 0.55, colores: ['#d9483b', '#f2c230', '#e8863a', '#7a4fa8', '#3aa0a8', '#f2f2e6'], semilla: 3 },
}, (o) => {
  const p = new Pieza('calle_columna');
  p.cilindro({ radio: o.radio + 0.08, alto: 0.4, lados: 18, color: '#27342f' });
  p.cilindro({ radio: o.radio, alto: o.alto - 0.9, lados: 20, en: [0, 0.4, 0], textura: texCarteles(o.semilla, o.colores) });
  p.cilindro({ radio: o.radio + 0.1, alto: 0.14, lados: 18, en: [0, o.alto - 0.5, 0], color: '#27342f' });
  p.cilindro({ radio: o.radio + 0.12, radio2: 0.12, alto: 0.38, lados: 18, en: [0, o.alto - 0.36, 0], color: '#3d4a44' });
  p.esfera({ radio: 0.1, en: [0, o.alto + 0.06, 0], color: '#27342f', tinta: false });
  return p.fin();
});
