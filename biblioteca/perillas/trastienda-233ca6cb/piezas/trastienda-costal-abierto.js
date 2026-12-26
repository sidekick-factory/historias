// Costal de arpillera abierto, de pie, con la boca arremangada bien visible y un fondo oscuro, listo para que le caigan
// rondanas; el rótulo MERCHANTS NATIONAL BANK pintado en el vientre. `llenura` = rondanas ya dentro (asoman por la boca).
// Mira a +Z; el origen es el centro de la base (0,62 m de alto, boca de 0,42 m).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { montonRondanas } from './trastienda-rondanas.js';

// Lienzo que se enrolla en el torno: la arpillera con el rótulo en el sitio que mira a +Z (u = 0,25 al girar 90°).
function texCostal(color) {
  return texturaPropia('trastienda-costal-abierto-' + color, null, [1024, 512], (g, w, h, r) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(70,40,10,0.16)'; g.lineWidth = 1.5;
    for (let i = 0; i < w; i += 7) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }
    for (let i = 0; i < h; i += 7) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(110,70,30,${r.entre(0.05, 0.14)})`; g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(8, 30), r.entre(5, 18), r() * 3, 0, 7); g.fill(); }
    // rótulo centrado en u = 0,25 y en el vientre (v ≈ 0,45 desde abajo; el lienzo tiene el arriba en y = 0)
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#15100d'; g.strokeStyle = '#15100d'; g.lineWidth = 3;
    const cx = w * 0.25;
    [['MERCHANTS', 56, 0.40], ['NATIONAL', 62, 0.54], ['BANK', 74, 0.70]].forEach(([l, t, fy]) => {
      g.font = `900 ${t}px Nunito, sans-serif`; g.fillText(l, cx, h * fy); g.strokeText(l, cx, h * fy);
    });
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) { g.beginPath(); g.ellipse(cx + (r() - 0.5) * 300, h * 0.35 + r() * h * 0.45, r.entre(1.5, 4), r.entre(1, 3), 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-over';
  });
}

registrar('trastienda_costal_abierto', {
  mundo: 'dinero',
  desc: 'Costal abierto de pie (0,62 m) con la boca arremangada y oscura, rotulado MERCHANTS NATIONAL BANK; listo para recibir rondanas.',
  op: { color: '#d9b678', llenura: 0 },
}, (o) => {
  const p = new Pieza('trastienda_costal_abierto');
  const H = 0.62, r = 0.27;
  // perfil con puntos a alturas regulares (v del lienzo = índice / (n-1))
  const ys = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.58];
  const rs = [0.14, 0.24, 0.285, 0.29, 0.27, 0.235, 0.215];
  const perfil = ys.map((y, i) => [rs[i], y]);
  p.torno({ perfil, lados: 18, gira: [0, -90, 0], textura: texCostal(o.color), tinte: '#ffffff' });
  // boca arremangada: un rollo de tela alrededor del borde
  p.torno({ perfil: [[0.2, 0.55], [0.245, 0.6], [0.255, 0.65], [0.23, 0.69], [0.19, 0.66], [0.2, 0.6]], lados: 18, color: '#c9a064' });
  // fondo oscuro de la boca (se ve desde arriba)
  p.cilindro({ radio: 0.19, alto: 0.01, lados: 18, en: [0, 0.6, 0], color: '#2a1b12' });
  if (o.llenura > 0) montonRondanas(p, { n: Math.round(o.llenura), R: 0.036, radioMonton: 0.15, altoMonton: 0.07, y0: 0.6, semilla: 5 });
  return p.fin();
});
