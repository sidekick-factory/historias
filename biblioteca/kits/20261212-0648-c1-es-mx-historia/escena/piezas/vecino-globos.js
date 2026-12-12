// vecino_globos / vecino_bola — adornos de fiesta del piso del vecino (Ciudad de México, actualidad).
// vecino_globos: racimo de globos atado a un pesito en el suelo (origen en el pesito, los globos flotan a ~2,4 m).
// vecino_bola: bola de discoteca colgada del techo (origen en el punto del techo; cuelga 0,6 m).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('vecino_globos', {
  mundo: 'comun',
  desc: 'Racimo de 7 globos de colores con sus hilos atados a un pesito en el suelo; los globos flotan a ~2,4 m. `altura`: a dónde llegan.',
  op: { altura: 2.4, semilla: 1 },
}, (o) => {
  const p = new Pieza('vecino_globos');
  const r = azar(o.semilla + 5), col = ['#ff3da6', '#ffd23f', '#22b8c9', '#7a4fd6', '#ff5a36', '#4fd36a', '#3d7fd9'];
  p.cilindro({ radio: 0.07, alto: 0.06, lados: 8, en: [0, 0, 0], color: '#6b6a78' });
  col.forEach((c, i) => {
    const a = (i / col.length) * Math.PI * 2, rr = i === 0 ? 0 : 0.2 + (i % 2) * 0.08;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr * 0.6, y = o.altura + r.entre(-0.18, 0.22);
    p.esfera({ radio: 0.2, achata: 1.2, lados: 12, en: [x, y, z], color: c });
    p.cilindro({ radio: 0.04, radio2: 0.0, alto: 0.06, lados: 6, en: [x, y - 0.26, z], gira: [180, 0, 0], color: tono(c, 0.85), funde: true });
    p.tubo({ puntos: [[x, y - 0.26, z], [x * 0.7, y * 0.6, z * 0.7], [0, 0.07, 0]], radio: 0.0035, lados: 4, color: '#f6efe2', tinta: false, sombra: false });
  });
  return p.fin();
});

registrar('vecino_bola', {
  mundo: 'comun',
  desc: 'Bola de discoteca facetada colgada del techo (origen en el punto del techo, cuelga `largo` m).',
  op: { largo: 0.4, radio: 0.24 },
}, (o) => {
  const p = new Pieza('vecino_bola');
  p.cilindro({ radio: 0.007, alto: o.largo, lados: 4, en: [0, -o.largo, 0], color: '#2b2a35', tinta: false });
  p.esfera({ radio: o.radio, lados: 9, plana: true, en: [0, -o.largo - o.radio, 0], color: '#dfe6f5', emite: '#9fb4ff', fuerza: 0.5 });
  p.cilindro({ radio: o.radio * 0.9, alto: 0.015, lados: 9, centro: true, en: [0, -o.largo - o.radio, 0], color: '#ff3da6', emite: '#ff3da6', fuerza: 0.8, sombra: false, tinta: false, funde: true });
  return p.fin();
});
