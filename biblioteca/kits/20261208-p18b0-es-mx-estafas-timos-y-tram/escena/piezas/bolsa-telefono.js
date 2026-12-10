// Plató bolsa: teléfono de sobremesa de disco de los sesenta (0,2 m de alto), para las mesas del parqué.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bolsa-telefono', { mundo: 'bolsa', desc: 'Teléfono negro de disco de los sesenta (0,25 × 0,2 m): cuerpo, disco blanco al frente (+Z), auricular atravesado arriba y cable rizado.', op: { color: '#1d1f2b', disco: '#f2efe6' } }, (o) => {
  const p = new Pieza('bolsa-telefono');
  p.torno({ perfil: [[0.0, 0], [0.13, 0], [0.12, 0.05], [0.085, 0.11], [0.0, 0.12]], lados: 4, gira: 45, escala: [1, 1, 0.85], color: o.color, plana: true });
  p.cilindro({ radio: 0.055, alto: 0.012, lados: 16, en: [0, 0.06, 0.09], gira: [-55, 0, 0], color: o.disco });
  p.cilindro({ radio: 0.018, alto: 0.016, lados: 10, en: [0, 0.06, 0.092], gira: [-55, 0, 0], color: '#c0392b' });
  // auricular: mango y dos copas
  p.tubo({ puntos: [[-0.13, 0.15, 0], [-0.06, 0.165, 0], [0.06, 0.165, 0], [0.13, 0.15, 0]], radio: 0.022, lados: 8, color: o.color });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.04, radio2: 0.032, alto: 0.05, lados: 12, en: [s * 0.13, 0.11, 0], color: o.color });
  p.tubo({ puntos: [[-0.12, 0.02, -0.05], [-0.2, 0.0, -0.02], [-0.24, 0.06, 0.05], [-0.16, 0.1, 0.02]], radio: 0.008, lados: 5, color: o.color });
  return p.fin();
});
