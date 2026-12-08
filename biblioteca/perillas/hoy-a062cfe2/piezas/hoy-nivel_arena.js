// Nivel de arena que sube: una losa redondeada de arena dorada cuya cara superior está a y = 0,03 en reposo (justo sobre
// el istmo). El cuerpo se hunde 1,6 m por debajo, así que al subirla no se ve hueco: en alFotograma,
//   piezas.nivel_arena.position.y = 0.55 * suave(t, a, b)        // sube hasta 0,55 m (las piedras de la calzada sobresalen más)
// `escala` ancha para una losa más grande. Origen en el centro de la cara superior.
import { Pieza, registrar } from '../motor/src/motor.js';
import { arenaTex } from './hoy-arena.js';

registrar('hoy_nivel_arena', {
  mundo: 'naturaleza',
  desc: 'Losa de arena dorada que se puede subir con position.y (cara superior a y=0,03 en reposo, radio 5,5 m, ovalada).',
  op: { radio: 5.5, fondo: 0.8, color: '#ffffff' },
}, (o) => {
  const p = new Pieza('hoy_nivel_arena', { tinta: 'suelo' });
  const R = o.radio, t = arenaTex();
  p.cilindro({ radio: R * 1.22, radio2: R, alto: 1.63, lados: 40, en: [0, -1.6, 0], escala: [1, 1, o.fondo], textura: t, tinte: o.color });
  return p.fin();
});
