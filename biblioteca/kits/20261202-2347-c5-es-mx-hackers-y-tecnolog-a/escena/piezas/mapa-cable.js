// Plató mapa: el cable de teléfono como un tubo que pasa por `puntos` (los mismos que exporta el plató en `cable`).
// Sin `en`: los puntos van en coordenadas del mundo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mapa_cable', { mundo: 'comun', desc: 'Cable negro que pasa por `puntos` [[x,y,z],...] (coordenadas del mundo, curva suave).',
  op: { puntos: [[0, 1, 0], [1, 1, 0]], radio: 0.035, color: '#24202c' } }, (o) => {
  const p = new Pieza('mapa_cable');
  p.tubo({ puntos: o.puntos, radio: o.radio, lados: 6, tramos: o.puntos.length * 10, color: o.color, sombra: true });
  return p.fin();
});
