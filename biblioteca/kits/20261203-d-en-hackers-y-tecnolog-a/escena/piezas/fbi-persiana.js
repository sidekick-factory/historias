// Plató fbi · persiana veneciana para el hueco de una ventana (lamas entreabiertas, cordón).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_persiana', {
  mundo: 'comun',
  desc: 'Plató fbi: persiana veneciana de `ancho` × `alto` m con las lamas entreabiertas; `en` = centro de la base del hueco, delante del cristal. Mira a +Z. `bajada` (0..1) cuánta altura tapa.',
  op: { ancho: 1.6, alto: 1.6, bajada: 0.62, color: '#efe6cf' },
}, (o) => {
  const p = new Pieza('fbi_persiana');
  const H = o.alto, W = o.ancho, tapa = H * o.bajada, n = Math.round(tapa / 0.075);
  p.caja({ tam: [W + 0.06, 0.07, 0.07], en: [0, H - 0.07, 0.04], color: o.color });
  for (let i = 0; i < n; i++) p.caja({ tam: [W, 0.012, 0.06], en: [0, H - 0.1 - i * 0.075, 0.04], gira: [-28, 0, 0], color: o.color, funde: i > 0, sombra: true });
  p.caja({ tam: [W + 0.02, 0.025, 0.05], en: [0, H - 0.1 - n * 0.075, 0.04], color: o.color });
  p.cilindro({ radio: 0.006, alto: tapa + 0.2, lados: 6, en: [W / 2 - 0.08, H - 0.3 - tapa, 0.08], color: '#d8cdb2', tinta: false });
  p.cilindro({ radio: 0.018, alto: 0.06, lados: 8, en: [W / 2 - 0.08, H - 0.36 - tapa, 0.08], color: '#d8cdb2' });
  return p.fin();
});
