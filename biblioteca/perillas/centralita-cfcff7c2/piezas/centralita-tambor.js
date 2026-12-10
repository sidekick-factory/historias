// Tambor de cable (0,9 m de diámetro, 0,6 de alto): bobina de madera con cable enrollado y el cabo suelto. Atrezo del suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_tambor', { mundo: 'actual', desc: 'Tambor de cable de 0,9 m con cable de color enrollado y el cabo suelto sobre el suelo.', op: { color: '#ff8a1f', madera: '#b98a55', semilla: 1 } }, (o) => {
  const p = new Pieza('centralita_tambor');
  p.cilindro({ radio: 0.45, alto: 0.06, color: o.madera, lados: 20 });
  p.cilindro({ radio: 0.45, alto: 0.06, en: [0, 0.54, 0], color: o.madera, lados: 20 });
  p.cilindro({ radio: 0.14, alto: 0.48, en: [0, 0.06, 0], color: '#8a5a33', lados: 12 });
  p.cilindro({ radio: 0.36, alto: 0.46, en: [0, 0.07, 0], color: o.color, lados: 20 });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.365, alto: 0.03, en: [0, 0.12 + i * 0.1, 0], color: '#ffd23f', lados: 20 });
  p.tubo({ puntos: [[0.34, 0.3, 0.1], [0.55, 0.05, 0.4], [0.9, 0.035, 0.6], [1.3, 0.035, 0.5]], radio: 0.035, color: o.color, lados: 6 });
  return p.fin();
});
