// calle_foco: farol de pared / aplique con su luz cálida (para el toldo de la tienda y la puerta del banco).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_foco', { mundo: 'comun', desc: 'Aplique pequeño (pantalla emisiva de 24 cm) con luz puntual cálida; origen en su centro.', op: { color: '#ffd9a0', fuerza: 1.6, alcance: 5, luz: true } }, (o) => {
  const p = new Pieza('calle_foco');
  p.caja({ tam: [0.1, 0.1, 0.12], centro: true, en: [0, 0, -0.06], color: '#2f3340' });
  p.caja({ tam: [0.24, 0.1, 0.1], centro: true, en: [0, 0, 0.02], color: o.color, emite: o.color, fuerza: 3.2, sombra: false });
  if (o.luz) p.luz({ en: [0, -0.1, 0.35], color: o.color, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
