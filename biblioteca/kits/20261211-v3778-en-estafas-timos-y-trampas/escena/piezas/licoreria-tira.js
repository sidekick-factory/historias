// Tira larga de boletos de lotería: diez boletos colgados de la boca de la terminal.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

function texBoleto(k) {
  return texturaPropia('licoreria-boleto-' + k, null, [256, 176], (g, w, h) => {
    g.fillStyle = k % 2 ? '#fffbe6' : '#fff4d0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#d62f2f'; g.fillRect(0, 0, w, 42);
    g.fillStyle = '#fff6dc'; g.font = '900 30px Nunito, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('LOTERÍA $1', 12, 22);
    g.fillStyle = '#f2c230'; g.beginPath(); g.arc(w - 30, 22, 14, 0, 7); g.fill();
    g.fillStyle = '#1d2c6e'; g.font = '900 26px Nunito, sans-serif'; g.textAlign = 'center';
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 6; j++) {
        const x = 24 + j * 41, y = 72 + i * 30;
        g.fillText(String(((k * 7 + i * 13 + j * 5) % 46) + 1), x, y);
      }
    }
    g.fillStyle = '#1d2c6e'; for (let j = 0; j < 22; j++) g.fillRect(14 + j * 10, 150, j % 3 ? 4 : 7, 18);
    g.strokeStyle = '#b9a98c'; g.setLineDash([6, 5]); g.lineWidth = 3; g.beginPath(); g.moveTo(0, h - 1); g.lineTo(w, h - 1); g.stroke();
  });
}

registrar('licoreria_tira', {
  mundo: 'actual',
  desc: 'Tira de boletos de lotería (10 boletos de 0,16 m de ancho) que cuelga hacia abajo de su origen, que es la boca de la terminal (poner en la marca `boca`). Mide `alto` m (1,1 por defecto = hasta el suelo) y acaba en un rizo de papel sobre el suelo. partes.tira es el pivote: scale.y la acorta o la alarga; partes.b1..b10 son los boletos (visible = false uno a uno); partes.rizo el rizo del suelo.',
  op: { alto: 1.1, ancho: 0.16, n: 10 },
}, (o) => {
  const p = new Pieza('licoreria_tira');
  const h = o.alto / o.n;
  const tira = p.parte('tira', { en: [0, 0, 0] });
  for (let i = 0; i < o.n; i++) {
    const b = tira.parte('b' + (i + 1), { en: [0, -i * h, 0] });
    b.plano({ tam: [o.ancho, h - 0.006], en: [0, -h / 2, 0], textura: texBoleto(i % 4), dobleCara: true, sombra: false });
  }
  const rizo = p.parte('rizo', { en: [0, -o.alto, 0] });
  for (let i = 0; i < 4; i++) {
    rizo.caja({ tam: [o.ancho, 0.006, 0.14], en: [(i % 2 ? 0.05 : -0.04), 0.012 + i * 0.006 - o.alto * 0 + 0, 0.06 + i * 0.1], gira: [0, (i % 2 ? 18 : -22), 0], color: i % 2 ? '#fffbe6' : '#fff0c4' });
  }
  rizo.caja({ tam: [o.ancho, 0.006, 0.05], en: [0.0, 0.01, 0.0], color: '#d62f2f', tinta: false });
  return p.fin();
});
