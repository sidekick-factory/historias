// Techo con vigas y paneles de luz (para que el techo no sea un plano oscuro). Origen: centro del techo, justo bajo él; cuelga 0,25 m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('porteria_techo', {
  mundo: 'comun',
  desc: 'Vigas transversales y paneles luminosos bajo el techo de una sala.',
  op: { ancho: 20, fondo: 10, viga: '#1b2268' },
}, (o) => {
  const p = new Pieza('porteria_techo', { tinta: 'edificio' });
  const zs = [-4.2, -1.4, 1.4, 4.2];
  zs.forEach((z) => p.caja({ tam: [o.ancho, 0.25, 0.3], en: [0, -0.25, z], color: o.viga }));
  const n = Math.floor(o.ancho / 2.5);
  for (let i = 0; i < n; i++) {
    const x = -o.ancho / 2 + 1.25 + i * 2.5;
    for (const z of [-2.8, 0, 2.8]) p.caja({ tam: [1.3, 0.04, 0.7], en: [x, -0.04, z], color: '#d6e4ff', emite: '#cfe0ff', fuerza: 1.25, sombra: false });
  }
  return p.fin();
});
