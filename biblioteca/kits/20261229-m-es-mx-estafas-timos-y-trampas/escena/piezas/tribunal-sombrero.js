// Pieza del plató tribunal: sombrero de paja boca arriba lleno de monedas (la colecta de los granjeros).
// partes.monedas: el montón (escala.y 0 = vacío, 1 = lleno). partes.brillo no existe: usa efectos 'brillos' sobre su id.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tribunal_sombrero', {
  mundo: 'comun',
  desc: 'Sombrero de paja boca arriba con un montón de monedas de oro (partes.monedas, escala.y de 0 a 1).',
  op: { paja: '#d9b45a', cinta: '#b3202c', oro: '#f6c32c', lleno: 1, escala: 1 },
}, (o) => {
  const p = new Pieza('tribunal_sombrero');
  p.cilindro({ radio: 0.3, alto: 0.025, lados: 18, en: [0, 0, 0], color: o.paja });
  p.cilindro({ radio: 0.17, radio2: 0.15, alto: 0.12, lados: 16, en: [0, 0.02, 0], color: o.paja });
  p.cilindro({ radio: 0.172, alto: 0.03, lados: 16, en: [0, 0.03, 0], color: o.cinta, funde: true });
  const m = p.parte('monedas', { en: [0, 0.12, 0] });
  m.cilindro({ radio: 0.15, alto: 0.03, lados: 14, en: [0, 0, 0], color: o.oro });
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4, r = 0.02 + (i % 5) * 0.025;
    m.cilindro({ radio: 0.04, alto: 0.012, lados: 10, en: [Math.cos(a) * r, 0.03 + (i % 4) * 0.012, Math.sin(a) * r], gira: [(i % 3) * 14 - 14, 0, (i % 4) * 12 - 18], color: i % 2 ? o.oro : '#ffd95a', emite: '#8a5a00', fuerza: 0.4 });
  }
  const g = p.fin();
  g.userData.partes.monedas.scale.y = o.lleno;
  g.scale.setScalar(o.escala);
  return g;
});
