// Telescopio refractor blanco sobre trípode (~1,6 m). El objetivo apunta hacia −X y arriba (a una ventana a su izquierda).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('laboratorio_telescopio', {
  mundo: 'actual',
  desc: 'Telescopio de tubo blanco sobre trípode oscuro (~1,6 m de alto). El objetivo apunta hacia −X y `inclina` grados hacia arriba (girarlo con `gira`). partes.tubo (pivote en la montura: rotation.z más negativo = más alto).',
  op: { color: '#f6f6f2', patas: '#3a3d4a', inclina: 30 },
}, (o) => {
  const p = new Pieza('laboratorio_telescopio');
  const hub = 1.0;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    p.tubo({ puntos: [[0, hub, 0], [Math.cos(a) * 0.46, 0.0, Math.sin(a) * 0.46]], radio: 0.022, lados: 6, curva: false, color: o.patas, funde: i > 0 });
    p.esfera({ radio: 0.03, lados: 8, en: [Math.cos(a) * 0.46, 0.02, Math.sin(a) * 0.46], color: '#16161c' });
  }
  p.cilindro({ radio: 0.12, alto: 0.02, lados: 3, en: [0, 0.45, 0], color: o.patas });              // bandeja
  p.cilindro({ radio: 0.065, alto: 0.12, lados: 12, en: [0, hub - 0.04, 0], color: '#2c2e3a' });
  p.caja({ tam: [0.1, 0.1, 0.12], en: [0, hub + 0.06, 0], color: '#5d6578' });
  const t = p.parte('tubo', { en: [0, hub + 0.2, 0], gira: [0, 0, -o.inclina] });
  t.cilindro({ radio: 0.085, alto: 1.15, lados: 18, gira: [0, 0, 90], centro: true, en: [-0.15, 0, 0], color: o.color });
  t.cilindro({ radio: 0.098, alto: 0.22, lados: 18, gira: [0, 0, 90], centro: true, en: [-0.64, 0, 0], color: o.color });
  t.cilindro({ radio: 0.1, alto: 0.05, lados: 18, gira: [0, 0, 90], centro: true, en: [-0.5, 0, 0], color: '#2c2e3a' });
  t.cilindro({ radio: 0.084, alto: 0.01, lados: 18, gira: [0, 0, 90], centro: true, en: [-0.752, 0, 0], color: '#8fd3ff', emite: '#8fd3ff', fuerza: 0.6 });
  t.cilindro({ radio: 0.04, alto: 0.16, lados: 10, gira: [0, 0, 90], centro: true, en: [0.5, 0, 0], color: '#2c2e3a' });
  t.cilindro({ radio: 0.026, alto: 0.12, lados: 10, en: [0.56, 0, 0], gira: [0, 0, 30], color: '#16161c' });   // ocular
  for (const x of [-0.25, 0.08]) t.cilindro({ radio: 0.096, alto: 0.035, lados: 14, gira: [0, 0, 90], centro: true, en: [x, 0, 0], color: '#2c2e3a' });
  t.caja({ tam: [0.04, 0.08, 0.03], en: [-0.08, -0.17, 0], color: '#5d6578' });
  t.cilindro({ radio: 0.026, alto: 0.3, lados: 10, gira: [0, 0, 90], centro: true, en: [-0.12, 0.13, 0], color: o.color });   // buscador
  for (const x of [-0.2, -0.04]) t.caja({ tam: [0.025, 0.05, 0.025], en: [x, 0.07, 0], color: '#2c2e3a' });
  return p.fin();
});
