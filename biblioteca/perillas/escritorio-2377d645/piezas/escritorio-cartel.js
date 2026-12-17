// escritorio_cartel — cartel de mano con palo corto (para que lo alcen los personajes).
// ORIGEN = el puño que agarra el palo (el palo baja 0,55 m por debajo; el cartel queda 0,17..0,67 m por encima). En reposo
// póngalo en y = 0,55 para que el pie toque el suelo. Mira a +Z, dos caras. partes.base (pie del palo: se puede ocultar
// con visible = false cuando alguien lo lleve).
// Opciones: texto, ancho 1.0, altoCartel 0.5, fondo '#fff3d0', colorTexto '#c0392b', borde '#7a2a1c', palo '#8a5a33'.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('escritorio_cartel', {
  mundo: 'comun',
  desc: 'Cartel de mano sobre palo corto (origen en el puño; en reposo y = 0,55). Texto grande, dos caras. partes.base.',
  op: { texto: 'CARTEL', ancho: 1.0, altoCartel: 0.5, fondo: '#fff3d0', colorTexto: '#c0392b', borde: '#7a2a1c', palo: '#8a5a33' },
}, (o) => {
  const p = new Pieza('escritorio_cartel');
  const W = o.ancho, H = o.altoCartel, yc = 0.17 + H / 2;
  p.cilindro({ radio: 0.022, alto: 0.55 + 0.17 + H, lados: 7, en: [0, -0.55, -0.03], color: o.palo });
  p.cilindro({ radio: 0.026, alto: 0.05, lados: 7, en: [0, -0.04, -0.03], color: util.tono(o.palo, 0.7), funde: true });
  p.caja({ tam: [W + 0.07, H + 0.07, 0.04], centro: true, en: [0, yc, 0], color: o.borde });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, yc, 0.023], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, yc, -0.023], gira: 180, fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde, funde: true });
  const b = p.parte('base', { en: [0, -0.55, -0.03] });
  b.cilindro({ radio: 0.14, radio2: 0.09, alto: 0.04, lados: 10, color: util.tono(o.palo, 0.8) });
  return p.fin();
});
