// Panel liso (tablero, franja de pared, luminaria de techo): una caja de color o que emite luz.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hospital_panel', {
  mundo: 'actual',
  desc: 'Panel liso de `tam` [ancho, alto, fondo] m centrado en `en`; con `emite` es una luminaria que brilla. Para franjas de pared (fondo 0,02) y luminarias de techo.',
  op: { tam: [1.4, 0.05, 0.5], color: '#e9f2f6', emite: null, fuerza: 2.4 },
}, (o) => {
  const p = new Pieza('hospital_panel');
  p.caja({ tam: o.tam, centro: true, ...(o.emite ? { emite: o.emite, fuerza: o.fuerza, sombra: false } : { color: o.color }) });
  return p.fin();
});
