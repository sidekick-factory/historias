// campamento_huellas — rastro de pisadas en la nieve (dos en dos) a lo largo de X, pegado al suelo (campamento, 1775).
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('campamento_huellas', { mundo: 'naturaleza', desc: 'Rastro de pisadas en la nieve a lo largo de X (`largo` 6 m). Sin tinta.', op: { largo: 6, paso: 0.62, color: '#a5b0d8', semilla: 1 } }, (o) => {
  const p = new Pieza('campamento_huellas', { tinta: 'suelo' });
  const r = azar(o.semilla + 3), n = Math.floor(o.largo / o.paso);
  for (let i = 0; i < n; i++) {
    const x = -o.largo / 2 + i * o.paso, z = (i % 2 ? 0.14 : -0.14) + r.entre(-0.03, 0.03);
    p.cilindro({ radio: 0.06, alto: 0.008, lados: 14, en: [x, 0.012, z], escala: [1.7, 1, 0.75], gira: r.entre(-12, 12), color: o.color, tinta: false, sombra: false });
  }
  return p.fin();
});
