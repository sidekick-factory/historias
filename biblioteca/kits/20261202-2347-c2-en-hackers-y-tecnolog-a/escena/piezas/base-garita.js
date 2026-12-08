// Garita de guardia: caseta de 1,6 × 1,6 m (2,7 de alto) verde caqui con ventanas encendidas, tejadillo y rótulo «GUARD».
// Frente a +Z: antepecho y ventanas en los cuatro lados.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('base_garita', {
  mundo: 'actual',
  desc: 'Garita de guardia de 1,6 × 1,6 × 2,7 m, verde caqui, ventanas encendidas y rótulo arriba. Frente a +Z.',
  op: { color: '#7c7d46', remate: '#efe9d6', texto: 'GUARD', luz: true },
}, (o) => {
  const p = new Pieza('base_garita', { tinta: 'edificio' });
  const w = 1.6, h = 2.35, c = o.color, t = util.tono;
  p.caja({ tam: [w + 0.1, 0.12, w + 0.1], color: '#8d8e96' });                                     // losa
  // interior iluminado (se ve por los cristales)
  p.caja({ tam: [w - 0.14, h - 0.2, w - 0.14], en: [0, 0.12, 0], emite: '#ffd98a', fuerza: 1.25, sombra: false, tinta: false });
  // antepecho de los cuatro lados
  p.caja({ tam: [w, 1.0, 0.1], en: [0, 0.12, w / 2 - 0.05], color: c });
  p.caja({ tam: [w, 1.0, 0.1], en: [0, 0.12, -w / 2 + 0.05], color: c });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, 1.0, w], en: [s * (w / 2 - 0.05), 0.12, 0], color: c });
  // pilares y dintel
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.12, h, 0.12], en: [sx * (w / 2 - 0.06), 0.12, sz * (w / 2 - 0.06)], color: t(c, 0.85) });
  p.caja({ tam: [w, 0.35, w], en: [0, 0.12 + h - 0.35, 0], color: c });
  // franja blanca y tejadillo
  p.caja({ tam: [w + 0.04, 0.1, w + 0.04], en: [0, 1.1, 0], color: o.remate });
  p.caja({ tam: [w + 0.5, 0.14, w + 0.5], en: [0, 0.12 + h, 0], color: t(c, 0.7) });
  p.caja({ tam: [w + 0.56, 0.05, w + 0.56], en: [0, 0.12 + h + 0.14, 0], color: o.remate, funde: true });
  // marcos de ventana (cruz)
  for (const [x, z, g] of [[0, w / 2 - 0.02, 0], [0, -w / 2 + 0.02, 0], [w / 2 - 0.02, 0, 90], [-w / 2 + 0.02, 0, 90]]) p.caja({ tam: [0.05, 1.0, 0.05], en: [x, 1.2, z], gira: g, color: t(c, 0.8), funde: true });
  p.cartel({ texto: o.texto, tam: [1.3, 0.3], en: [0, 0.12 + h - 0.17, w / 2 + 0.01], fondo: '#f6f0d8', colorTexto: '#2a2a1a', borde: '#2a2a1a' });
  // reflector en el tejado
  p.cilindro({ radio: 0.1, radio2: 0.14, alto: 0.2, centro: true, gira: [70, 0, 0], en: [0.5, 0.12 + h + 0.35, 0.6], color: '#3a3d4a' });
  p.cilindro({ radio: 0.11, alto: 0.02, centro: true, gira: [70, 0, 0], en: [0.5, 0.12 + h + 0.31, 0.7], emite: '#fff3c8', fuerza: 3, sombra: false });
  if (o.luz) p.luz({ en: [0, 1.9, 1.3], color: '#ffd98a', fuerza: 1.6, alcance: 5 });
  return p.fin();
});
