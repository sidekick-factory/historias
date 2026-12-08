// La silla vacía de la secretaria que no existe: silla de oficina que se mece sola (gira en Y y se inclina un poco).
// Partes: `mece` (el grupo que se balancea). Mira a +Z; asiento a 0,48 m.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('oficina_silla', { mundo: 'actual', desc: 'Silla de oficina vacía que se mece sola.', op: { color: '#2f8ae0', base: '#2c2e3a', amplitud: 28, periodo: 3.2, gira: -25 } }, (o) => {
  const p = new Pieza('oficina_silla');
  const m = p.parte('mece', { en: [0, 0, 0] });
  m.pon(hacer('silla_oficina', { color: o.color, base: o.base, brazos: true }), { en: [0, 0, 0] });
  p.anima((t, g) => {
    const s = Math.sin((t / o.periodo) * Math.PI * 2);
    const mece = g.userData.partes.mece;
    mece.rotation.y = ((o.gira + s * o.amplitud) * Math.PI) / 180;
    mece.rotation.x = Math.sin((t / o.periodo) * Math.PI * 4) * 0.03;
  });
  return p.fin();
});
