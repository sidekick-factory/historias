// Las piedras de la calzada del rey y su último sillar. Origen de `arena_piedras` = el empalme (sobre la cresta, 0,4 m sobre el agua).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { azar, tono } from '../motor/src/util.js';

const ALTO = 0.6, LARGO = 1.6, FONDO = 1.5;
const COLORES = ['#d9b878', '#a98ad8', '#e0bf84', '#9a78d0', '#cfa66e', '#dca878'];

function sillar(p, [x, y, z], [l, h, f], color, musgo = false, gira = 0) {
  p.caja({ tam: [l, h, f], en: [x, y, z], gira: [0, gira, 0], textura: tex.sillares({ color }) });
  if (musgo) p.esfera({ radio: 0.2, lados: 7, en: [x - l * 0.25, y + h, z + f * 0.2], achata: 0.5, color: '#58b84a' });
}

// La pila: base a −1,71 (en la cresta, a −1,7 local), cima a +0,09 (el rey de pie, y = 0,5 en el mundo).
registrar('arena_piedras', { mundo: 'medieval', desc: 'Pila escalonada de 6 sillares (3+2+1) apoyada en la cresta de la barra, con escombros, un tambor de columna y musgo; cima plana a +0,1 sobre su origen, donde se sube el rey. Origen en el empalme (centro, 0,4 sobre el agua).', op: { semilla: 2 } }, (o) => {
  const p = new Pieza('arena_piedras', { tinta: 'objeto' });
  const r = azar(o.semilla);
  const y0 = -1.71;
  // 3 + 2 + 1
  [-1.7, 0, 1.7].forEach((x, i) => sillar(p, [x, y0, 0], [LARGO, ALTO, FONDO], COLORES[i], i !== 1));
  [-0.85, 0.85].forEach((x, i) => sillar(p, [x, y0 + ALTO, 0], [LARGO, ALTO, FONDO - 0.1], COLORES[3 + i], i === 0, i ? 3 : -2));
  sillar(p, [0, y0 + 2 * ALTO, 0], [LARGO, ALTO, FONDO - 0.2], COLORES[2], true);
  // escombros y un tambor de columna al pie (restos de la ciudad vieja)
  p.cilindro({ radio: 0.32, alto: 0.7, en: [-2.5, y0 + ALTO + 0.32, 0.5], gira: [0, 0, 90], centro: false, lados: 12, color: '#efe6d2' });
  p.esfera({ radio: 0.34, lados: 7, plana: true, en: [-2.9, y0 + 0.2, 0.9], escala: [1.2, 0.8, 1], color: '#b9a98a' });
  p.esfera({ radio: 0.28, lados: 7, plana: true, en: [2.9, y0 + 0.18, -0.7], escala: [1.2, 0.8, 1], color: '#d8c7a0' });
  return p.fin();
});

// El último sillar: origen en el centro de su base, sobre el escalón que queda libre a la derecha (hacia la isla).
registrar('arena_sillar', { mundo: 'medieval', desc: 'Sillar suelto (0,9 × 0,6 × 1,4) que cierra el escalón de la derecha de arena_piedras. Origen en el centro de su base.', op: { color: '#e0bf84' } }, (o) => {
  const p = new Pieza('arena_sillar', { tinta: 'objeto' });
  sillar(p, [0, 0, 0], [0.9, ALTO, 1.4], o.color, true);
  return p.fin();
});
