// Pieza del plató cuarto: banderín de universidad de fieltro, triangular, colgado de la pared (trasera en z = 0,
// la punta a la derecha). Origen en su centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_banderin', { mundo: 'comun', desc: 'Banderín triangular de fieltro con letra, para colgar (largo 1,0 m).',
  op: { largo: 1.0, alto: 0.38, color: '#d62f2f', letra: '#ffd23f', texto: 'STATE' } }, (o) => {
  const p = new Pieza('cuarto_banderin');
  const L = o.largo, A = o.alto;
  p.extrusion({ forma: [[-L / 2, A / 2], [-L / 2, -A / 2], [L / 2, 0]], fondo: 0.02, en: [0, 0, 0.003], centro: true, color: o.color });
  p.caja({ tam: [0.05, A * 1.1, 0.03], en: [-L / 2 - 0.02, -A * 0.55, 0], color: '#a56c3a' });         // palo/borde
  p.cartel({ texto: o.texto, tam: [L * 0.5, A * 0.4], en: [-L * 0.12, 0, 0.026], fondo: o.color, colorTexto: o.letra });
  return p.fin();
});
