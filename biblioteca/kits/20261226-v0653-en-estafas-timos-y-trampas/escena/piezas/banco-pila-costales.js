// Pila de costales de arpillera en el suelo (3 de pie, 2 acostados encima, 1 detrás); el del centro lleva el nombre del banco.
// Ocupa ~1,9 × 0,9 m y 1,3 m de alto. Mira a +Z. `en` = el centro de la base.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('banco_pila_costales', {
  mundo: 'dinero',
  desc: 'Pila de costales (1,9 × 1,3 m): tres de pie, dos acostados encima y uno detrás; el del centro rotulado MERCHANTS NATIONAL BANK. `color` el de la arpillera.',
  op: { color: '#d8c08a', texto: 'MERCHANTS\nNATIONAL\nBANK' },
}, (o) => {
  const p = new Pieza('banco_pila_costales');
  const sac = (x, y, z, gira, rot, tumbado = false) => p.pon(
    rot ? hacer('banco_costal_rotulado', { color: o.color, texto: o.texto, tumbado }) : hacer('saco', { color: o.color, tumbado, parche: true }),
    { en: [x, y, z], gira });
  // fila de atrás (dos, algo más altos por el escorzo)
  sac(-0.32, 0, -0.45, 14, false); sac(0.38, 0, -0.45, -10, false);
  // fila de delante: tres de pie, el del centro rotulado
  sac(-0.62, 0, 0.05, -8, false); sac(0.0, 0, 0.1, 0, true); sac(0.64, 0, 0.0, 12, false);
  // capa de arriba: dos acostados cruzados (sacos tumbados: eje largo en X)
  sac(-0.2, 0.74, -0.1, 6, false, true);
  sac(0.4, 0.76, -0.05, -10, false, true);
  return p.fin();
});
