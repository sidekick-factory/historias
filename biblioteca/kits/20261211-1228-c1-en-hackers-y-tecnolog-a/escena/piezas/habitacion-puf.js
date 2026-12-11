// Puf (sillón de bolitas) de gamer: esfera aplastada con costura y cojín. Alto 0,6 m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('habitacion_puf', { mundo: 'comun', desc: 'Puf redondo de 0,9 m de ancho y 0,6 de alto.', op: { color: '#18c8c8', color2: '#ff4fa0' } }, (o) => {
  const p = new Pieza('habitacion_puf');
  p.esfera({ radio: 0.46, achata: 0.72, en: [0, 0.3, 0], color: o.color, lados: 16 });
  p.esfera({ radio: 0.34, achata: 0.5, en: [0, 0.52, -0.1], color: o.color2, lados: 14, funde: false });
  return p.fin();
});
