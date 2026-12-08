// Taza con asa (8 cm de radio por defecto algo grande para que se vea). `cafe` = color del contenido.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_taza', { mundo: 'comun', desc: 'Taza de 10 cm con asa y café.', op: { color: '#ffffff', cafe: '#5a2f18', alto: 0.1, radio: 0.05 } }, (o) => {
  const p = new Pieza('guarida_taza');
  p.cilindro({ radio: o.radio, radio2: o.radio * 1.12, alto: o.alto, lados: 14, color: o.color });
  p.cilindro({ radio: o.radio * 0.9, alto: 0.004, lados: 14, en: [0, o.alto - 0.006, 0], color: o.cafe, tinta: false });
  p.tubo({ puntos: [[o.radio * 1.05, o.alto * 0.8, 0], [o.radio * 1.7, o.alto * 0.75, 0], [o.radio * 1.7, o.alto * 0.3, 0], [o.radio * 1.05, o.alto * 0.2, 0]], radio: 0.009, lados: 5, color: o.color });
  return p.fin();
});
