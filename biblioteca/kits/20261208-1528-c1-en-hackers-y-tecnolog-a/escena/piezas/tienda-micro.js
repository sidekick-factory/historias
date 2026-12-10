// Micrófono de pie de megafonía (años 60): base redonda, caña, cabeza grande de rejilla plateada y piloto rojo.
// Mira a +Z; la cabeza queda a `alto` m (1,05: a la boca de un niño de 1,2 m; un adulto se inclina). Un cable sale por
// detrás hacia -X (`cable` m). partes.cabeza (la rejilla), partes.piloto (luz roja que emite).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_micro', { mundo: 'comun', desc: 'Micrófono de megafonía sobre pie (cabeza a `alto` m, atrezo grande), con piloto rojo y cable hacia -X. partes.cabeza, partes.piloto.',
  op: { alto: 1.05, color: '#2f3340', rejilla: '#c9ced8', piloto: '#ff3b30', cable: 0.7 } }, (o) => {
  const p = new Pieza('tienda_micro');
  const H = o.alto;
  p.cilindro({ radio: 0.2, radio2: 0.17, alto: 0.05, lados: 18, color: o.color });
  p.cilindro({ radio: 0.05, radio2: 0.045, alto: 0.07, lados: 10, en: [0, 0.05, 0], color: o.color, funde: true });
  p.cilindro({ radio: 0.022, alto: H - 0.2, lados: 8, en: [0, 0.1, 0], color: '#9aa3b2' });
  p.cilindro({ radio: 0.04, alto: 0.1, lados: 8, en: [0, H - 0.14, 0], color: o.color });
  // soporte en U y cabeza inclinada hacia arriba
  const c = p.parte('cabeza', { en: [0, H, 0.02], gira: [-28, 0, 0] });
  c.esfera({ radio: 0.105, achata: 1.35, en: [0, 0.1, 0], lados: 16, color: o.rejilla });
  c.cilindro({ radio: 0.108, alto: 0.03, lados: 16, en: [0, 0.095, 0], color: '#6b7385', funde: true });
  c.cilindro({ radio: 0.108, alto: 0.03, lados: 16, en: [0, 0.145, 0], color: '#6b7385', funde: true });
  c.cilindro({ radio: 0.045, alto: 0.1, lados: 10, en: [0, -0.1, 0], color: o.color });
  p.parte('piloto', { en: [0, 0, 0] }).esfera({ radio: 0.026, en: [0, H - 0.25, 0.045], lados: 8, color: o.piloto, emite: o.piloto, fuerza: 2 });
  // cable en el suelo
  p.tubo({ puntos: [[0, 0.02, -0.12], [-o.cable * 0.4, 0.02, -0.3], [-o.cable * 0.8, 0.02, -0.2], [-o.cable, 0.02, -0.4]], radio: 0.012, lados: 5, color: '#22242e', tinta: false });
  return p.fin();
});
