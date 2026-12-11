// Artesonado del techo del banco: vigas de madera cruzadas, con tirantes dorados. `en` es el centro del techo (y = altura).
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('banco_vigas', {
  mundo: 'comun',
  desc: 'Vigas de techo: `n` vigas a lo ancho (X) por `ancho` y `fondo` m, colgando 0,3 m del techo, con una moldura dorada al borde.',
  op: { ancho: 16, fondo: 8, n: 5, color: '#8a4a2a' },
}, (o) => {
  const p = new Pieza('banco_vigas');
  const madera = tex.madera({ color: o.color });
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + (i + 0.5) * (o.fondo / o.n);
    p.caja({ tam: [o.ancho, 0.3, 0.34], en: [0, -0.3, z], textura: madera });
    p.caja({ tam: [o.ancho, 0.05, 0.4], en: [0, -0.33, z], color: '#c9962f' });
  }
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.28, 0.24, o.fondo], en: [-o.ancho / 2 + 0.14 + i * (o.ancho - 0.28) / 4, -0.24, 0], textura: madera });
  return p.fin();
});
