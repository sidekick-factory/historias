// Pieza «campo-bomba»: molino de agua americano (bomba de viento) con torre de celosía de 8 m, rueda de aspas que gira sola,
// cola y abrevadero de madera al pie. partes.rueda gira en Z. La rueda mira a +Z; la cola, hacia −Z. Origen: centro de la base.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campo-bomba', { mundo: 'comun', desc: 'Molino de bomba de viento americano de torre de celosía (8 m), rueda de aspas (partes.rueda) y abrevadero.', op: { alto: 8, color: '#8e9bb0', aspas: '#e8e0cc', velocidad: 0.12, lado: 1 } }, (o) => {
  const p = new Pieza('campo-bomba');
  const H = o.alto, base = 1.1, top = 0.34;
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const en = (i, y) => { const k = 1 - y / H, a = top + (base - top) * k; return [esq[i][0] * a, y, esq[i][1] * a]; };
  for (let i = 0; i < 4; i++) p.tubo({ puntos: [en(i, 0), en(i, H)], radio: 0.055, lados: 5, curva: false, color: o.color });
  const niveles = [0, 2.2, 4.2, 6.0, H];
  for (let n = 0; n < niveles.length; n++) {
    if (n > 0) for (let i = 0; i < 4; i++) p.tubo({ puntos: [en(i, niveles[n]), en((i + 1) % 4, niveles[n])], radio: 0.03, lados: 4, curva: false, color: o.color });
    if (n < niveles.length - 1) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, s = n % 2; p.tubo({ puntos: [en(s ? i : j, niveles[n]), en(s ? j : i, niveles[n + 1])], radio: 0.022, lados: 4, curva: false, color: tono(o.color, 0.9) }); }
  }
  // tubo de la bomba y plataforma
  p.cilindro({ radio: 0.05, alto: H, lados: 8, color: '#5f6a7c' });
  p.caja({ tam: [1.0, 0.1, 1.0], en: [0, H, 0], color: '#6b4a2e' });
  // cabezal, cola y rueda
  p.caja({ tam: [0.4, 0.36, 0.9], en: [0, H + 0.1, 0], color: '#5f6a7c' });
  p.caja({ tam: [0.1, 0.1, 2.5], en: [0, H + 0.2, -1.6], color: '#5f6a7c' });
  p.caja({ tam: [0.04, 0.95, 1.1], en: [0, H + 0.0, -2.9], color: '#d6453a' });
  p.caja({ tam: [0.05, 0.3, 1.1], en: [0, H + 0.95, -2.9], color: '#f2c230', funde: true });
  const rueda = p.parte('rueda', { en: [0, H + 0.38, 0.6] });
  const R = 1.55, r0 = 0.35, N = 18;
  const aro = (rad, grosor) => { const pts = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; pts.push([Math.cos(a) * rad, Math.sin(a) * rad, 0]); } rueda.tubo({ puntos: pts, radio: grosor, lados: 5, cerrado: true, curva: true, color: '#6a7488' }); };
  aro(R, 0.03); aro(r0, 0.04); aro(R * 0.62, 0.02);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * 360, rad = (a * Math.PI) / 180, rm = (R + r0) / 2;
    rueda.caja({ tam: [R - r0, 0.2, 0.03], en: [Math.cos(rad) * rm, Math.sin(rad) * rm, 0.02 * (i % 2)], gira: [0, 0, a], centro: true, color: i % 2 ? o.aspas : tono(o.aspas, 0.9) });
  }
  rueda.cilindro({ radio: 0.2, alto: 0.3, lados: 10, gira: [90, 0, 0], centro: true, color: '#5f6a7c' });
  p.anima((t, g) => { g.userData.partes.rueda.rotation.z = -t * o.velocidad * Math.PI * 2; });
  // abrevadero y caño
  const ab = new Pieza('abrevadero');
  ab.cilindro({ radio: 1.15, alto: 0.75, lados: 18, textura: tex.tablones({ color: '#8a5a33', tablas: 8, metros: 1.4 }) });
  for (const y of [0.15, 0.55]) ab.cilindro({ radio: 1.17, alto: 0.05, lados: 18, en: [0, y, 0], color: '#3f3f4a' });
  ab.cilindro({ radio: 1.04, alto: 0.02, lados: 18, en: [0, 0.68, 0], color: '#4fa8e6', tinta: false });
  p.pon(ab.fin(), { en: [2.3 * o.lado, 0, 0.9] });
  p.tubo({ puntos: [[0.0, 1.5, 0.06], [0.9 * o.lado, 1.5, 0.3], [1.8 * o.lado, 1.2, 0.8], [2.1 * o.lado, 0.9, 0.9]], radio: 0.045, lados: 6, color: '#5f6a7c' });
  return p.fin();
});
