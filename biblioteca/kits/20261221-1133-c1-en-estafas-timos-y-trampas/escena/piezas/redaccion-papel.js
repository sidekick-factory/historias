// Texturas de papel impreso de 1849 para las piezas de la redacción (no registra nada: solo ayudas).
import { texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';

function fondoPapel(g, w, h, r, color = '#f1e4bd') {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,80,30,${r() * 0.05})`; g.fillRect(r() * w, r() * h, 2 + r() * 8, 2 + r() * 8); }
  const gr = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
  gr.addColorStop(0, 'rgba(120,80,20,0)'); gr.addColorStop(1, 'rgba(120,80,20,0.28)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
}

/** Barras de «texto» (líneas grises) en una columna. */
function columna(g, x, y, ancho, alto, r, paso = 9, grosor = 4) {
  g.fillStyle = '#4a3d30';
  for (let yy = y; yy < y + alto; yy += paso) {
    const fin = r() < 0.12 ? 0.55 + r() * 0.3 : 1;
    g.globalAlpha = 0.78; g.fillRect(x, yy, ancho * fin, grosor);
  }
  g.globalAlpha = 1;
}

/** Página impresa pequeña (hojas colgadas, pilas, hoja que sale de la prensa). `gran: true` = con titular grande. */
export function paginaTex(semilla = 1, { ancho = 256, alto = 340 } = {}) {
  return texturaPropia(`redaccion-pagina:${semilla}:${ancho}x${alto}`, null, [ancho, alto], (g, w, h, r) => {
    fondoPapel(g, w, h, r);
    g.fillStyle = '#1d1712';
    g.fillRect(14, 14, w - 28, 5); g.fillRect(14, 22, w - 28, 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${Math.round(w * 0.1)}px ${SERIF}`; g.fillText('THE HERALD', w / 2, 46);
    g.fillRect(14, 66, w - 28, 3);
    // titular
    const tit = ['ARREST', 'NEWS', 'POLICE', 'THE CITY', 'WATCH', 'STOLEN'][Math.floor(semilla) % 6];
    g.font = `900 ${Math.round(w * 0.2)}px Nunito, sans-serif`; g.fillText(tit, w / 2, 98);
    g.fillRect(14, 120, w - 28, 2);
    const cw = (w - 28 - 12) / 3;
    for (let c = 0; c < 3; c++) {
      const x = 14 + c * (cw + 6);
      if ((c + Math.floor(semilla)) % 3 === 1) { g.fillStyle = '#2a211a'; g.fillRect(x, 130, cw, cw * 0.7); g.fillStyle = '#d9c796'; g.beginPath(); g.arc(x + cw / 2, 130 + cw * 0.35, cw * 0.22, 0, 7); g.fill(); g.fillStyle = '#4a3d30'; columna(g, x, 130 + cw * 0.7 + 8, cw, h - 150 - cw * 0.7, r, 8, 3.5); }
      else columna(g, x, 130, cw, h - 150, r, 8, 3.5);
    }
  });
}

/** Cara del periódico enorme del caballete: «THE CONFIDENCE MAN» a toda página. 1,1 × 1,4 m → 640 × 814 px. */
export function portadaTex() {
  return texturaPropia('redaccion-portada-confidence-man', null, [640, 816], (g, w, h, r) => {
    fondoPapel(g, w, h, r, '#f3e6bd');
    g.fillStyle = '#17110c';
    // cabecera
    g.fillRect(26, 22, w - 52, 6); g.fillRect(26, 32, w - 52, 2);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let tm = 66; g.font = `900 ${tm}px ${SERIF}`; while (g.measureText('THE NEW YORK HERALD').width > w - 70 && tm > 20) { tm -= 2; g.font = `900 ${tm}px ${SERIF}`; } g.fillText('THE NEW YORK HERALD', w / 2, 82);
    g.fillRect(26, 122, w - 52, 3);
    tm = 21; g.font = `700 ${tm}px ${SERIF}`; while (g.measureText('NEW YORK, 1849  ·  PRICE TWO CENTS  ·  POLICE NEWS').width > w - 70 && tm > 10) { tm -= 1; g.font = `700 ${tm}px ${SERIF}`; } g.fillText('NEW YORK, 1849  ·  PRICE TWO CENTS  ·  POLICE NEWS', w / 2, 146);
    g.fillRect(26, 162, w - 52, 6);
    // titular a toda página
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `900 92px Nunito, sans-serif`; g.fillText('THE', w / 2, 262);
    const fit = (txt, max, y, tope) => { let t = tope; g.font = `900 ${t}px Nunito, sans-serif`; while (g.measureText(txt).width > max && t > 20) { t -= 2; g.font = `900 ${t}px Nunito, sans-serif`; } g.fillText(txt, w / 2, y); return t; };
    fit('CONFIDENCE', w - 60, 372, 160);
    fit('MAN', w - 120, 560, 290);
    g.fillRect(26, 584, w - 52, 4);
    // subtítulo
    g.font = `italic 700 27px ${SERIF}`; g.textBaseline = 'middle';
    g.fillText('“Have you confidence in me?” — he asked,', w / 2, 618);
    g.fillText('and strangers handed over their watches.', w / 2, 650);
    g.fillRect(26, 674, w - 52, 2);
    // grabado: chistera y reloj
    g.fillStyle = '#2a211a'; g.fillRect(34, 690, 190, 92);
    g.fillStyle = '#d9c796'; g.fillRect(40, 696, 178, 80);
    g.fillStyle = '#17110c';
    g.fillRect(96, 704, 54, 44); g.fillRect(80, 746, 86, 10); g.beginPath(); g.arc(188, 740, 17, 0, 7); g.fill();
    g.fillStyle = '#d9c796'; g.beginPath(); g.arc(188, 740, 11, 0, 7); g.fill();
    // columnas
    g.fillStyle = '#4a3d30';
    columna(g, 240, 690, 176, 100, r, 10, 4.5);
    columna(g, 430, 690, 176, 100, r, 10, 4.5);
  });
}
