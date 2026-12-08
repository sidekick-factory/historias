// Papeles oficiales del falsificador (1925): hojas color crema con la cabecera de la República, escudo, renglones, firma
// y, si van sellados, la estampa roja y un sello de lacre con cintas tricolores. Una hoja o un montón.
//   import '../piezas/taller-papeles.js';   ['taller_papeles', { en: [0, 0.78, -0.4], n: 8, sellado: true }]
// Se apoya en y = 0 (ponla a la altura del tablero). La cabecera queda hacia el fondo (−Z): se lee desde la cámara.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito';
function texPapel(sellado, semilla) {
  return texturaPropia(`taller-papel-${sellado ? 1 : 0}-${semilla}`, null, [384, 512], (g, w, h, r) => {
    g.fillStyle = '#f8eed2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#6b5638'; g.lineWidth = 4; g.strokeRect(12, 12, w - 24, h - 24);
    g.lineWidth = 1.5; g.strokeRect(20, 20, w - 40, h - 40);
    // franja tricolor arriba
    const fx = 34, fw = (w - 68) / 3;
    [['#2346b8', 0], ['#ffffff', 1], ['#d62f2f', 2]].forEach(([c, i]) => { g.fillStyle = c; g.fillRect(fx + i * fw, 30, fw, 12); });
    // escudo
    const cx = w / 2, cy = 96;
    g.fillStyle = '#2346b8'; g.strokeStyle = '#a07818'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(cx - 34, cy - 38); g.lineTo(cx + 34, cy - 38); g.lineTo(cx + 34, cy + 2);
    g.quadraticCurveTo(cx + 30, cy + 34, cx, cy + 46); g.quadraticCurveTo(cx - 30, cy + 34, cx - 34, cy + 2); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f2c230'; g.font = `900 34px ${F}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RF', cx, cy - 2);
    // cabecera
    g.fillStyle = '#3a2c1e'; g.font = `900 26px ${F}, sans-serif`; g.textBaseline = 'alphabetic';
    g.fillText('RÉPUBLIQUE', cx, 176); g.fillText('FRANÇAISE', cx, 204);
    g.fillStyle = '#7a654a'; g.font = `800 15px ${F}, sans-serif`; g.fillText('MINISTÈRE DES POSTES', cx, 228);
    // renglones
    g.fillStyle = '#9a8566';
    for (let i = 0; i < 9; i++) g.fillRect(40, 252 + i * 20, (w - 80) * (i === 8 ? 0.45 : r.entre(0.78, 1)), 7);
    // firma
    g.strokeStyle = '#1f2f7a'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(w - 170, h - 66); g.bezierCurveTo(w - 140, h - 120, w - 120, h - 30, w - 96, h - 74);
    g.bezierCurveTo(w - 80, h - 98, w - 66, h - 50, w - 40, h - 70); g.stroke();
    if (sellado) { // estampa de tinta roja, torcida
      g.save(); g.translate(118, h - 92); g.rotate(-0.28 + r.entre(-0.1, 0.1));
      g.strokeStyle = 'rgba(196,30,46,0.9)'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 58, 0, 7); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.stroke();
      g.fillStyle = 'rgba(196,30,46,0.9)'; g.font = `900 30px ${F}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RF', 0, 0);
      g.font = `900 12px ${F}, sans-serif`; g.fillText('OFFICIEL', 0, 24); g.fillText('PARIS', 0, -24);
      g.restore();
    }
  }, semilla);
}

registrar('taller_papeles', {
  mundo: 'comun',
  desc: 'Papel oficial francés de 1925 (0,42 × 0,57 m) tumbado: cabecera, escudo RF, renglones y firma; `sellado` añade estampa roja y lacre con cintas tricolores. `n` hojas en montón (la de arriba con dibujo). Se apoya en y = 0.',
  op: { n: 1, ancho: 0.42, sellado: true, desorden: 5, semilla: 1 },
}, (o) => {
  const p = new Pieza('taller_papeles');
  const W = o.ancho, H = W * 1.35, e = 0.006;
  let s = o.semilla * 7 + 3;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < o.n - 1; i++) {
    const giro = (rnd() - 0.5) * 2 * o.desorden;
    p.caja({ tam: [W, e, H], en: [(rnd() - 0.5) * 0.03, i * e, (rnd() - 0.5) * 0.03], gira: giro, color: i % 2 ? '#f3e6c2' : '#ece0bf', funde: i % 3 !== 0 });
  }
  const y = Math.max(0, o.n - 1) * e;
  const top = p.parte('hoja', { en: [0, y, 0] });
  top.caja({ tam: [W, e * 0.6, H], color: '#f8eed2' });
  top.plano({ tam: [W, H], en: [0, e * 0.6 + 0.001, 0], suelo: true, textura: texPapel(o.sellado, o.semilla), funde: true });
  if (o.sellado) {
    const sx = W * 0.3, sz = H * 0.36, yy = e * 0.6 + 0.002;
    // cintas tricolores bajo el lacre
    top.caja({ tam: [0.024, 0.003, 0.11], en: [sx - 0.016, yy, sz + 0.05], gira: 14, color: '#2346b8', sombra: false });
    top.caja({ tam: [0.024, 0.003, 0.11], en: [sx + 0.016, yy, sz + 0.05], gira: -14, color: '#d62f2f', sombra: false, funde: true });
    top.cilindro({ radio: 0.045, alto: 0.014, lados: 12, plana: true, en: [sx, yy, sz], color: '#b3202c' });
    top.cilindro({ radio: 0.028, alto: 0.006, lados: 10, en: [sx, yy + 0.014, sz], color: '#dd4a3c', funde: true });
  }
  return p.fin();
});
