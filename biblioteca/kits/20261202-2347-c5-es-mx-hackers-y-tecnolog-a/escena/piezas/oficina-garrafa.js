// Fuente de agua de oficina: mueble blanco con la garrafa azul boca abajo, grifos y vasos. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_garrafa', { mundo: 'comun', desc: 'Fuente de agua de oficina (1,45 m con la garrafa azul). Grifos rojo y azul y vasitos al lado. Mira a +Z.',
  op: { color: '#eef1f6', agua: '#5fb6ff' } }, (o) => {
  const p = new Pieza('oficina_garrafa');
  p.caja({ tam: [0.36, 0.95, 0.36], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.26, 0.2, 0.02], en: [0, 0.6, 0.18], color: '#c9ced8' });
  for (const [s, c] of [[-1, '#e23b3b'], [1, '#3d7fd9']]) p.caja({ tam: [0.04, 0.05, 0.05], en: [s * 0.06, 0.74, 0.2], color: c });
  p.caja({ tam: [0.2, 0.015, 0.1], en: [0, 0.55, 0.22], color: '#9aa4b2' });
  p.torno({ perfil: [[0.04, 0.95], [0.06, 1.0], [0.16, 1.06], [0.17, 1.38], [0.12, 1.45], [0.02, 1.46]], lados: 22, cristal: 0.55, color: o.agua });
  p.cilindro({ radio: 0.15, alto: 0.3, lados: 20, en: [0, 1.06, 0], color: o.agua, emite: '#3f8fe0', fuerza: 0.25 });
  // vasitos de papel
  p.cilindro({ radio: 0.035, alto: 0.2, lados: 10, en: [0.22, 0.6, 0.0], color: '#ffffff' });
  return p.fin();
});
