// Mástil de radio de celosía, a franjas rojas y blancas, con balizas rojas que parpadean (partes.baliza).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('base_mastil', {
  mundo: 'actual',
  desc: 'Mástil de radio de celosía triangular de `alto` m, a franjas rojas y blancas, con baliza roja que parpadea arriba.',
  op: { alto: 16, radio: 0.4 },
}, (o) => {
  const p = new Pieza('base_mastil');
  const H = o.alto, R = o.radio, tramo = 2, n = Math.round(H / tramo);
  const pie = [0, 1, 2].map((i) => [Math.cos((i * 2 * Math.PI) / 3) * R, Math.sin((i * 2 * Math.PI) / 3) * R]);
  for (let k = 0; k < n; k++) {
    const col = k % 2 ? '#f3f1ea' : '#d8322f', y0 = k * tramo, y1 = y0 + tramo;
    for (const [x, z] of pie) p.cilindro({ radio: 0.035, alto: tramo, lados: 5, en: [x, y0, z], color: col, funde: k > 0 });
    for (let i = 0; i < 3; i++) { const [ax, az] = pie[i], [bx, bz] = pie[(i + 1) % 3]; p.tubo({ puntos: [[ax, y0, az], [bx, y1, bz]], radio: 0.015, lados: 4, curva: false, color: col, funde: true }); }
  }
  const baliza = p.parte('baliza', { en: [0, H + 0.12, 0] });
  baliza.esfera({ radio: 0.13, emite: '#ff2a2a', fuerza: 5, sombra: false });
  p.cilindro({ radio: 0.18, alto: 0.08, lados: 8, en: [0, H, 0], color: '#3a3d4a' });
  p.anima((t, g) => { const b = g.userData.partes.baliza; if (b) b.visible = (t % 1.6) < 0.8; });
  return p.fin();
});
