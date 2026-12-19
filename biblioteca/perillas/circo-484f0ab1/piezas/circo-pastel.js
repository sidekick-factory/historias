// Circo Máximo: pastel de cumpleaños grande, con velas encendidas, sobre una mesa redonda con mantel.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('circo_pastel', {
  mundo: 'comun',
  desc: 'Pastel de cumpleaños de dos pisos (0,95 m de ancho) con 11 velas encendidas, sobre una mesa redonda de 0,85 m (alto total ~1,6 m). partes.llama (parpadea). `pie: false` lo deja sin mesa.',
  op: { color: '#ff6fb0', color2: '#fff4e4', mantel: '#6b2fb8', pie: true, luz: true, fuerza: 1.6, alcance: 5 },
}, (o) => {
  const p = new Pieza('circo_pastel');
  let y = 0;
  if (o.pie) { // mesa redonda: pie central dorado, base y tablero con mantel
    p.cilindro({ radio: 0.42, radio2: 0.3, alto: 0.12, lados: 14, color: '#f2c230' });
    p.cilindro({ radio: 0.13, alto: 0.7, lados: 10, en: [0, 0.1, 0], color: '#f2c230' });
    p.cilindro({ radio: 0.82, alto: 0.07, lados: 20, en: [0, 0.78, 0], textura: tex.tela({ color: o.mantel, metros: 1 }) });
    p.cilindro({ radio: 0.84, alto: 0.03, lados: 20, en: [0, 0.78, 0], color: '#f2c230' });
    y = 0.85;
  }
  p.cilindro({ radio: 0.62, alto: 0.04, lados: 20, en: [0, y, 0], color: '#f5f0e6' });
  y += 0.04;
  // piso de abajo (0,3 de alto) y su capa de crema
  p.cilindro({ radio: 0.47, alto: 0.3, lados: 20, en: [0, y, 0], color: o.color });
  p.cilindro({ radio: 0.5, alto: 0.07, lados: 20, en: [0, y + 0.3, 0], color: o.color2 });
  for (let i = 0; i < 14; i++) { // gotas de crema
    const a = (i / 14) * 6.283;
    p.esfera({ radio: 0.055, en: [Math.cos(a) * 0.49, y + 0.28, Math.sin(a) * 0.49], color: o.color2, lados: 6, funde: true });
  }
  const ys1 = y + 0.37; // superficie del piso de abajo
  for (let i = 0; i < 8; i++) { // cerezas
    const a = (i / 8) * 6.283 + 0.2;
    p.esfera({ radio: 0.055, en: [Math.cos(a) * 0.42, ys1 + 0.04, Math.sin(a) * 0.42], color: '#d8142e', lados: 8 });
  }
  // piso de arriba
  p.cilindro({ radio: 0.29, alto: 0.24, lados: 18, en: [0, ys1, 0], color: o.color2 });
  p.cilindro({ radio: 0.31, alto: 0.06, lados: 18, en: [0, ys1 + 0.24, 0], color: o.color });
  const ys2 = ys1 + 0.3; // superficie del piso de arriba
  const ll = p.parte('llama', { en: [0, 0, 0] });
  const cols = ['#3d6ee0', '#ffffff', '#d8264f', '#27b36a'];
  const vela = (x, z, ys, k) => {
    p.cilindro({ radio: 0.026, alto: 0.3, lados: 7, en: [x, ys, z], color: cols[k % 4] });
    ll.torno({ perfil: [[0.001, 0], [0.04, 0.05], [0.035, 0.12], [0.001, 0.24]], lados: 7, en: [x, ys + 0.3, z], emite: '#ffc04a', fuerza: 3.4, tinta: false, sombra: false });
  };
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.4; vela(Math.cos(a) * 0.37, Math.sin(a) * 0.37, ys1 + 0.0, i); }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.283 + 1.0; vela(Math.cos(a) * 0.14, Math.sin(a) * 0.14, ys2, i + 1); }
  if (o.luz) p.luz({ en: [0, ys2 + 0.7, 0.3], color: '#ffb35a', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.2 });
  p.anima((t, g) => { const l = g.userData.partes.llama; if (l) l.scale.set(1 + 0.08 * Math.sin(t * 17), 1 + 0.14 * Math.sin(t * 11 + 1), 1 + 0.08 * Math.sin(t * 13)); });
  return p.fin();
});
