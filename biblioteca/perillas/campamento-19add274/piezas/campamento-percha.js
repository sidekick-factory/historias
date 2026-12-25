// campamento_percha: dos horquillas de palo clavadas en el suelo (1,15 m de alto, a ±0,55 m del centro) con un hueco en V
// en lo alto donde se apoya una rama en y = 1,2 (origen en el suelo, en el centro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campamento_percha', { mundo: 'comun', desc: 'Percha de dos horquillas de palo (1,2 m) para apoyar una rama; ancho 1,1 m.', op: { alto: 1.15, ancho: 0.55 } }, (o) => {
  const p = new Pieza('campamento_percha');
  for (const s of [-1, 1]) {
    const x = s * o.ancho;
    p.tubo({ puntos: [[x, 0, 0], [x + s * 0.01, o.alto * 0.5, 0], [x, o.alto, 0]], radio: 0.035, lados: 7, color: '#6b4426' });
    p.tubo({ puntos: [[x, o.alto - 0.1, 0], [x - 0.09, o.alto + 0.06, 0.01]], radio: 0.022, lados: 6, color: '#6b4426' });
    p.tubo({ puntos: [[x, o.alto - 0.08, 0], [x + 0.09, o.alto + 0.06, -0.01]], radio: 0.022, lados: 6, color: '#6b4426' });
    p.cilindro({ radio: 0.09, radio2: 0.05, alto: 0.1, en: [x, 0, 0], lados: 8, color: '#8a6a52' });
  }
  return p.fin();
});
