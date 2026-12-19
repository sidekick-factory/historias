// El periódico enorme de la redacción: caballete de madera con la portada «THE CONFIDENCE MAN» (papel 1,1 × 1,4 m).
// Origen en el suelo; el centro del papel queda a y = 1,2 y mira a +Z (inclinado 6° hacia atrás).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { portadaTex } from './redaccion-papel.js';

registrar('redaccion_diario', { mundo: 'comun', desc: 'Caballete con un periódico enorme: titular «THE CONFIDENCE MAN» (1,1 × 1,4 m, centro a y 1,2).', op: { madera: '#6e4a2c', ancho: 1.1, alto: 1.4 } }, (o) => {
  const p = new Pieza('redaccion_diario');
  const mad = tex.madera({ color: o.madera });
  // patas delanteras (ligeramente abiertas) y pata trasera
  p.caja({ tam: [0.07, 2.0, 0.07], en: [-0.64, 0, 0.0], gira: [0, 0, -2], textura: mad });
  p.caja({ tam: [0.07, 2.0, 0.07], en: [0.64, 0, 0.0], gira: [0, 0, 2], textura: mad });
  p.caja({ tam: [0.06, 1.95, 0.06], en: [0, 0, -0.84], gira: [22, 0, 0], textura: mad });
  p.caja({ tam: [1.4, 0.07, 0.08], en: [0, 0.34, 0.04], textura: mad });               // repisa baja
  p.caja({ tam: [1.36, 0.08, 0.07], en: [0, 1.87, 0.05], textura: mad });             // travesaño alto, apoya el papel
  const t = p.parte('tablero', { en: [0, 0.45, 0.06], gira: [-6, 0, 0] });
  t.caja({ tam: [o.ancho + 0.16, o.alto + 0.12, 0.05], centro: true, en: [0, 0.75, -0.04], color: '#3b2a1c' });
  t.plano({ tam: [o.ancho, o.alto], en: [0, 0.75, 0.0], textura: portadaTex(), letrero: true, sombra: false });
  for (const [x, y] of [[-0.5, 0.05], [0.5, 0.05], [-0.5, 1.45], [0.5, 1.45]]) t.caja({ tam: [0.1, 0.05, 0.03], centro: true, en: [x, y, 0.02], color: '#c9962f' });
  return p.fin();
});
