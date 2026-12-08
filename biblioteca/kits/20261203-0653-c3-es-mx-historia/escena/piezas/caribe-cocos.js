// Montón de cocos (verdes y marrones) con un machete clavado; para el puesto de fruta. ~0,6 m.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

registrar('caribe_cocos', { mundo: 'comun', desc: 'Montón de cocos (n) con una piña; 0,6 m de alto.', op: { n: 9, semilla: 4 } }, (o) => {
  const p = new Pieza('caribe_cocos');
  const r = azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const capa = i < 6 ? 0 : 1, a = i * 1.1 + r(), d = capa ? 0.1 : 0.27;
    p.esfera({ radio: 0.17, en: [Math.cos(a) * d, 0.17 + capa * 0.22, Math.sin(a) * d], lados: 10, color: i % 3 ? '#8aa83a' : '#6b4428' });
  }
  p.esfera({ radio: 0.14, en: [0.38, 0.14, 0.2], escala: [1, 1.3, 1], lados: 8, color: '#f2b630' });
  for (let k = 0; k < 5; k++) p.cilindro({ radio: 0.025, radio2: 0, alto: 0.2, lados: 4, en: [0.38 + Math.cos(k * 1.26) * 0.05, 0.38, 0.2 + Math.sin(k * 1.26) * 0.05], gira: [Math.sin(k * 1.26) * 25, 0, -Math.cos(k * 1.26) * 25], color: '#3fa045' });
  return p.fin();
});
