// taller_serrin — mancha de serrín y virutas pegada al suelo (~1,2 m).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_serrin', { mundo: 'comun', desc: 'Mancha de serrín con virutas, pegada al suelo (~1,2 m).', op: { color: '#e0b47a', semilla: 1 } }, (o) => {
  const p = new Pieza('taller_serrin');
  const r = azar(o.semilla + 4);
  for (let i = 0; i < 6; i++) p.esfera({ radio: r.entre(0.18, 0.34), achata: 0.04, en: [r.entre(-0.4, 0.4), 0.015 + i * 0.002, r.entre(-0.3, 0.3)], lados: 9, color: tono(o.color, r.entre(0.88, 1.08)), tinta: false, sombra: false });
  for (let i = 0; i < 8; i++) p.cilindro({ radio: 0.03, alto: 0.012, lados: 8, centro: true, en: [r.entre(-0.5, 0.5), 0.03, r.entre(-0.4, 0.4)], gira: [r.entre(-30, 30), r.entre(0, 180), 0], color: tono('#f0c98a', r.entre(0.9, 1.1)), tinta: false, sombra: false });
  return p.fin();
});
