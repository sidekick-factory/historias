// Charco de luz de la ventana (sin geometría): una luz puntual cálida de alba. Origen = centro de la luz.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('salaguerra_luzventana', {
  mundo: 'comun', desc: 'Luz puntual de ventana (sin forma): color y fuerza ajustables.', op: { color: '#ffc58a', fuerza: 2.2, alcance: 7.5 },
}, (o) => {
  const p = new Pieza('salaguerra_luzventana');
  p.luz({ en: [0, 0, 0], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
