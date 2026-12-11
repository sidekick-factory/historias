import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Fachada de ladrillo de la comisaría (cara en z = +grosor/2 respecto a su `en`), con puerta, ventanas encendidas,
// rótulo POLIZEI-REVIER, cornisa y chimeneas. El centro de la puerta queda en x = `puertaX` respecto al centro.
registrar('comisaria_fachada', {
  mundo: 'comun',
  desc: 'Fachada de ladrillo de comisaría berlinesa: puerta con arco, ventanas con luz, rótulo, cornisa. Mira a +Z.',
  op: { ancho: 12.6, alto: 6.6, grosor: 0.8, puertaX: -2.7, color: '#7a3042', luz: '#ffc968', texto: 'POLIZEI-REVIER' },
}, (o) => {
  const p = new Pieza('comisaria_fachada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, G = o.grosor, px = o.puertaX, f = G / 2;
  const ven = [];   // [x, y, ancho, alto] relativo al centro del muro
  for (const d of [-1.9, 4.6, 6.9]) ven.push([px + d, 1.25, 1.15, 1.6]);
  for (const d of [-2.0, 2.4, 4.6, 6.9]) ven.push([px + d, 3.7, 1.05, 1.55]);
  const huecos = [{ x: px, y: 0, ancho: 1.5, alto: 2.8, arco: true }, ...ven.map(([x, y, a, h]) => ({ x, y, ancho: a, alto: h, arco: false }))];
  p.muro({ tam: [W, H, G], en: [0, 0, 0], huecos, textura: tex.ladrillo({ color: o.color, metros: 1.2 }) });
  // zócalo de piedra y cornisa
  p.caja({ tam: [W + 0.12, 0.7, G + 0.14], en: [0, 0, 0], color: '#6d6a78' });
  p.caja({ tam: [W + 0.3, 0.22, G + 0.34], en: [0, 2.85, 0], color: '#8a8696', funde: false });
  p.caja({ tam: [W + 0.5, 0.3, G + 0.6], en: [0, H, 0], color: '#8a8696' });
  p.caja({ tam: [W + 0.2, 0.16, G + 0.3], en: [0, H + 0.3, 0], color: '#5b5868' });
  // tejado de pizarra y chimeneas
  p.caja({ tam: [W + 0.4, 1.3, G + 1.4], en: [0, H + 0.46, -0.4], textura: tex.tejas({ color: '#5a4a86' }) });
  for (const cx of [-W * 0.3, W * 0.12, W * 0.38]) p.caja({ tam: [0.7, 1.7, 0.7], en: [cx, H + 1.0, -0.8], textura: tex.ladrillo({ color: '#8f3a28', metros: 1.0 }) });
  // puerta (hoja de madera oscura dentro del arco, algo hundida) con dintel de piedra y peldaños
  const hoja = tex.madera({ color: '#5a3320', metros: 1.0 });
  p.caja({ tam: [1.5, 2.8, 0.1], en: [px, 0, -f + 0.25], textura: hoja });
  p.caja({ tam: [0.9, 0.42, 0.04], en: [px, 2.15, -f + 0.31], emite: o.luz, fuerza: 1.8, sombra: false });
  p.caja({ tam: [0.05, 2.7, 0.12], en: [px, 0, -f + 0.3], color: '#3a2214', funde: true });
  p.caja({ tam: [0.9, 0.05, 0.12], en: [px, 2.0, -f + 0.3], color: '#3a2214', funde: true });
  p.caja({ tam: [0.1, 0.1, 0.1], en: [px + 0.5, 1.0, -f + 0.36], color: '#f2c230' });
  p.caja({ tam: [0.1, 0.1, 0.1], en: [px - 0.5, 1.0, -f + 0.36], color: '#f2c230' });
  p.caja({ tam: [2.0, 0.22, 0.34], en: [px, 2.82, f + 0.04], color: '#8a8696' });
  for (const s of [-1, 1]) p.caja({ tam: [0.22, 2.8, 0.3], en: [px + s * 0.88, 0, f + 0.02], color: '#8a8696' });
  p.caja({ tam: [2.6, 0.18, 1.0], en: [px, 0, f + 0.42], color: '#aaa6b6' });
  p.caja({ tam: [3.2, 0.1, 1.5], en: [px, 0, f + 0.75], color: '#8e8a9c' });
  // rótulo
  p.cartel({ texto: o.texto, tam: [2.3, 0.5], en: [px, 3.55, f + 0.03], fondo: '#1f3a8a', colorTexto: '#fff1c2', borde: '#c9a64a' });
  p.caja({ tam: [2.4, 0.6, 0.04], en: [px, 3.55, f + 0.005], centro: true, color: '#c9a64a', funde: true });
  // ventanas: cristal que emite, travesaños, alféizar, postigos
  for (const [x, y, a, h] of ven) {
    p.caja({ tam: [a - 0.02, h - 0.02, 0.04], en: [x, y + h / 2, -f + 0.3], centro: true, emite: o.luz, fuerza: 2.1, sombra: false });
    p.caja({ tam: [0.06, h, 0.1], en: [x, y + h / 2, -f + 0.34], centro: true, color: '#e9e2d2' });
    p.caja({ tam: [a, 0.06, 0.1], en: [x, y + h * 0.62, -f + 0.34], centro: true, color: '#e9e2d2' });
    p.caja({ tam: [a + 0.4, 0.12, 0.32], en: [x, y - 0.1, f - 0.02], color: '#8a8696' });
    p.caja({ tam: [a + 0.3, 0.12, 0.2], en: [x, y + h + 0.02, f - 0.02], color: '#8a8696' });
    for (const s of [-1, 1]) p.caja({ tam: [0.32, h, 0.05], en: [x + s * (a / 2 + 0.2), y, f + 0.02], color: '#2c5a46' });
  }
  return p.fin();
});
