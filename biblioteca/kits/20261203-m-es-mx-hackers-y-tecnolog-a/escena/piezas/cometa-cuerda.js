// Cuerda de 1 m a lo largo de +X, para estirarla con tiende(cuerda, a, b).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_cuerda', { mundo: 'comun', desc: 'Cuerda fina de 1 m a lo largo de +X (para tiende()).', op: { color: '#fff1c9', radio: 0.026 } }, (o) => {
  const p = new Pieza('cometa_cuerda');
  p.tubo({ puntos: [[0, 0, 0], [1, 0, 0]], radio: o.radio, lados: 5, curva: false, tapas: false, color: o.color, sombra: false });
  return p.fin();
});
