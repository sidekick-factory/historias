// Techo bajo del cuarto de Samy: plano que no arroja sombra (así el sol de la ventana y la luz de la sala entran) con una moldura.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_techo', { mundo: 'actual', desc: 'Techo plano (sin sombra arrojada) a `alto` m con moldura perimetral; ancho × fondo del cuarto.',
  op: { ancho: 6.4, fondo: 5, alto: 2.6, color: '#2d3490', moldura: '#c9cff5', estrellas: 70 } }, (o) => {
  const p = new Pieza('cuarto_techo', { tinta: 'suelo' });
  p.plano({ suelo: true, gira: [180, 0, 0], tam: [o.ancho + 0.5, o.fondo + 0.5], en: [0, o.alto, 0], color: o.color, sombra: false });
  const g = p.fin();
  const q = new Pieza('cuarto_techo_moldura');
  const a = o.ancho, f = o.fondo, y = o.alto - 0.12;
  q.caja({ tam: [a, 0.12, 0.06], en: [0, y, -f / 2 + 0.03], color: o.moldura, sombra: false });
  q.caja({ tam: [0.06, 0.12, f], en: [-a / 2 + 0.03, y, 0], color: o.moldura, funde: true, sombra: false });
  q.caja({ tam: [0.06, 0.12, f], en: [a / 2 - 0.03, y, 0], color: o.moldura, funde: true, sombra: false });
  g.add(q.fin());
  // estrellas que brillan en la oscuridad pegadas al techo (reparto fijo, sin azar)
  const e = new Pieza('cuarto_techo_estrellas');
  for (let i = 0; i < o.estrellas; i++) {
    const u = ((i * 0.6180339887) % 1), v = ((i * 0.7548776662 + 0.31) % 1), t = 0.026 + ((i * 0.41) % 1) * 0.03;
    e.esfera({ radio: t, achata: 0.3, lados: 5, en: [(u - 0.5) * (a - 0.5), o.alto - 0.012, (v - 0.5) * (f - 0.5)], emite: i % 5 === 0 ? '#ffe9a8' : '#cfe6ff', fuerza: 2.4, tinta: false, sombra: false });
  }
  g.add(e.fin());
  return g;
});

registrar('cuarto_luz_ventana', { mundo: 'actual', desc: 'Charco de luz cálida que entra por la ventana (luz puntual sin geometría; de noche hace de farola, al amanecer de sol).',
  op: { color: '#ffc58a', fuerza: 1.5, alcance: 5.5 } }, (o) => {
  const p = new Pieza('cuarto_luz_ventana');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
