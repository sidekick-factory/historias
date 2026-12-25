// Pieza compartida «periodico»: hoja de periódico grande (1,1 × 1,4 m) con titular y columnas de cifras (Nueva York, 1871).
// De pie por defecto (centro del papel a y = 0,75, mira a +Z); `caballete: true` la monta en un caballete (centro a y = 1,2);
// `tumbado: true` la deja plana en el suelo. Origen en el suelo. partes.hoja (para llevarla en la mano con `lleva`).
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';
const CIFRAS = ['$2,870,464.06', '$179,729.60', '$7,500.00', '$350,000.00', '$133,180.00', '$13,000,000', '$1,300,000', '$360,751.00'];

function portada(titular, sub, semilla) {
  return texturaPropia(`periodico:${titular}:${sub}:${semilla}`, null, [640, 816], (g, w, h, r) => {
    g.fillStyle = '#f3e6bd'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(120,80,30,${r() * 0.05})`; g.fillRect(r() * w, r() * h, 2 + r() * 8, 2 + r() * 8); }
    g.fillStyle = '#17110c';
    g.fillRect(26, 22, w - 52, 6); g.fillRect(26, 32, w - 52, 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let tm = 66; g.font = `900 ${tm}px ${SERIF}`; while (g.measureText('THE NEW YORK TIMES').width > w - 70 && tm > 20) { tm -= 2; g.font = `900 ${tm}px ${SERIF}`; } g.fillText('THE NEW YORK TIMES', w / 2, 80);
    g.fillRect(26, 120, w - 52, 3);
    g.font = `700 20px ${SERIF}`; g.fillText('NEW YORK, 1871  ·  PRICE FOUR CENTS', w / 2, 144);
    g.fillRect(26, 160, w - 52, 6);
    g.textBaseline = 'alphabetic';
    const lineas = titular.split('|');
    let y = 320;
    for (const l of lineas) {
      let t = 150; g.font = `900 ${t}px Nunito, sans-serif`;
      while (g.measureText(l).width > w - 70 && t > 24) { t -= 2; g.font = `900 ${t}px Nunito, sans-serif`; }
      g.fillText(l, w / 2, y); y += t * 0.95 + 14;
    }
    g.fillRect(26, y - 6, w - 52, 4);
    g.font = `italic 700 26px ${SERIF}`; g.textBaseline = 'middle';
    g.fillText(sub, w / 2, y + 28);
    g.fillRect(26, y + 52, w - 52, 2);
    // columnas de cifras
    g.textAlign = 'left'; g.font = `700 26px ${SERIF}`;
    let yy = y + 90; const col = (w - 52 - 20) / 2;
    for (let c = 0; c < 2; c++) {
      let y2 = yy;
      for (let k = 0; k < 7 && y2 < h - 30; k++) {
        const num = CIFRAS[(k * 3 + c * 5 + semilla) % CIFRAS.length];
        g.fillStyle = '#4a3d30'; g.fillRect(26 + c * (col + 20), y2 - 12, col * 0.45, 5);
        g.fillStyle = '#17110c'; g.fillText(num, 26 + c * (col + 20), y2 + 14);
        y2 += 48;
      }
    }
  });
}

registrar('periodico', { mundo: 'comun', desc: 'Hoja de periódico grande con titular y columnas de cifras (1,1 × 1,4 m; de pie, en caballete o tumbada).', op: { ancho: 1.1, alto: 1.4, titular: 'THE RING|EXPOSED', sub: 'Every number of the city books', semilla: 1, caballete: false, tumbado: false } }, (o) => {
  const p = new Pieza('periodico');
  const mad = tex.madera({ color: '#6e4a2c' });
  const tx = portada(o.titular, o.sub, o.semilla);
  if (o.tumbado) {
    const h = p.parte('hoja', { en: [0, 0.02, 0] });
    h.plano({ tam: [o.ancho, o.alto], suelo: true, en: [0, 0, 0], textura: tx, dobleCara: true, letrero: true, sombra: false });
    return p.fin();
  }
  let yc = o.alto / 2 + 0.05;
  if (o.caballete) {
    yc = 1.2;
    p.caja({ tam: [0.07, 2.0, 0.07], en: [-0.64, 0, 0.0], gira: [0, 0, -2], textura: mad });
    p.caja({ tam: [0.07, 2.0, 0.07], en: [0.64, 0, 0.0], gira: [0, 0, 2], textura: mad });
    p.caja({ tam: [0.06, 1.95, 0.06], en: [0, 0, -0.84], gira: [22, 0, 0], textura: mad });
  }
  const h = p.parte('hoja', { en: [0, yc, 0] });
  h.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.04], centro: true, en: [0, 0, -0.03], color: '#3b2a1c' });
  h.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.0], textura: tx, dobleCara: true, letrero: true, sombra: false });
  return p.fin();
});
