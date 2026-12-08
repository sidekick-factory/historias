// Sobres tirados en el suelo (plató «filtro»): `n` sobres tumbados en un círculo de `radio`, 1,5 cm sobre el suelo.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
import './sobre.js';

registrar('filtro_monton', { mundo: 'comun', desc: 'Sobres tirados por el suelo (tumbados), en un círculo de `radio` m.',
  op: { n: 8, radio: 1.2, semilla: 1, pila: 0 } }, (o) => {
  const p = new Pieza('filtro_monton');
  const r = util.azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const ang = r() * Math.PI * 2, rad = Math.sqrt(r()) * o.radio;
    p.pon(hacer('sobre', { ribete2: r() < 0.5 ? '#2456c8' : '#e23b3b' }), { en: [Math.sin(ang) * rad, 0.015 + i * 0.002, Math.cos(ang) * rad], gira: [-90, r() * 360, 0], escala: r.entre(0.9, 1.2) });
  }
  // pila apoyada en el centro: sobres de pie inclinados
  for (let i = 0; i < o.pila; i++) p.pon(hacer('sobre', {}), { en: [r.entre(-0.2, 0.2), 0.01, r.entre(-0.15, 0.15)], gira: [r.entre(-25, 25), r.entre(-60, 60), r.entre(-15, 15)] });
  return p.fin();
});
