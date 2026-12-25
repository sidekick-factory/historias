// Globo terráqueo antiguo sobre pie de madera, para el despacho.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('oficina_globo', {
  mundo: 'comun',
  desc: 'Globo terráqueo de despacho en su pie de madera con meridiano de latón (1,25 m de alto).',
  op: { mar: '#2a74c9', tierra: '#e3b84a' },
}, (o) => {
  const p = new Pieza('oficina_globo');
  const t = texturaPropia('oficina_globo:' + o.mar + o.tierra, null, [512, 256], (g, w, h, r) => {
    g.fillStyle = o.mar; g.fillRect(0, 0, w, h);
    g.fillStyle = o.tierra;
    for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(r.entre(0, w), r.entre(50, h - 50), r.entre(25, 60), r.entre(15, 40), r.entre(0, 3), 0, Math.PI * 2); g.fill(); }
  });
  p.cilindro({ radio: 0.3, radio2: 0.24, alto: 0.07, lados: 10, color: '#4a2410' });
  p.cilindro({ radio: 0.04, alto: 0.7, lados: 6, en: [0, 0.07, 0], color: '#4a2410', tinta: false });
  p.cilindro({ radio: 0.22, radio2: 0.04, alto: 0.1, lados: 8, en: [0, 0.07, 0], color: '#6b3a1c', funde: true });
  const esf = p.parte('esfera', { en: [0, 0.97, 0], gira: [0, 0, 18] });
  esf.esfera({ radio: 0.3, lados: 20, textura: t, en: [0, 0, 0] });
  esf.cilindro({ radio: 0.012, alto: 0.74, lados: 5, centro: true, color: '#c98a2c', tinta: false });
  p.tubo({ puntos: [[0, 0.78, 0.33], [0.2, 0.9, 0.33], [0.33, 1.1, 0.31], [0.3, 1.3, 0.25]], radio: 0.012, lados: 5, color: '#c98a2c', tinta: false });
  return p.fin();
});
