import { Pieza, registrar } from '../motor/src/motor.js';

// Cartel CERRADO apoyado en la repisa de la ventanilla, inclinado hacia atrás. El origen es el borde inferior.
registrar('plaza_cartel', { mundo: 'comun', desc: 'Cartel rojo grande de CERRADO apoyado en una repisa (0,95 x 0,42 m).', op: { texto: 'CERRADO', ancho: 0.95, alto: 0.42, fondo: '#d62f3f', colorTexto: '#fff6dc', inclina: 0 } }, (o) => {
  const p = new Pieza('plaza_cartel');
  const h = p.parte('tabla', { en: [0, 0, 0], gira: [o.inclina, 0, 0] });
  h.caja({ tam: [o.ancho + 0.08, o.alto + 0.08, 0.04], en: [0, o.alto / 2, 0], centro: true, color: '#7a1420' });
  h.cartel({ texto: o.texto, tam: [o.ancho, o.alto], en: [0, o.alto / 2, 0.022], fondo: o.fondo, colorTexto: o.colorTexto, borde: '#7a1420' });
  return p.fin();
});
