// Pieza: marco dorado enorme de pared con el interior liso crema (cuadro que falta). Trasera en z = 0, origen en el centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('departamento_marco', {
  mundo: 'comun',
  desc: 'Marco dorado grande de pared (1,5 x 1,9 m) con interior liso blanco crema, vacío; clavo y cordel arriba. Trasera en z=0, origen en el centro.',
  op: { ancho: 1.5, alto: 1.9, oro: '#e0a526', oro2: '#a8710f', interior: '#fffbea', grueso: 0.17 },
}, (o) => {
  const p = new Pieza('departamento_marco');
  const W = o.ancho, H = o.alto, g = o.grueso, hw = W / 2, hh = H / 2;
  // lienzo vacío (hundido, liso) y marco de cuatro listones con moldura interior
  p.caja({ tam: [W - 2 * g, H - 2 * g, 0.03], en: [0, -hh + g, -0.005], color: o.interior, sombra: false });
  p.caja({ tam: [W, g, 0.07], en: [0, hh - g, 0.0], color: o.oro });
  p.caja({ tam: [W, g, 0.07], en: [0, -hh, 0.0], color: o.oro, funde: true });
  p.caja({ tam: [g, H, 0.07], en: [-hw + g / 2, -hh, 0.0], color: o.oro, funde: true });
  p.caja({ tam: [g, H, 0.07], en: [hw - g / 2, -hh, 0.0], color: o.oro, funde: true });
  const m = 0.05;
  p.caja({ tam: [W - 2 * g, m, 0.1], en: [0, hh - g - m, 0.0], color: o.oro2 });
  p.caja({ tam: [W - 2 * g, m, 0.1], en: [0, -hh + g, 0.0], color: o.oro2, funde: true });
  p.caja({ tam: [m, H - 2 * g - 2 * m, 0.1], en: [-hw + g + m / 2, -hh + g + m, 0.0], color: o.oro2, funde: true });
  p.caja({ tam: [m, H - 2 * g - 2 * m, 0.1], en: [hw - g - m / 2, -hh + g + m, 0.0], color: o.oro2, funde: true });
  // esquinas y florones
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) p.esfera({ radio: 0.075, en: [sx * (hw - g / 2), sy * (hh - g / 2), 0.045], color: o.oro, achata: 0.5 });
  p.esfera({ radio: 0.09, en: [0, hh - g / 2, 0.045], color: o.oro, achata: 0.5 });
  p.esfera({ radio: 0.09, en: [0, -hh + g / 2, 0.045], color: o.oro, achata: 0.5 });
  // cordel en V hasta el clavo
  p.tubo({ puntos: [[-hw + 0.2, hh - 0.05, -0.02], [0, hh + 0.42, -0.02]], radio: 0.008, color: '#4a3020' });
  p.tubo({ puntos: [[hw - 0.2, hh - 0.05, -0.02], [0, hh + 0.42, -0.02]], radio: 0.008, color: '#4a3020' });
  p.esfera({ radio: 0.03, en: [0, hh + 0.42, 0.0], color: '#3a3a44' });
  return p.fin();
});
