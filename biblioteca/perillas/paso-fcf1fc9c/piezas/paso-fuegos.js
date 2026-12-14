// Pieza «paso_fuegos»: hogueras lejanas de un campamento en el valle (solo emisivos, sin luz puntual). Centro en el suelo.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('paso_fuegos', { mundo: 'medieval', desc: 'Grupo de hogueras lejanas (emisivos pequeños sin luz puntual) y tiendas diminutas, para el valle del fondo.', op: { n: 9, ancho: 40, fondo: 22, tam: 0.9, semilla: 3 } }, (o) => {
  const p = new Pieza('paso_fuegos');
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const x = r.entre(-0.5, 0.5) * o.ancho, z = r.entre(-0.5, 0.5) * o.fondo, s = o.tam * r.entre(0.8, 1.3);
    const q = p.parte('f' + i, { en: [x, 0, z] });
    q.cilindro({ radio: 0.5 * s, radio2: 0.7 * s, alto: 0.16 * s, lados: 8, color: '#4a4a60' });
    q.torno({ perfil: [[0, 0.1 * s], [0.4 * s, 0.2 * s], [0.34 * s, 0.9 * s], [0.12 * s, 1.5 * s], [0, 1.9 * s]], lados: 7, emite: '#ff9a2a', fuerza: 2.6, tinta: false, sombra: false });
    q.cilindro({ radio: 1.1 * s, radio2: 0, alto: 1.6 * s, en: [(r() < 0.5 ? -1 : 1) * 2.4 * s, 0, 0.8 * s], lados: 6, color: i % 2 ? '#7b4bd0' : '#3f66d8' });
  }
  p.anima((t, g) => {
    for (let i = 0; i < o.n; i++) { const f = g.userData.partes['f' + i]; if (f) f.children[1] && f.scale.set(1, 1 + 0.05 * Math.sin(t * 9 + i * 2), 1); }
  });
  return p.fin();
});
