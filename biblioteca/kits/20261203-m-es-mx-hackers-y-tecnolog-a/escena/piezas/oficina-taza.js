// Taza de café roja con humo que sube (anima). 9 cm de alto, apoyada en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_taza', { mundo: 'actual', desc: 'Taza humeante de 9 cm; el humo sube solo.', op: { color: '#d62f2f' } }, (o) => {
  const p = new Pieza('oficina_taza');
  p.cilindro({ radio: 0.05, alto: 0.095, lados: 14, color: o.color });
  p.cilindro({ radio: 0.043, alto: 0.004, lados: 14, en: [0, 0.092, 0], color: '#4a2a18', funde: true, tinta: false });
  p.tubo({ puntos: [[0.05, 0.07, 0], [0.09, 0.065, 0], [0.09, 0.03, 0], [0.05, 0.025, 0]], radio: 0.011, lados: 6, color: o.color });
  const humos = [];
  for (let i = 0; i < 4; i++) {
    const h = p.parte('humo' + i, { en: [0, 0.1, 0] });
    h.esfera({ radio: 0.03, lados: 8, color: '#fff7ea', tinta: false, sombra: false });
    humos.push(h);
  }
  p.anima((t, g) => {
    humos.forEach((_, i) => {
      const k = (t * 0.3 + i / 4) % 1, h = g.userData.partes['humo' + i];
      h.position.set(Math.sin(k * 7 + i * 2) * 0.03 * k, 0.1 + k * 0.38, 0.0);
      h.scale.setScalar(Math.max(0.001, Math.sin(Math.min(1, k * 1.15) * Math.PI) * (0.7 + k * 1.2)));
    });
  });
  return p.fin();
});
