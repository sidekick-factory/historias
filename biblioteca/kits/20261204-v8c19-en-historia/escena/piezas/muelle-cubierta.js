// Losa de muelle / de tierra firme: tablones (o adoquín) con la cara de arriba en y = 0 y el cuerpo bajo el agua.
// Con `borde: true` lleva un listón corrido y postes de atraque en su lado de atrás (−Z, el del mar).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_cubierta', {
  mundo: 'comun',
  desc: 'Losa de muelle (cara de arriba en y = 0, `ancho` × `fondo`, `grueso` hacia abajo). `textura`: tablones | adoquin. `borde` pone listón y postes en el lado −Z.',
  op: { ancho: 20, fondo: 10, grueso: 1.3, textura: 'tablones', color: '#b98a55', borde: false, semilla: 3 },
}, (o) => {
  const p = new Pieza('muelle_cubierta', { tinta: 'edificio' });
  const t = o.textura === 'adoquin' ? tex.adoquin({ color: o.color, semilla: o.semilla }) : tex.tablones({ color: o.color, semilla: o.semilla });
  p.caja({ tam: [o.ancho, o.grueso, o.fondo], en: [0, -o.grueso, 0], textura: t });
  if (o.borde) {
    const z = -o.fondo / 2 + 0.14;
    p.caja({ tam: [o.ancho, 0.17, 0.26], en: [0, 0, z], color: '#6e4a2c' });
    const n = Math.floor(o.ancho / 2.2);
    for (let i = 0; i <= n; i++) {
      const x = -o.ancho / 2 + 0.3 + i * ((o.ancho - 0.6) / n);
      p.cilindro({ radio: 0.15, alto: 0.5, lados: 8, en: [x, 0, z - 0.02], color: '#5a3d26' });
      p.cilindro({ radio: 0.12, alto: 0.04, lados: 8, en: [x, 0.5, z - 0.02], color: '#8a6a45' });
    }
  }
  return p.fin();
});
