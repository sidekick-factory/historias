// La silla de oficina vacía que gira sola: envuelve la `silla_oficina` del kit en una parte que se mece en Y.
import { Pieza, hacer, registrar } from '../motor/src/motor.js';

registrar('oficina_silla', {
  mundo: 'comun',
  desc: 'Silla giratoria vacía que se mece sola (±26° en Y); mira a +Z.',
  op: { color: '#3a6fd8', vel: 1.5, amplitud: 0.45 },
}, (o) => {
  const p = new Pieza('oficina_silla');
  const g = p.parte('giro', { en: [0, 0, 0] });
  g.pon(hacer('silla_oficina', { color: o.color }), { en: [0, 0, 0] });
  p.anima((t, grupo) => { grupo.userData.partes.giro.rotation.y = Math.sin(t * o.vel) * o.amplitud; });
  return p.fin();
});
