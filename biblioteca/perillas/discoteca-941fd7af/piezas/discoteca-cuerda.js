// Cordón de terciopelo rojo entre postes dorados. Dos tramos con un hueco para pasar: postes en x = −5.4, −3.6 (izquierda) y 2.0, 4.2 (derecha).
// Origen: sobre la línea de los postes (z = 0 de la pieza). `postes` = [[x0, x1], [x2, x3]] cambia los tramos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('discoteca_cuerda', { mundo: 'actual', desc: 'Cordón de terciopelo rojo entre postes dorados, en dos tramos con un hueco central (por defecto de x = −3.6 a 2.0).',
  op: { tramos: [[-5.4, -3.6], [2.0, 4.2]], alto: 0.95, oro: '#ffc933', cuerda: '#c4102e' } }, (o) => {
  const p = new Pieza('discoteca_cuerda');
  const h = o.alto;
  const poste = (x) => {
    p.cilindro({ radio: 0.2, radio2: 0.18, alto: 0.06, lados: 14, en: [x, 0, 0], color: o.oro });
    p.cilindro({ radio: 0.04, radio2: 0.035, alto: h, lados: 8, en: [x, 0.05, 0], color: o.oro, funde: true });
    p.esfera({ radio: 0.085, lados: 10, en: [x, h + 0.08, 0], color: o.oro, funde: true });
  };
  for (const [a, b] of o.tramos) {
    poste(a); poste(b);
    const pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push([a + (b - a) * k, h - 0.02 - Math.sin(k * Math.PI) * 0.26, 0]); }
    p.tubo({ puntos: pts, radio: 0.034, lados: 8, color: o.cuerda });
  }
  return p.fin();
});
