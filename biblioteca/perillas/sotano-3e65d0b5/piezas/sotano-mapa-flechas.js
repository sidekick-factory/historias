// Mapa del Pacífico de pared (carta náutica pintada) con flechas rojas que se pierden, chinchetas con hilo y el atolón de Midway
// rodeado de rojo. Espalda en z = 0, origen en el centro del mapa. 3 x 2,2 m por defecto. Mira a +Z.
// partes: flechas, chinchetas (por si un plano quiere esconderlas o moverlas).
import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';
const { tono } = util;

// Coordenadas del mapa en fracción (0..1, y hacia abajo)
const TIERRAS = [
  // [color, puntos]
  ['asia', [[0, 0], [0.2, 0], [0.22, 0.07], [0.17, 0.13], [0.2, 0.2], [0.14, 0.27], [0.15, 0.36], [0.1, 0.44], [0.12, 0.5], [0.05, 0.52], [0, 0.5]]],
  ['japon', [[0.255, 0.1], [0.285, 0.09], [0.29, 0.14], [0.27, 0.22], [0.25, 0.27], [0.235, 0.24], [0.25, 0.17]]],
  ['filipinas', [[0.2, 0.42], [0.225, 0.4], [0.235, 0.46], [0.215, 0.5]]],
  ['indonesia', [[0.13, 0.6], [0.24, 0.58], [0.27, 0.62], [0.17, 0.66]]],
  ['australia', [[0.02, 0.78], [0.14, 0.72], [0.25, 0.74], [0.27, 0.86], [0.19, 0.95], [0.05, 0.93]]],
  ['alaska', [[0.64, 0], [0.84, 0], [0.86, 0.1], [0.78, 0.13], [0.7, 0.09]]],
  ['norteamerica', [[0.86, 0], [1, 0], [1, 0.62], [0.95, 0.56], [0.91, 0.46], [0.9, 0.34], [0.93, 0.24], [0.88, 0.13]]],
  ['sudamerica', [[1, 0.66], [0.94, 0.7], [0.9, 0.8], [0.92, 0.92], [0.96, 1], [1, 1]]],
];
const PUNTOS = { midway: [0.53, 0.36], hawaii: [0.7, 0.5], alaska: [0.75, 0.1], california: [0.915, 0.4], fiji: [0.6, 0.76], guam: [0.3, 0.55], dutch: [0.52, 0.06] };

