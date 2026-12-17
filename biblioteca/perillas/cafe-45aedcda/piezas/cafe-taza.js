// Taza de café con platillo y café dentro (para mesas de 1849). 0,07 m de alto; `humo` pone un hilo de vapor.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('cafe_taza', { mundo: 'comun', desc: 'Taza de loza con platillo y café dentro (0,07 m); asa hacia +X.', op: { color: '#f6efe0', filete: '#2a57c9', cafe: '#4a2a14', humo: true } }, (o) => {
  const p = new Pieza('cafe_taza');
  p.cilindro({ radio: 0.075, radio2: 0.06, alto: 0.014, lados: 14, en: [0, 0, 0], color: o.color });
  p.torno({ perfil: [[0.001, 0.012], [0.025, 0.012], [0.04, 0.03], [0.05, 0.075], [0.044, 0.075], [0.001, 0.06]], lados: 14, color: o.color });
  p.cilindro({ radio: 0.046, alto: 0.004, lados: 14, en: [0, 0.07, 0], color: o.filete, tinta: false });
  p.cilindro({ radio: 0.042, alto: 0.004, lados: 14, en: [0, 0.066, 0], color: o.cafe, tinta: false });
  p.tubo({ puntos: [[0.048, 0.062, 0], [0.078, 0.06, 0], [0.07, 0.03, 0], [0.045, 0.035, 0]], radio: 0.007, lados: 6, color: tono(o.color, 0.93) });
  if (o.humo) p.tubo({ puntos: [[0, 0.075, 0], [0.012, 0.1, 0], [-0.01, 0.125, 0], [0.01, 0.15, 0]], radio: 0.004, lados: 4, color: '#fff6e6', emite: '#fff0d8', fuerza: 0.5, tinta: false, sombra: false });
  return p.fin();
});
