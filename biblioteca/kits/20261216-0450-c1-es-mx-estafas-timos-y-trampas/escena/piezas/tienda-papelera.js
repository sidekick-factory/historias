// Papelera de la tienda: cubo de plástico rosa con papeles arrugados desbordando y boletos rotos asomando.
import { Pieza, registrar } from '../motor/src/motor.js';

function rng(s) { let a = s * 2654435761 >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

registrar('tienda_papelera', {
  mundo: 'actual',
  desc: 'Papelera de tienda de 0,6 m de alto y 0,55 de ancho, rosa con franja amarilla, llena de bolas de papel y boletos rotos que se desbordan; dos bolas caídas en el suelo.',
  op: { alto: 0.6, radio: 0.27, color: '#e23d79', papeles: 12, semilla: 3 },
}, (o) => {
  const p = new Pieza('tienda_papelera');
  const h = o.alto, r = o.radio, R = (y) => r * 0.8 + r * 0.2 * (y / h);
  p.torno({ perfil: [[0.001, 0], [r * 0.8, 0], [r * 0.82, 0.02], [r * 0.93, h * 0.6], [r, h - 0.03], [r + 0.035, h - 0.03], [r + 0.035, h], [r - 0.02, h], [r - 0.025, h - 0.02]], lados: 22, color: o.color });
  p.cilindro({ radio: R(0.2) + 0.006, radio2: R(0.32) + 0.006, alto: 0.12, en: [0, 0.2, 0], lados: 22, color: '#ffd23a', funde: true });
  const az = rng(o.semilla), cols = ['#fff4dc', '#ffffff', '#ffd6e0', '#ffe9a3', '#f4ead0'];
  for (let i = 0; i < o.papeles; i++) {
    const capa = i < o.papeles * 0.55 ? 0 : 1, a = az() * 6.283, d = capa ? az() * r * 0.35 : r * (0.2 + az() * 0.55);
    const rad = 0.075 + az() * 0.05;
    p.esfera({ radio: rad, lados: 6, plana: true, achata: 0.85 + az() * 0.2, en: [Math.cos(a) * d, h - 0.02 + capa * 0.1 + az() * 0.05, Math.sin(a) * d], gira: [az() * 80, az() * 360, az() * 80], color: cols[i % cols.length] });
  }
  // boletos rotos asomando
  const trozos = [[-0.1, 0.0, 0.12, -28, 20, 16], [0.12, -0.05, 0.1, -22, -35, -12], [0.02, 0.1, 0.09, -40, 160, 6]];
  trozos.forEach(([x, z, y, rx, ry, rz], i) => {
    p.caja({ tam: [0.09, 0.006, 0.24], en: [x, h + y - 0.05, z], gira: [rx, ry, rz], color: i % 2 ? '#fff6dc' : '#ffe27a' });
    p.caja({ tam: [0.092, 0.0075, 0.05], en: [x, h + y - 0.047, z], gira: [rx, ry, rz], color: '#e0312a', funde: true });
  });
  // dos bolas caídas
  p.esfera({ radio: 0.07, lados: 6, plana: true, en: [r + 0.14, 0.06, 0.12], gira: [20, 40, 10], color: '#fff4dc' });
  p.esfera({ radio: 0.055, lados: 6, plana: true, en: [r + 0.05, 0.05, 0.28], gira: [5, 70, 30], color: '#ffd6e0' });
  return p.fin();
});
