// Plató fbi: persiana veneciana de lamas para tapar un hueco de ventana de `sala.huecos`. Centro de la base en `en`
// (la base del hueco), trasera en z = 0; mira a +Z (al interior). Las lamas entreabiertas dejan pasar rayas de sol.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('fbi_persiana', { mundo: 'actual', desc: 'Persiana veneciana de lamas entreabiertas (ancho × alto del hueco), con su cajón y su cordón. Trasera en z = 0, base en y = 0.',
  op: { ancho: 1.4, alto: 1.5, color: '#efe3c2', lamas: 15, abre: 38, bajada: 1 } }, (o) => {
  const p = new Pieza('fbi_persiana');
  const W = o.ancho, H = o.alto * o.bajada, paso = o.alto / o.lamas;
  p.caja({ tam: [W + 0.08, 0.08, 0.08], en: [0, o.alto - 0.04, 0.05], color: tono(o.color, 0.9) });
  const n = Math.max(1, Math.round(H / paso));
  for (let i = 0; i < n; i++) {
    const y = o.alto - 0.08 - (i + 0.5) * paso;
    p.caja({ tam: [W, 0.006, paso * 0.72], centro: true, en: [0, y, 0.05], gira: [o.abre, 0, 0], color: i % 2 ? o.color : tono(o.color, 0.97), tinta: i === n - 1, funde: i > 0 });
  }
  p.caja({ tam: [W + 0.02, 0.03, 0.06], en: [0, o.alto - 0.08 - n * paso - 0.02, 0.05], color: tono(o.color, 0.85) });
  p.cilindro({ radio: 0.006, alto: o.alto * 0.7, lados: 5, en: [W / 2 - 0.08, o.alto * 0.25, 0.1], color: '#d9cfb3', tinta: false });
  p.cilindro({ radio: 0.018, alto: 0.06, lados: 8, en: [W / 2 - 0.08, o.alto * 0.25 - 0.06, 0.1], color: '#b98a55' });
  return p.fin();
});
