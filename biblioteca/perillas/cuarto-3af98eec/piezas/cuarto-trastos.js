// Trastos de escritorio y de suelo del cuarto: taza, latas, cajas de pizza, cables y un póster. Todo con prefijo cuarto_.
import { Pieza, texturaPropia, util, registrar } from '../motor/src/motor.js';

registrar('cuarto_taza', {
  mundo: 'actual',
  desc: 'Taza de café de 9 cm con asa y café dentro (rosa fuerte por defecto).',
  op: { color: '#ff3f8e', cafe: '#3b2112' },
}, (o) => {
  const p = new Pieza('cuarto_taza');
  p.cilindro({ radio: 0.042, alto: 0.095, lados: 16, color: o.color });
  p.cilindro({ radio: 0.034, alto: 0.004, lados: 16, en: [0, 0.088, 0], color: o.cafe, funde: true });
  p.caja({ tam: [0.03, 0.012, 0.012], en: [0.052, 0.07, 0], color: o.color, centro: false });
  p.caja({ tam: [0.012, 0.05, 0.012], en: [0.064, 0.025, 0], color: o.color, funde: true });
  p.caja({ tam: [0.03, 0.012, 0.012], en: [0.052, 0.015, 0], color: o.color, funde: true });
  return p.fin();
});

registrar('cuarto_latas', {
  mundo: 'actual',
  desc: 'Tres latas de bebida energética (azul eléctrico y plata), una caída.',
  op: { color: '#18a8ff', n: 3 },
}, (o) => {
  const p = new Pieza('cuarto_latas');
  const pos = [[0, 0, 0, 0], [0.075, 0, 0.03, 0], [-0.07, 0.033, 0.05, 90]];
  pos.slice(0, o.n).forEach(([x, y, z, tumba], i) => {
    if (tumba) { p.cilindro({ radio: 0.033, alto: 0.12, lados: 14, en: [x, 0.033, z], gira: [0, 25, 90], color: o.color }); return; }
    p.cilindro({ radio: 0.033, alto: 0.12, lados: 14, en: [x, y, z], color: i === 1 ? '#ff3f8e' : o.color });
    p.cilindro({ radio: 0.034, alto: 0.012, lados: 14, en: [x, y + 0.108, z], color: '#d4d8e2', funde: true });
    p.cilindro({ radio: 0.034, alto: 0.03, lados: 14, en: [x, y + 0.03, z], color: '#f6f6fa', funde: true });
  });
  return p.fin();
});

registrar('cuarto_cajas_pizza', {
  mundo: 'actual',
  desc: 'Pila de tres cajas de pizza de cartón (0,4 m) torcidas, con la de arriba abierta.',
  op: { color: '#ead6b0' },
}, (o) => {
  const p = new Pieza('cuarto_cajas_pizza');
  p.caja({ tam: [0.42, 0.05, 0.42], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.4, 0.045, 0.4], en: [0.01, 0.05, 0.01], gira: [0, 14, 0], color: util.tono(o.color, 0.93) });
  p.caja({ tam: [0.42, 0.05, 0.42], en: [-0.01, 0.095, 0], gira: [0, -9, 0], color: o.color });
  p.caja({ tam: [0.15, 0.002, 0.15], en: [0, 0.146, 0], color: '#d9342a', funde: true, gira: [0, 20, 0] });
  const tapa = p.parte('tapa', { en: [0, 0.145, -0.21], gira: [-70, 0, 0] });
  tapa.caja({ tam: [0.42, 0.012, 0.4], en: [0, 0, 0.2], color: util.tono(o.color, 1.05) });
  return p.fin();
});

registrar('cuarto_cables', {
  mundo: 'actual',
  desc: 'Cables negros, azules y rosas que serpentean por el suelo desde la mesa hasta la pared (en coordenadas del plató: ponla en [0,0,0]).',
  op: { desde: [-1.6, 0, -0.9], hasta: [-2.7, 0, -2.45] },
}, (o) => {
  const p = new Pieza('cuarto_cables');
  const [a, b] = [o.desde, o.hasta];
  const colores = ['#1b1c26', '#2d7be0', '#e0357a'];
  colores.forEach((c, i) => {
    const d = (i - 1) * 0.07;
    p.tubo({ puntos: [[a[0] + d, 0.012, a[2]], [a[0] - 0.35 + d, 0.012, a[2] - 0.2 - d], [a[0] - 0.3, 0.012, (a[2] + b[2]) / 2 + d], [b[0] + 0.3 - d, 0.012, b[2] + 0.35], [b[0] + d * 0.3, 0.012, b[2]]], radio: 0.011, curva: true, color: c, tinta: false });
  });
  return p.fin();
});

registrar('cuarto_poster', {
  mundo: 'actual',
  desc: 'Póster de pared de 0,6 × 0,85 m con un candado amarillo sobre fondo violeta y el texto SEGURIDAD (trasera en z = 0, origen en su centro).',
  op: { ancho: 0.6, alto: 0.85, texto: 'SEGURIDAD', fondo: '#6a3fd6' },
}, (o) => {
  const p = new Pieza('cuarto_poster');
  const t = texturaPropia('cuarto_poster:' + o.texto + o.fondo, null, [384, 544], (g, w, h) => {
    g.fillStyle = o.fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.10)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w / 2, 230, 70 + i * 34, 0, 7); g.fill(); }
    g.fillStyle = '#ffd43b'; g.fillRect(w / 2 - 92, 210, 184, 150);
    g.strokeStyle = '#ffd43b'; g.lineWidth = 30; g.beginPath(); g.arc(w / 2, 210, 62, Math.PI, 0); g.stroke();
    g.fillStyle = '#4a2a9a'; g.beginPath(); g.arc(w / 2, 276, 22, 0, 7); g.fill(); g.fillRect(w / 2 - 8, 276, 16, 52);
    g.fillStyle = '#ffffff'; g.font = '900 54px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let s = 54; while (g.measureText(o.texto).width > w - 40) { s -= 2; g.font = `900 ${s}px Nunito, sans-serif`; }
    g.fillText(o.texto, w / 2, 452);
    g.fillStyle = '#ff3f8e'; g.fillRect(40, 492, w - 80, 10);
  });
  p.caja({ tam: [o.ancho + 0.03, o.alto + 0.03, 0.01], en: [0, -o.alto / 2 - 0.015, -0.004], color: '#f4f0e6', centro: false });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.004], textura: t, letrero: true });
  return p.fin();
});
