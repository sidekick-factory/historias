// intel_panel: panel fluorescente de techo (1,2 × 0,6 m; `en` = punto del techo, cuelga hacia abajo y emite).
// intel_colgante: cartel colgado del techo por dos cables (`caida` m; `en` = punto del techo sobre su centro). Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('intel_panel', { mundo: 'actual', desc: 'Panel fluorescente de techo que emite (largo × ancho).', op: { largo: 1.2, ancho: 0.6, color: '#eaf3ff', fuerza: 1.3 } }, (o) => {
  const p = new Pieza('intel_panel', { tinta: 'suelo' });
  p.caja({ tam: [o.largo + 0.1, 0.05, o.ancho + 0.1], en: [0, -0.05, 0], color: '#8d96ab', sombra: false });
  p.caja({ tam: [o.largo, 0.02, o.ancho], en: [0, -0.065, 0], color: o.color, emite: o.color, fuerza: o.fuerza, sombra: false, tinta: false });
  return p.fin();
});

registrar('intel_colgante', { mundo: 'actual', desc: 'Cartel colgado del techo con dos cables.', op: { texto: 'CARTEL', ancho: 2, alto: 0.6, caida: 1.0, fondo: '#d62f2f', colorTexto: '#fff6a8' } }, (o) => {
  const p = new Pieza('intel_colgante');
  const y = -o.caida - o.alto;           // base del cartel
  for (const s of [-1, 1]) p.cilindro({ radio: 0.012, alto: o.caida + o.alto * 0.5, lados: 5, en: [s * (o.ancho / 2 - 0.12), y + o.alto * 0.5, 0], color: '#2c2f3c', tinta: false });
  p.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.05], en: [0, y, 0], color: tono(o.fondo, 0.55) });
  p.cartel({ texto: o.texto, tam: [o.ancho, o.alto], en: [0, y + (o.alto + 0.1) / 2, 0.028], fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.55) });
  p.cartel({ texto: o.texto, tam: [o.ancho, o.alto], en: [0, y + (o.alto + 0.1) / 2, -0.028], gira: 180, fondo: o.fondo, colorTexto: o.colorTexto, borde: tono(o.fondo, 0.55), funde: true });
  return p.fin();
});
