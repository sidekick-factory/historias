// Tira de papel picado (banderitas de papel con recortes) tendida a lo largo de X: `en` = altura de los extremos, cuelga `caida` en el centro.
// Opciones: largo 6, n 14, caida 0.4, alto 0.34 (de cada banderita), colores.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const papel = (c) => texturaPropia('fiesta-papelpicado:' + c, null, [256, 200], (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h - 18);
  for (let i = 8; i >= 0; i--) { const x = (i / 8) * w; g.lineTo(x, h - 18 + (i % 2 ? 0 : 18)); }
  g.closePath(); g.fill();
  g.globalCompositeOperation = 'destination-out';
  const rombo = (x, y, s) => { g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s); g.lineTo(x - s, y); g.closePath(); g.fill(); };
  rombo(w / 2, h * 0.42, 34);
  for (const dx of [-80, 80]) rombo(w / 2 + dx, h * 0.4, 16);
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(30 + i * 39, 26, 8, 0, 7); g.fill(); }
  for (let i = 0; i < 5; i++) rombo(50 + i * 39, h - 38, 8);
  g.globalCompositeOperation = 'source-over';
});

registrar('fiesta_papelpicado', { mundo: 'comun', desc: 'Tira de papel picado de colores colgada a lo largo de X (recortes con agujeros reales). `en` = altura de los extremos.',
  op: { largo: 6, n: 14, caida: 0.4, alto: 0.34, colores: ['#ff2e7e', '#ffb800', '#00b8a9', '#7b2ff7', '#ff6b1a', '#2d9cff'] } }, (o) => {
  const p = new Pieza('fiesta_papelpicado');
  const L = o.largo, y = (x) => -o.caida * (1 - Math.pow((2 * x) / L, 2));
  const pts = []; for (let i = 0; i <= 12; i++) { const x = -L / 2 + (i * L) / 12; pts.push([x, y(x), 0]); }
  p.tubo({ puntos: pts, radio: 0.01, lados: 4, color: '#3f4254', tinta: false, sombra: false });
  const w = (L / o.n) * 0.92;
  for (let i = 0; i < o.n; i++) {
    const x = -L / 2 + ((i + 0.5) * L) / o.n;
    p.plano({ tam: [w, o.alto], en: [x, y(x) - 0.015 - o.alto / 2, 0], textura: papel(o.colores[i % o.colores.length]), alfa: 0.5, dobleCara: true, tinta: false, sombra: false });
  }
  return p.fin();
});
