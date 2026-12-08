// Rótulos de neón de la guarida: tubos que emiten (con resplandor) y un charco de luz opcional.
import { Pieza, registrar } from '../motor/src/motor.js';

const FORMAS = {
  rayo: [[0.12, 0.5, 0], [-0.05, 0.12, 0], [0.1, 0.12, 0], [-0.12, -0.5, 0]],
  marco: [[-0.55, -0.3, 0], [0.55, -0.3, 0], [0.55, 0.3, 0], [-0.55, 0.3, 0], [-0.55, -0.3, 0]],
  linea: [[-0.9, 0, 0], [0.9, 0, 0]],
  onda: [[-0.7, 0, 0], [-0.45, 0.2, 0], [-0.2, -0.2, 0], [0.05, 0.2, 0], [0.3, -0.2, 0], [0.55, 0.2, 0], [0.7, 0, 0]],
  calavera: null,
};

registrar('guarida_neon', { mundo: 'actual', desc: 'Neón de pared (espalda en z = 0, centro en `en`): tipo rayo, marco, linea u onda; con `luz` da un charco de color.', op: { tipo: 'marco', color: '#c04bff', color2: null, escala: 1, luz: false, fuerza: 1.6, alcance: 4 } }, (o) => {
  const p = new Pieza('guarida_neon', { tinta: 'edificio' });
  const f = FORMAS[o.tipo] || FORMAS.marco;
  const pts = f.map(([x, y]) => [x * o.escala, y * o.escala, 0.04]);
  p.tubo({ puntos: pts, radio: 0.016, curva: false, lados: 6, emite: o.color, fuerza: 3.4, sombra: false });
  if (o.tipo === 'marco') p.tubo({ puntos: pts.map(([x, y]) => [x * 0.7, y * 0.7, 0.04]), radio: 0.012, curva: false, lados: 6, emite: o.color2 || o.color, fuerza: 3.4, sombra: false });
  if (o.tipo === 'rayo') p.tubo({ puntos: pts.map(([x, y]) => [x + 0.01, y, 0.04]), radio: 0.012, curva: false, lados: 6, emite: o.color2 || o.color, fuerza: 3.4, sombra: false });
  p.caja({ tam: [0.02, 0.02, 0.03], en: [pts[0][0], pts[0][1], 0.0], color: '#222' });
  if (o.luz) p.luz({ en: [0, 0, 0.8], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
