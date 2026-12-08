// Plató mapa: la chispa del rastro. Núcleo que emite (~0,4 m) con dos destellos en cruz y luz puntual; late sola
// (parte `nucleo`). Mira a +Z: llévala con lleva(piezas.chispa, punto, { camara }) para que dé la cara.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mapa_chispa', { mundo: 'comun', desc: 'Chispa de luz: esfera que emite (0,4 m) con destellos en cruz y luz puntual; late sola. Centro en `en`.',
  op: { color: '#fff3a8', halo: '#ffb43a', luz: true, fuerza: 2.6, alcance: 7 } }, (o) => {
  const p = new Pieza('mapa_chispa');
  const n = p.parte('nucleo', { en: [0, 0, 0] });
  n.esfera({ radio: 0.2, en: [0, 0, 0], emite: o.color, fuerza: 5, color: o.color, sombra: false, tinta: false });
  n.caja({ tam: [0.9, 0.06, 0.02], centro: true, en: [0, 0, 0.05], emite: o.halo, fuerza: 3.5, color: o.halo, sombra: false, tinta: false });
  n.caja({ tam: [0.06, 0.9, 0.02], centro: true, en: [0, 0, 0.05], emite: o.halo, fuerza: 3.5, color: o.halo, sombra: false, tinta: false });
  n.caja({ tam: [0.5, 0.05, 0.02], centro: true, en: [0, 0, 0.04], gira: [0, 0, 45], emite: o.color, fuerza: 3, color: o.color, sombra: false, tinta: false });
  n.caja({ tam: [0.5, 0.05, 0.02], centro: true, en: [0, 0, 0.04], gira: [0, 0, -45], emite: o.color, fuerza: 3, color: o.color, sombra: false, tinta: false });
  if (o.luz) p.luz({ en: [0, 0, 0.3], color: '#ffd77a', fuerza: o.fuerza, alcance: o.alcance });
  p.anima((t, g) => {
    const k = 1 + 0.18 * Math.sin(t * 31) + 0.1 * Math.sin(t * 13.7);
    const nu = g.userData.partes.nucleo; nu.scale.setScalar(k); nu.rotation.z = t * 2.2;
  });
  return p.fin();
});
