// Osito de peluche sentado, de ~0,4 m, mirando a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nathan_peluche', {
  mundo: 'comun',
  desc: 'Osito de peluche sentado de 0,4 m, mira a +Z.',
  op: { color: '#c98a4a', vientre: '#f3d9a8', lazo: '#e23b3b', escala: 1 },
}, (o) => {
  const p = new Pieza('nathan_peluche');
  const c = o.color;
  p.esfera({ radio: 0.5, en: [0, 0.14, 0], escala: [0.17, 0.17, 0.15], lados: 12, color: c });
  p.esfera({ radio: 0.5, en: [0, 0.14, 0.065], escala: [0.11, 0.12, 0.05], lados: 10, color: o.vientre, funde: true });
  p.esfera({ radio: 0.5, en: [0, 0.31, 0.01], escala: [0.16, 0.14, 0.14], lados: 12, color: c });
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.5, en: [s * 0.07, 0.4, 0], escala: [0.07, 0.07, 0.04], lados: 8, color: c });
    p.esfera({ radio: 0.5, en: [s * 0.07, 0.4, 0.02], escala: [0.04, 0.04, 0.02], lados: 8, color: o.vientre, funde: true });
    p.esfera({ radio: 0.5, en: [s * 0.1, 0.17, 0.03], escala: [0.07, 0.13, 0.07], lados: 8, color: c, gira: [0, 0, s * 20] });
    p.esfera({ radio: 0.5, en: [s * 0.065, 0.04, 0.09], escala: [0.08, 0.06, 0.12], lados: 8, color: c });
    p.esfera({ radio: 0.5, en: [s * 0.035, 0.33, 0.085], escala: [0.025, 0.025, 0.015], lados: 6, color: '#1a1220', tinta: false });
  }
  p.esfera({ radio: 0.5, en: [0, 0.295, 0.09], escala: [0.07, 0.05, 0.05], lados: 8, color: o.vientre });
  p.esfera({ radio: 0.5, en: [0, 0.31, 0.118], escala: [0.03, 0.02, 0.02], lados: 6, color: '#1a1220', tinta: false });
  p.caja({ tam: [0.15, 0.03, 0.03], en: [0, 0.215, 0.07], color: o.lazo });
  p.caja({ tam: [0.05, 0.05, 0.03], en: [0.02, 0.205, 0.085], color: o.lazo, funde: true });
  const g = p.fin();
  g.scale.setScalar(o.escala);
  return g;
});
