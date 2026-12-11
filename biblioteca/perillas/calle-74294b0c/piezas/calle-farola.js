// Farola de gas de 1906: poste de hierro fundido verde oscuro con pie acanalado, travesaño para la escalera del farolero
// y linterna de cristal con cuatro caras y tejadillo. Luz cálida opcional (un plató admite 10 luces puntuales).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('calle_farola', {
  mundo: 'comun',
  desc: 'Farola de gas de hierro fundido (alto 3,9 m) con linterna de cristal que emite y charco de luz cálida opcional.',
  op: { alto: 3.9, color: '#27342f', colorLuz: '#ffd88a', luz: true, fuerza: 2.6, alcance: 11 },
}, (o) => {
  const p = new Pieza('calle_farola');
  const h = o.alto, c = o.color;
  p.torno({ perfil: [[0.2, 0], [0.2, 0.12], [0.15, 0.2], [0.17, 0.3], [0.1, 0.45], [0.1, 0.8]], lados: 12, color: c });
  p.cilindro({ radio: 0.065, radio2: 0.05, alto: h - 0.8, lados: 8, en: [0, 0.8, 0], color: c, funde: true });
  p.cilindro({ radio: 0.1, alto: 0.1, lados: 10, en: [0, 2.35, 0], color: c });                       // collarín
  p.caja({ tam: [0.62, 0.05, 0.05], en: [0, h - 1.15, 0], color: c });                                   // travesaño de la escalera
  p.cilindro({ radio: 0.07, alto: 0.08, lados: 8, en: [-0.31, h - 1.15, 0], gira: [0, 0, 90], centro: true, color: c, funde: true });
  p.cilindro({ radio: 0.07, alto: 0.08, lados: 8, en: [0.31, h - 1.15, 0], gira: [0, 0, 90], centro: true, color: c, funde: true });
  // linterna
  const y = h - 0.55;
  p.caja({ tam: [0.44, 0.07, 0.44], en: [0, y - 0.05, 0], color: c });
  p.caja({ tam: [0.32, 0.5, 0.32], en: [0, y, 0], emite: o.colorLuz, fuerza: 2.2, sombra: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.04, 0.52, 0.04], en: [sx * 0.19, y, sz * 0.19], color: c, tinta: false });
  p.caja({ tam: [0.5, 0.06, 0.5], en: [0, y + 0.5, 0], color: c });
  p.cilindro({ radio: 0.36, radio2: 0.05, alto: 0.3, lados: 4, en: [0, y + 0.55, 0], gira: [0, 45, 0], color: tono(c, 1.1) });
  p.esfera({ radio: 0.05, en: [0, y + 0.88, 0], color: c, tinta: false });
  if (o.luz) p.luz({ en: [0, y - 0.1, 0.25], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
