// Pieza del plató juzgado: molduras de la sala (listón del panelado y cornisa en las tres paredes, vigas del techo).
// Para una sala centrada en el origen de `ancho` × `fondo` y `alto` de techo. El origen es el centro del suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado_friso', {
  mundo: 'comun',
  desc: 'Moldura de la sala del juzgado: listón a la altura del panelado, cornisa y vigas de techo. Para sala centrada de ancho × fondo × alto.',
  op: { ancho: 9, fondo: 7, alto: 4.4, panelado: 1.5, color: '#3b2216', vigas: 3 },
}, (o) => {
  const p = new Pieza('juzgado_friso');
  const W = o.ancho, D = o.fondo, H = o.alto, y = o.panelado;
  const t = 0.07;
  // listón sobre el panelado (fondo, izquierda, derecha)
  p.caja({ tam: [W, 0.1, 0.1], en: [0, y, -D / 2 + 0.05], color: o.color, tinta: false });
  p.caja({ tam: [0.1, 0.1, D], en: [-W / 2 + 0.05, y, 0], color: o.color, tinta: false });
  p.caja({ tam: [0.1, 0.1, D], en: [W / 2 - 0.05, y, 0], color: o.color, tinta: false });
  // cornisa
  p.caja({ tam: [W, 0.16, 0.16], en: [0, H - 0.16, -D / 2 + 0.08], color: o.color, tinta: false });
  p.caja({ tam: [0.16, 0.16, D], en: [-W / 2 + 0.08, H - 0.16, 0], color: o.color, tinta: false });
  p.caja({ tam: [0.16, 0.16, D], en: [W / 2 - 0.08, H - 0.16, 0], color: o.color, tinta: false });
  // vigas de techo
  for (let i = 0; i < o.vigas; i++) {
    const z = -D / 2 + (i + 0.6) * D / (o.vigas + 0.2);
    p.caja({ tam: [W, 0.28, 0.3], en: [0, H - 0.28, z], color: o.color });
  }
  return p.fin();
});
