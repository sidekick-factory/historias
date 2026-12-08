// corte_pecera: la caja del corte, como un dibujo de libro de texto. Va en coordenadas del mundo (ponla en [0, 0, 0]):
//   - el subsuelo cortado bajo el fondo del mar (y = lecho … profundo): cuatro estratos ondulados con guijarros y fósiles,
//     cuya cara de arriba es el fondo de arena (y = lecho);
//   - el agua: un cristal azul con degradado (más claro arriba) en la cara del corte (z = frente − 0,03), la cara de abajo
//     de la superficie (clara), la pared del fondo (z = −fondo) y las de los lados pintadas de azul que se oscurece;
//   - la línea de la superficie (parte `espuma`, se desliza sola) y los rayos de sol que entran en el agua (parte `rayos`).
// El mar de arriba (la superficie vista desde fuera) lo pone el plató con la pieza `mar` del kit.
import { Pieza, registrar, texturaPropia, tex, util } from '../motor/src/motor.js';

const { azar, tono, rgba } = util;
const mod = (a, b) => ((a % b) + b) % b;

function texAgua() {
  return texturaPropia('corte-agua-cristal', null, [8, 256], (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h);
    d.addColorStop(0, 'rgba(150, 232, 255, 0.20)');
    d.addColorStop(0.08, 'rgba(110, 210, 255, 0.30)');
    d.addColorStop(0.5, 'rgba(40, 150, 235, 0.42)');
    d.addColorStop(1, 'rgba(14, 60, 170, 0.5)');
    g.clearRect(0, 0, w, h); g.fillStyle = d; g.fillRect(0, 0, w, h);
  });
}

function texPared(ancho) {
  return texturaPropia(`corte-agua-pared-${ancho}`, null, [512, 256], (g, w, h, r) => {
    const d = g.createLinearGradient(0, 0, 0, h);
    d.addColorStop(0, '#6fd6ff'); d.addColorStop(0.35, '#2f9be8'); d.addColorStop(1, '#123f9e');
    g.fillStyle = d; g.fillRect(0, 0, w, h);
    // rayos de luz que bajan
    for (let i = 0; i < 7; i++) {
      const x = r() * w, a = r.entre(18, 46);
      g.fillStyle = 'rgba(210, 245, 255, 0.10)';
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a * 0.4, 0); g.lineTo(x + a * 1.6 + 40, h); g.lineTo(x + 40, h); g.fill();
    }
    // siluetas lejanas de rocas y algas, azul oscuro
    g.fillStyle = 'rgba(16, 52, 140, 0.55)';
    for (let i = 0; i < 12; i++) {
      const x = r() * w, rw = r.entre(20, 60), rh = r.entre(10, 40);
      g.beginPath(); g.ellipse(x, h, rw, rh, 0, Math.PI, 0); g.fill();
    }
    g.strokeStyle = 'rgba(18, 70, 150, 0.6)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const x = r() * w, hh = r.entre(30, 90);
      g.beginPath(); g.moveTo(x, h); g.bezierCurveTo(x + 10, h - hh * 0.3, x - 10, h - hh * 0.6, x + 4, h - hh); g.stroke();
    }
    // burbujitas
    g.fillStyle = 'rgba(220, 250, 255, 0.45)';
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * w, r() * h * 0.8, r.entre(1.5, 4), 0, 7); g.fill(); }
  });
}

function texEstrato(color, semilla, motas) {
  return texturaPropia(`corte-estrato-${color}-${semilla}`, 4, 256, (g, w, h, r) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      g.fillStyle = rgba(tono(color, r.entre(0.86, 1.12)), 0.55);
      g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(16, 48), r.entre(4, 12), 0, 0, 7); g.fill();
    }
    for (let i = 0; i < motas; i++) {
      g.fillStyle = rgba(tono(color, r.entre(0.55, 0.75)), 0.8);
      g.beginPath(); g.arc(r() * w, r() * h, r.entre(1.5, 4), 0, 7); g.fill();
    }
  }, semilla);
}

