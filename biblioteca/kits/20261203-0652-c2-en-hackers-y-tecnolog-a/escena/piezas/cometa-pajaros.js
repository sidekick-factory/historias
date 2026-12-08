// Bandada de pájaros (V de alas que baten) para el cielo: 5 pájaros repartidos en unos 8 × 2 m, mirando a +Z. Se baten solos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_pajaros', { mundo: 'comun', desc: 'Bandada de 5 pájaros de alas batientes (≈8 × 2 m) para el cielo.', op: { color: '#2b2f45' } }, (o) => {
  const p = new Pieza('cometa_pajaros');
  const pos = [[0, 0], [-1.5, -0.5], [1.6, -0.4], [-3, -1.1], [3.1, -1.0]];
  pos.forEach(([x, y], i) => {
    for (const lado of [-1, 1]) {
      const a = p.parte(`ala${i}_${lado}`, { en: [x, y, 0] });
      a.extrusion({ forma: [[0, 0.04], [lado * 0.5, 0.2], [lado * 0.62, 0.1], [lado * 0.28, -0.07], [0, -0.06]], fondo: 0.03, color: o.color });
    }
    p.esfera({ radio: 0.08, en: [x, y, 0], escala: [1, 0.8, 1.3], color: o.color, lados: 6 });
  });
  p.anima((t, g) => {
    pos.forEach((_, i) => { const f = Math.sin(t * 5 + i * 1.3) * 0.45; for (const lado of [-1, 1]) g.userData.partes[`ala${i}_${lado}`].rotation.z = lado * f; });
  });
  return p.fin();
});
