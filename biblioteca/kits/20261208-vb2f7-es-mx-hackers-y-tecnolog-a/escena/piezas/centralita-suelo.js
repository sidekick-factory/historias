// `centralita_techo`: paneles fluorescentes del techo (origen: bajo el techo, en el centro de la sala; emiten).
// `centralita_hilos`: cables de colores por el suelo, de los racks laterales a las mesas y al cable doble (origen en el suelo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_techo', { mundo: 'actual', desc: 'Paneles fluorescentes emisivos en el techo (5 columnas × 4 filas) para llenar el techo de una sala de 16 × 12 m.', op: {} }, () => {
  const p = new Pieza('centralita_techo');
  for (const x of [-6, -3, 0, 3, 6]) for (const z of [-5, -2, 1, 4]) {
    p.caja({ tam: [0.5, 0.05, 2.0], en: [x, -0.05, z], centro: false, emite: '#e4f4ff', fuerza: 2.0, tinta: false, sombra: false });
    p.caja({ tam: [0.62, 0.03, 2.12], en: [x, -0.02, z], color: '#8d96a6', tinta: false, sombra: false });
  }
  return p.fin();
});

registrar('centralita_hilos', { mundo: 'actual', desc: 'Cables de colores por el suelo de la central (tubos finos que serpentean).', op: {} }, () => {
  const p = new Pieza('centralita_hilos');
  const H = [
    ['#ff8a1f', [[-7.0, 0.7], [-6.2, 0.2], [-5.6, -0.5], [-5.3, -0.95]]],
    ['#ffd23f', [[-7.0, 1.4], [-6.0, 1.8], [-4.8, 1.0], [-4.0, 0.9]]],
    ['#35d0ff', [[7.0, 0.2], [6.0, -0.4], [5.0, -1.2], [4.6, -1.3]]],
    ['#ff4d8a', [[7.0, 1.6], [6.0, 2.2], [4.4, 2.0], [3.4, 2.8], [2.2, 3.2]]],
    ['#7dff5c', [[-2.2, 4.8], [-1.0, 3.9], [0.6, 4.1], [1.8, 3.4]]],
  ];
  for (const [c, pts] of H) p.tubo({ puntos: pts.map(([x, z]) => [x, 0.045, z]), radio: 0.04, color: c, lados: 6 });
  return p.fin();
});
