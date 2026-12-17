// Escribanía de 1849 para la mesa del editor: tintero de cristal oscuro con dos plumas de ave, un pliego con su borrador y
// un sello de lacre. ~0,3 m de ancho. Mira a +Z; apoyada en y = 0 (poner a la altura del tablero).
import { Pieza, registrar } from '../motor/src/motor.js';
import { paginaTex } from './redaccion-papel.js';

registrar('redaccion_tintero', { mundo: 'comun', desc: 'Tintero con plumas de ave y pliegos sueltos para una mesa (0,5 m de ancho).', op: { color: '#2a2f55', pluma: '#f6eedb' } }, (o) => {
  const p = new Pieza('redaccion_tintero');
  p.cilindro({ radio: 0.055, radio2: 0.045, alto: 0.09, lados: 10, en: [0.14, 0.0, 0.0], color: o.color });
  p.cilindro({ radio: 0.052, radio2: 0.052, alto: 0.012, lados: 10, en: [0.14, 0.09, 0.0], color: '#c9962f' });
  p.cilindro({ radio: 0.03, alto: 0.01, lados: 10, en: [0.14, 0.101, 0.0], color: '#0c0c14' });
  // dos plumas de ave asomando
  for (const [gx, gz, c] of [[-24, 8, o.pluma], [-12, -14, '#e8c76a']]) {
    p.caja({ tam: [0.012, 0.3, 0.012], en: [0.14, 0.08, 0], gira: [gz, 0, gx], color: '#3a2a1c', plana: true });
    p.caja({ tam: [0.07, 0.22, 0.01], en: [0.14 + Math.sin(gx * 0.0175) * -0.04, 0.17, 0.004], gira: [gz, 0, gx], color: c, plana: true });
  }
  // pliegos sueltos con borrador y un sello
  p.plano({ tam: [0.34, 0.44], suelo: true, en: [-0.1, 0.004, 0.05], gira: [0, 14, 0], textura: paginaTex(2), dobleCara: false });
  p.plano({ tam: [0.3, 0.4], suelo: true, en: [-0.2, 0.012, 0.0], gira: [0, -9, 0], textura: paginaTex(4), dobleCara: false });
  p.cilindro({ radio: 0.025, alto: 0.01, lados: 10, en: [0.0, 0.016, 0.18], color: '#b3202c' });
  return p.fin();
});
