// museo_artesonado — vigas de madera oscura con filetes dorados bajo el techo: rompe el techo liso. Origen en el centro del techo (y = altura del techo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('museo_artesonado', { mundo: 'comun', desc: 'Vigas cruzadas bajo un techo de `ancho` x `fondo` m (origen en el centro, a la altura del techo): `n` vigas transversales y 2 longitudinales.', op: { ancho: 9, fondo: 6, n: 4, color: '#5b2a1c', filete: '#c9962f' } }, (o) => {
  const p = new Pieza('museo_artesonado', { tinta: 'edificio' });
  const H = 0.26;
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + (o.fondo * (i + 0.5)) / o.n;
    p.caja({ tam: [o.ancho, H, 0.32], en: [0, -H, z], color: o.color });
    p.caja({ tam: [o.ancho, 0.03, 0.2], en: [0, -H - 0.03, z], color: o.filete, funde: true });
  }
  for (const x of [-o.ancho / 4, o.ancho / 4]) {
    p.caja({ tam: [0.3, H * 0.8, o.fondo], en: [x, -H * 0.8, 0], color: o.color });
    p.caja({ tam: [0.18, 0.03, o.fondo], en: [x, -H * 0.8 - 0.03, 0], color: o.filete, funde: true });
  }
  return p.fin();
});
