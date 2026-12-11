// taller_vigas — vigas de madera y cabios de un techo, para colgarlas bajo el techo de una sala (a lo ancho, a lo largo de X).
// `en` = el centro de la primera línea a la altura del techo; `alto` = altura del techo. Cuelgan 0,22 m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taller_vigas', { mundo: 'comun', desc: 'Vigas de techo (n) cruzando la sala a lo largo de X, y una viga cumbrera. `ancho`, `fondo`, `alto` de la sala.', op: { ancho: 8.6, fondo: 12, alto: 3.4, n: 5, color: '#5b3a29' } }, (o) => {
  const p = new Pieza('taller_vigas');
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + (i + 0.5) * (o.fondo / o.n);
    p.caja({ tam: [o.ancho, 0.22, 0.2], en: [0, o.alto - 0.22, z], color: o.color, sombra: false });
  }
  p.caja({ tam: [0.2, 0.18, o.fondo], en: [0, o.alto - 0.4, 0], color: '#4a2f22', sombra: false });
  return p.fin();
});
