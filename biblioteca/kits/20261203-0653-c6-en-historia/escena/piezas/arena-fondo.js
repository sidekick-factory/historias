// El fondo del corte: lecho con sus capas de sedimento, el telón de agua con rayos de luz y el cristal frontal con la línea del agua.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';
import { azar, tono } from '../motor/src/util.js';

// Lecho del mar. Origen en y = −5,5 (la superficie del lecho), cara frontal en z = +1,5 local; 90 m de ancho, 30 de fondo.
registrar('arena_lecho', { mundo: 'comun', desc: 'Lecho del mar en corte: cuatro capas de sedimento (arena, ocre, óxido, violeta) de 90 m de ancho; la superficie arenosa en y = 0 local y la cara frontal en z = +1,5.', op: { ancho: 90, fondo: 40 } }, (o) => {
  const p = new Pieza('arena_lecho', { tinta: 'edificio' });
  const capas = [['#f2c14e', 1.3], ['#d8742e', 1.3], ['#8e4a38', 1.5], ['#51397f', 2.4]];
  let y = 0;
  const zc = 1.5 - o.fondo / 2;
  const r = azar(5);
  for (const [c, h] of capas) {
    p.caja({ tam: [o.ancho, h, o.fondo], en: [0, y - h, zc], color: c });
    y -= h;
  }
  // guijarros, conchas y una espiral en el corte
  y = 0;
  for (let i = 0; i < 70; i++) {
    const x = r.entre(-40, 40), yy = -r.entre(0.25, 6.2);
    const tonos = ['#f6e6ee', '#6b3b2a', '#a9582f', '#2c1f4d', '#d9b0e6'];
    p.esfera({ radio: r.entre(0.09, 0.2), lados: 8, en: [x, yy, 1.52], escala: [1.25, 0.65, 0.16], color: tonos[Math.floor(r() * tonos.length)] });
  }
  // suavizar la superficie del lecho con ondulaciones de arena (primer término, sin tapar el corte)
  for (let i = 0; i < 26; i++) {
    p.esfera({ radio: r.entre(0.6, 1.0), lados: 10, en: [r.entre(-36, 36), 0.0, r.entre(-8, 1.0)], escala: [1.8, 0.14, 1], color: tono('#f6d98f', r.entre(0.95, 1.05)), tinta: false });
  }
  return p.fin();
});

// Telón de agua: panel vertical con degradado y rayos de luna; 18 m de ancho × 5,6 de alto (cinco juntos cubren el fondo).
const telon = () => texturaPropia('arena-telon', null, 512, (g, w, h) => {
  const d = g.createLinearGradient(0, 0, 0, h);
  d.addColorStop(0, '#4cc4ff'); d.addColorStop(0.35, '#1f86e6'); d.addColorStop(1, '#13307f');
  g.fillStyle = d; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(190,240,255,0.20)';
  for (const [x, a] of [[70, 80], [210, 60], [330, 90], [450, 50]]) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a, 0); g.lineTo(x + a - 110, h); g.lineTo(x - 110 - a * 0.1, h); g.closePath(); g.fill();
  }
});
registrar('arena_telon', { mundo: 'comun', desc: 'Telón de agua (tira de 90 m × 5,6 m, la cara a +Z, de y = −5,6 a 0 local) que se ilumina solo.', op: { ancho: 90, alto: 5.6 } }, (o) => {
  const p = new Pieza('arena_telon', { tinta: 'suelo' });
  const t = telon(), n = Math.round(o.ancho / 18);
  for (let i = 0; i < n; i++) p.plano({ tam: [o.ancho / n, o.alto], en: [-o.ancho / 2 + (i + 0.5) * (o.ancho / n), o.alto / 2, 0], textura: t, emite: true, fuerza: 0.95, sombra: false, tinta: false });
  return p.fin();
});

// Cristal frontal del tanque con el borde luminoso de la línea del agua. Origen en y = 0 (el agua), cara en z = 0.
registrar('arena_cristal', { mundo: 'comun', desc: 'Cristal azul translúcido de 90 m × 5,6 m bajo la línea del agua (y = −5,6..0) con la línea de agua blanca arriba.', op: { ancho: 90, alto: 5.6, opacidad: 0.16 } }, (o) => {
  const p = new Pieza('arena_cristal', { tinta: 'suelo' });
  p.cristal({ tam: [o.ancho, o.alto], en: [0, -o.alto / 2, 0], color: '#3aa0ff', opacidad: o.opacidad });
  p.caja({ tam: [o.ancho, 0.07, 0.1], en: [0, -0.035, 0], color: '#f4fcff', emite: '#cfefff', fuerza: 1.5, tinta: false, sombra: false });
  return p.fin();
});
