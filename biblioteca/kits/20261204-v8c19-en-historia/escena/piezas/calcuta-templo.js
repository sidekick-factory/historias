// calcuta_templo: templo con torre curva (shikhara) sobre zócalo con escalinata, banderola y base de piedra.
// La entrada mira a +Z. Pensado para el fondo del puerto (unos 9 m de alto).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('calcuta_templo', { mundo: 'comun', desc: 'Templo hindú de torre curva con cúpula dorada y banderola (fachada a +Z, ~9 m de alto).', op: { alto: 9, color: '#f4e3c3', color2: '#c8483a', bandera: '#e8c32e' } }, (o) => {
  const p = new Pieza('calcuta_templo', { tinta: 'edificio' });
  const H = o.alto, yeso = tex.enlucido({ color: o.color, semilla: 2 });
  // zócalo con tres escalones
  for (let i = 0; i < 3; i++) p.caja({ tam: [6.4 - i * 0.7, 0.28, 4.6 - i * 0.5], en: [0, i * 0.28, 0], color: tono('#d8c9ab', 1 - i * 0.04) });
  // cella (cuerpo cuadrado con puerta en arco)
  p.muro({ tam: [3.6, 3.2, 0.5], en: [0, 0.84, 1.55], huecos: [{ x: 0, y: 0, ancho: 1.3, alto: 2.2, arco: true }], textura: yeso });
  p.caja({ tam: [3.6, 3.2, 3.1], en: [0, 0.84, 0], textura: yeso });
  p.caja({ tam: [3.6, 2.4, 0.1], en: [0, 0.84, 1.45], color: '#3a1d2a', tinta: false });
  // friso de color
  p.caja({ tam: [3.9, 0.3, 3.4], en: [0, 4.0, 0], color: o.color2 });
  // torre curva: perfil de torno (silueta de shikhara) en tres tramos
  const perfil = [[1.55, 0], [1.4, 0.9], [1.1, 2.0], [0.82, 3.0], [0.58, 3.8], [0.4, 4.4], [0.22, 4.8]];
  p.torno({ perfil, en: [0, 4.3, 0], lados: 10, textura: tex.enlucido({ color: o.color, semilla: 6 }) });
  for (let i = 1; i < 6; i++) { const [r, y] = perfil[i]; p.cilindro({ radio: r + 0.12, alto: 0.14, en: [0, 4.3 + y, 0], lados: 10, color: i % 2 ? o.color2 : '#e8c32e', funde: true }); }
  p.esfera({ radio: 0.34, achata: 0.7, en: [0, 4.3 + 4.9, 0], lados: 12, color: '#e8c32e', emite: '#e8a82e', fuerza: 0.5 });
  p.cilindro({ radio: 0.03, alto: 1.6, en: [0, 4.3 + 5.0, 0], lados: 5, color: '#4a3a2a' });
  p.caja({ tam: [0.7, 0.4, 0.03], en: [0.37, 4.3 + 6.0, 0], color: o.bandera, tinta: false });
  // columnitas de la entrada
  for (const s of [-1, 1]) { p.cilindro({ radio: 0.14, alto: 2.4, en: [s * 1.3, 0.84, 2.1], lados: 8, color: o.color2 }); }
  p.caja({ tam: [3.0, 0.2, 0.7], en: [0, 3.24, 2.05], color: tono(o.color2, 0.9) });
  return p.fin();
});
