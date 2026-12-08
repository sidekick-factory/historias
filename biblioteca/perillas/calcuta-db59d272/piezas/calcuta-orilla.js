// calcuta_orilla: bloque de tierra de la orilla (cara superior en y = 0, centrado en X y Z) con un talud de arena hacia el agua.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('calcuta_orilla', { mundo: 'comun', desc: 'Orilla de tierra ocre (cara superior en y = 0), `ancho` en X por `fondo` en Z, con franja de arena en el borde -Z.', op: { ancho: 150, fondo: 40, alto: 1.2, color: '#c9965a', arena: '#e8cf94' } }, (o) => {
  const p = new Pieza('calcuta_orilla', { tinta: 'suelo' });
  p.caja({ tam: [o.ancho, o.alto, o.fondo], en: [0, -o.alto, 0], textura: tex.tierra({ color: o.color, semilla: 2 }) });
  p.caja({ tam: [o.ancho, 0.05, 3.2], en: [0, -0.04, -o.fondo / 2 + 1.6], textura: tex.tierra({ color: o.arena, semilla: 5 }), sombra: false });
  return p.fin();
});