registrar('sotano_mapa_flechas', { mundo: 'comun', desc: 'Mapa del Pacífico de pared 3x2,2 m (océano, tierras, rejilla, rotulado) con flechas rojas discontinuas que se pierden, chinchetas con hilo y Midway con un círculo rojo; espalda en z = 0, origen en el centro.', op: { ancho: 3, alto: 2.2, flechas: true, chinchetas: true } }, (o) => {
  const p = new Pieza('sotano_mapa_flechas');
  const W = o.ancho, H = o.alto;
  const t = texturaPropia('sotano_mapa:1', null, [1024, 750], (g, w, h, r) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a8fc9'); gr.addColorStop(1, '#1d6fb0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 2; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 8, x + 28, y); g.stroke(); }
    // rejilla de meridianos y paralelos
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2;
    for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(i * w / 10, 0); g.lineTo(i * w / 10, h); g.stroke(); }
    for (let j = 1; j < 7; j++) { g.beginPath(); g.moveTo(0, j * h / 7); g.lineTo(w, j * h / 7); g.stroke(); }
    // tierras
    for (const [n, pts] of TIERRAS) {
      g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.closePath();
      g.fillStyle = n === 'australia' ? '#e0b45a' : (n === 'asia' || n === 'japon' || n === 'filipinas' || n === 'indonesia') ? '#d7c06a' : '#9ccb6a';
      g.fill(); g.strokeStyle = '#4a3a1e'; g.lineWidth = 5; g.stroke();
    }
    // Aleutianas y Hawái y atolones
    g.fillStyle = '#d9d08a'; g.strokeStyle = '#4a3a1e'; g.lineWidth = 3;
    const isla = (x, y, rr) => { g.beginPath(); g.ellipse(x * w, y * h, rr, rr * 0.7, 0.4, 0, 7); g.fill(); g.stroke(); };
    for (let i = 0; i < 8; i++) isla(0.42 + i * 0.035, 0.1 + Math.sin(i * 0.8) * 0.02, 8);
    isla(0.695, 0.5, 10); isla(0.715, 0.52, 7); isla(0.73, 0.54, 9); isla(0.68, 0.47, 6);
    isla(0.6, 0.76, 9); isla(0.62, 0.8, 7); isla(0.3, 0.55, 8); isla(0.4, 0.62, 7); isla(0.46, 0.7, 8);
    isla(0.53, 0.36, 5);   // Midway
    // rotulado
    g.fillStyle = 'rgba(255,255,255,0.62)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 78px "Times New Roman", serif'; g.fillText('PACIFIC', w * 0.52, h * 0.55); g.fillText('OCEAN', w * 0.52, h * 0.66);
    g.font = '900 34px "Times New Roman", serif';
    g.fillStyle = '#3a2a10'; g.fillText('JAPAN', w * 0.2, h * 0.19); g.fillText('ASIA', w * 0.07, h * 0.3); g.fillText('ALASKA', w * 0.76, h * 0.045);
    g.fillText('U.S.A.', w * 0.955, h * 0.3); g.fillText('AUSTRALIA', w * 0.15, h * 0.835);
    g.font = '800 26px sans-serif'; g.fillStyle = '#fff'; g.fillText('HAWAII', w * 0.695, h * 0.595);
    // brújula
    g.save(); g.translate(w * 0.84, h * 0.84); g.strokeStyle = '#fff6dc'; g.fillStyle = '#fff6dc'; g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, 44, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(0, -62); g.lineTo(10, 0); g.lineTo(0, 62); g.lineTo(-10, 0); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-62, 0); g.lineTo(0, 9); g.lineTo(62, 0); g.lineTo(0, -9); g.closePath(); g.fill();
    g.font = '900 24px sans-serif'; g.fillText('N', 0, -80); g.restore();
    // Midway: círculo rojo
    g.strokeStyle = '#ff2d2d'; g.lineWidth = 7; g.beginPath(); g.arc(0.53 * w, 0.36 * h, 30, 0, 7); g.stroke();
    g.fillStyle = '#fff6dc'; g.font = '900 26px sans-serif'; g.fillText('MIDWAY?', 0.53 * w, 0.36 * h + 52);
    // marco de la carta
    g.strokeStyle = '#f6efd2'; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16);
  }, 1);
  p.plano({ tam: [W, H], en: [0, 0, 0.004], textura: t, funde: true });
  const X = (fx) => (fx - 0.5) * W, Y = (fy) => (0.5 - fy) * H;
  const R = '#e8242c';
  if (o.flechas) {
    const fl = p.parte('flechas', { en: [0, 0, 0.012] });
    const flecha = (a, c, b, dash) => {   // curva cuadrática de a a b con control c (fracciones)
      const pt = (k) => { const m = 1 - k; return [m * m * a[0] + 2 * m * k * c[0] + k * k * b[0], m * m * a[1] + 2 * m * k * c[1] + k * k * b[1]]; };
      const N = 18;
      let i = 0;
      while (i < N) {
        const largo = dash ? 2 : N;
        const fin = Math.min(i + largo, N - 1);
        if (fin > i) {
          const puntos = [];
          for (let k = i; k <= fin; k++) { const [x, y] = pt(k / N); puntos.push([X(x), Y(y), 0]); }
          fl.tubo({ puntos, radio: 0.026, color: R, tramos: 10 });
        }
        i += dash ? 3 : N;
      }
      const [xa, ya] = pt(0.9), [xb, yb] = pt(1), ang = Math.atan2(Y(yb) - Y(ya), X(xb) - X(xa));
      const cab = fl.parte('cab' + fl._hijos.length, { en: [X(b[0]), Y(b[1]), 0], gira: [0, 0, (ang * 180) / Math.PI - 90] });
      cab.cilindro({ radio: 0.12, radio2: 0, alto: 0.24, lados: 3, en: [0, -0.1, 0], color: R, escala: [1, 1, 0.12] });
    };
    // salen de Japón y de las Marianas y no llegan a ningún sitio claro
    flecha([0.3, 0.17], [0.42, 0.14], [0.62, 0.2], false);
    flecha([0.29, 0.22], [0.5, 0.26], [0.78, 0.33], false);
    flecha([0.28, 0.27], [0.45, 0.46], [0.66, 0.55], true);
    flecha([0.27, 0.3], [0.38, 0.55], [0.46, 0.78], true);
    flecha([0.3, 0.2], [0.48, 0.02], [0.72, 0.04], true);
  }
  if (o.chinchetas) {
    const ch = p.parte('chinchetas', { en: [0, 0, 0.012] });
    const pin = (n, c) => {
      const [fx, fy] = PUNTOS[n];
      ch.cilindro({ radio: 0.016, alto: 0.05, lados: 6, en: [X(fx), Y(fy), 0.002], gira: [90, 0, 0], color: '#cfd3dc', sombra: false });
      ch.esfera({ radio: 0.045, en: [X(fx), Y(fy), 0.055], lados: 10, color: c });
    };
    const lista = [['hawaii', '#e8242c'], ['alaska', '#ffd23f'], ['california', '#3a8dff'], ['fiji', '#4fd16b'], ['dutch', '#ff7a1a'], ['midway', '#f6f6f6']];
    for (const [n, c] of lista) pin(n, c);
    // hilo entre chinchetas
    const hilo = (a, b) => ch.tubo({ puntos: [[X(PUNTOS[a][0]), Y(PUNTOS[a][1]), 0.05], [X(PUNTOS[b][0]), Y(PUNTOS[b][1]), 0.05]], radio: 0.006, curva: false, color: '#ffb0b0', tapas: false, tinta: false, sombra: false });
    hilo('hawaii', 'alaska'); hilo('hawaii', 'california'); hilo('hawaii', 'fiji');
  }
  return p.fin();
});
