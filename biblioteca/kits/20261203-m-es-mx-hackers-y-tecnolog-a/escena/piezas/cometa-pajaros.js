// Bandada de tres pájaros en "V" que aletean (formas planas, miran a +Z). Origen = el pájaro guía.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_pajaros', { mundo: 'comun', desc: 'Tres pájaros en V que baten las alas.', op: { color: '#2b2f4a' } }, (o) => {
  const p = new Pieza('cometa_pajaros', { tinta: 'objeto' });
  const sitios = [[0, 0, 0], [-1.5, -0.5, 0.6], [1.6, -0.55, 0.4]];
  sitios.forEach((s, i) => {
    p.esfera({ radio: 0.14, achata: 0.7, en: [s[0], s[1], s[2]], color: o.color });
    for (const lado of [-1, 1]) {
      const ala = p.parte(`ala${i}_${lado}`, { en: [s[0], s[1] + 0.02, s[2]] });
      ala.extrusion({ forma: [[0, 0.06], [lado * 0.7, 0.14], [lado * 0.5, -0.04], [0, -0.1]], fondo: 0.02, color: o.color, tinta: false });
    }
  });
  p.anima((t, g) => {
    sitios.forEach((s, i) => {
      const k = Math.sin(t * 7 + i * 1.7) * 0.5;
      g.userData.partes[`ala${i}_-1`].rotation.z = -k;
      g.userData.partes[`ala${i}_1`].rotation.z = k;
    });
  });
  return p.fin();
});