registrar('corte_pecera', {
  mundo: 'comun',
  desc: 'Caja del corte del fondo del mar (24 m de ancho): subsuelo en estratos, fondo de arena, agua en cristal azul con degradado, paredes azules, línea de superficie y rayos de sol. En coordenadas del mundo.',
  op: { ancho: 24, fondo: 3, frente: 0.53, superficie: 0.6, lecho: -6, profundo: -16, charco: [0, 4.5, 2.5], colorCharco: '#ffcf7a', fuerzaCharco: 3, semilla: 4 },
}, (o) => {
  const p = new Pieza('corte_pecera');
  const r = azar(o.semilla);
  const W = o.ancho, Z0 = -o.fondo, Z1 = o.frente, D = Z1 - Z0, zc = (Z0 + Z1) / 2, S = o.superficie, Y0 = o.lecho;
  // --- estratos del subsuelo (extrusiones a lo largo de Z; su cara del corte en z = frente) ---
  const ola = (a, f, ph) => (x) => a * Math.sin(x * f + ph);
  const bordes = [
    () => Y0,
    (x) => Y0 - 1.15 + ola(0.16, 0.7, 1)(x),
    (x) => Y0 - 2.6 + ola(0.28, 0.42, 2)(x) + ola(0.08, 1.7, 0.3)(x),
    (x) => Y0 - 4.4 + ola(0.32, 0.33, 0.5)(x),
    () => o.profundo,
  ];
  const colores = ['#f3c86a', '#d89a4c', '#b46a3e', '#7d6c9a'];
  const N = 24;
  for (let i = 0; i < 4; i++) {
    const arriba = [], abajo = [];
    for (let k = 0; k <= N; k++) { const x = -W / 2 + (W * k) / N; arriba.push([x, bordes[i](x)]); abajo.push([x, bordes[i + 1](x)]); }
    const forma = [...abajo, ...arriba.reverse()];
    p.extrusion({ forma, fondo: D, en: [0, 0, zc], textura: texEstrato(colores[i], 10 + i, i === 3 ? 70 : 40), tinte: '#ffffff', sombra: i === 0 });
  }
  // guijarros, conchas y un fósil metidos en la cara del corte de los estratos
  for (let i = 0; i < 26; i++) {
    const x = r.entre(-W / 2 + 0.6, W / 2 - 0.6), capa = 1 + Math.floor(r() * 3);
    const y = (bordes[capa](x) + bordes[capa + 1](x)) / 2 + r.entre(-0.3, 0.3);
    p.esfera({ radio: r.entre(0.1, 0.26), lados: 7, plana: true, en: [x, y, Z1 - 0.02], escala: [1.4, 0.75, 0.25], color: tono(colores[capa], r.entre(0.55, 0.72)), sombra: false });
  }
  for (const [x, capa] of [[-7.5, 2], [3.2, 1], [8.4, 3], [-2.6, 3]]) {
    const y = (bordes[capa](x) + bordes[capa + 1](x)) / 2;
    const pts = [];
    for (let k = 0; k <= 30; k++) { const a = k * 0.42, rr = 0.03 + k * 0.011; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr, Z1 + 0.012]); }
    p.esfera({ radio: 0.38, lados: 14, en: [x, y, Z1 - 0.02], escala: [1, 1, 0.08], color: '#efe2c6', sombra: false });
    p.tubo({ puntos: pts, radio: 0.025, lados: 4, color: '#8a6a4a', tinta: false, sombra: false });
  }
  // --- el agua ---
  const Hw = S - Y0;
  p.plano({ tam: [W, Hw], en: [0, Y0 + Hw / 2, Z1 - 0.03], textura: texAgua(), cristal: 1, sombra: false });
  // la cara de abajo de la superficie, vista desde dentro del agua
  p.plano({ suelo: true, tam: [W, D], en: [0, S - 0.006, zc], gira: [180, 0, 0], color: '#8fe6ff', emite: '#3fb6f0', fuerza: 0.5, sombra: false, tinta: false });
  // pared del fondo y paredes de los lados
  const pared = texPared(W);
  p.plano({ tam: [W, Hw], en: [0, Y0 + Hw / 2, Z0 + 0.01], textura: pared, emite: true, fuerza: 1.0, tinta: false });
  p.plano({ tam: [D, Hw], en: [-W / 2 + 0.01, Y0 + Hw / 2, zc], gira: [0, 90, 0], textura: pared, emite: true, fuerza: 0.9, tinta: false });
  p.plano({ tam: [D, Hw], en: [W / 2 - 0.01, Y0 + Hw / 2, zc], gira: [0, -90, 0], textura: pared, emite: true, fuerza: 0.9, tinta: false });
  // la línea de la superficie en la cara del corte (ondulada; se desliza sola)
  const lam = 1.6, esp = p.parte('espuma', { en: [0, S, Z1 + 0.02] });
  const pts = [];
  for (let x = -W / 2 - lam; x <= W / 2 + lam + 0.001; x += lam / 8) pts.push([x, 0.035 * Math.sin((x / lam) * Math.PI * 2), 0]);
  esp.tubo({ puntos: pts, radio: 0.036, lados: 6, color: '#effcff', emite: '#bff0ff', fuerza: 0.35, sombra: false, tramos: pts.length * 3 });
  // rayos de sol que entran por la superficie (cristal cálido, sin tinta)
  const rayos = p.parte('rayos', { en: [0, 0, 0] });
  for (const [x, z, a, w0, w1] of [[-4.2, -1.4, 14, 0.7, 1.8], [-1.6, -2.4, 10, 0.5, 1.4], [2.4, -1.8, 12, 0.8, 2.0], [5.6, -2.8, 16, 0.6, 1.6], [-8, -3.2, 12, 0.6, 1.5], [8.8, -2.2, 14, 0.7, 1.7]]) {
    const L = Hw - 0.05, dx = Math.tan((a * Math.PI) / 180) * L;
    rayos.extrusion({ forma: [[x - w0 / 2, S - 0.03], [x + w0 / 2, S - 0.03], [x + dx + w1 / 2, Y0 + 0.4], [x + dx - w1 / 2, Y0 + 0.4]], fondo: 0.01, en: [0, 0, Math.max(z, Z0 + 0.4)], color: '#fff3c4', emite: '#ffe8a0', fuerza: 0.35, cristal: 0.13, sombra: false });
  }
  // el charco de luz cálida que entra desde arriba
  if (o.charco) p.luz({ en: o.charco, color: o.colorCharco, fuerza: o.fuerzaCharco, alcance: 16 });
  p.anima((t, g) => {
    const e = g.userData.partes.espuma;
    if (e) e.position.x = mod(t * 0.45, lam);
  });
  return p.fin();
});
