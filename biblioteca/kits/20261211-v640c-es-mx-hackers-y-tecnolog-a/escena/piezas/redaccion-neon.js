// Rótulo luminoso de la web (logo en la pared).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_neon', {
  mundo: 'comun',
  desc: 'Rótulo de pared que emite (trasera en z = 0, origen en su centro): letrero con texto de color sobre fondo oscuro, marco y un charco de luz.',
  op: { texto: 'THE BYTE', ancho: 1.8, alto: 0.5, color: '#ff4fa8', fondo: '#1a1030', luz: false },
}, (o) => {
  const p = new Pieza('redaccion_neon');
  p.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.04], en: [0, 0, 0.02], centro: true, color: '#14121c' });
  p.pantalla({ tam: [o.ancho, o.alto], en: [0, 0, 0.045], tipo: 'texto', texto: o.texto, acento: o.color, fondo: o.fondo, fuerza: 2.2 });
  if (o.luz) p.luz({ en: [0, 0, 0.7], color: o.color, fuerza: 1.2, alcance: 4 });
  return p.fin();
});
