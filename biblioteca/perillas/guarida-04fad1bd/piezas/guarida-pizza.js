// Caja de pizza abierta con trozos fríos (o cerrada), y taza de café con su plato.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_pizza', {
  mundo: 'actual',
  desc: 'Caja de pizza de cartón (0,42 m) abierta con trozos y una mordida; `abierta: false` la deja cerrada.',
  op: { abierta: true, trozos: 5 },
}, (o) => {
  const p = new Pieza('guarida_pizza');
  const w = 0.42;
  p.caja({ tam: [w, 0.045, w], color: '#d9b27a' });
  if (o.abierta) {
    p.cilindro({ radio: 0.19, alto: 0.014, lados: 22, en: [0, 0.045, 0], color: '#e8b04a' });
    p.cilindro({ radio: 0.15, alto: 0.016, lados: 22, en: [0, 0.052, 0], color: '#d6492f', funde: true });
    for (let i = 0; i < o.trozos; i++) { const a = i * 1.2; p.cilindro({ radio: 0.026, alto: 0.01, lados: 8, en: [Math.cos(a) * 0.09, 0.066, Math.sin(a) * 0.09], color: '#8b1f1f', funde: true }); }
    p.caja({ tam: [w, 0.2, 0.012], en: [0, 0.045, -w / 2], gira: [-20, 0, 0], color: '#c79c63' });
    p.caja({ tam: [w * 0.5, 0.02, 0.003], en: [0, 0.14, -w / 2 - 0.05], gira: [-20, 0, 0], color: '#c0392b', funde: true });
  } else {
    p.caja({ tam: [w, 0.012, w], en: [0, 0.045, 0], color: '#c79c63' });
    p.caja({ tam: [0.2, 0.004, 0.08], en: [0, 0.058, 0], color: '#c0392b', funde: true });
  }
  return p.fin();
});

registrar('guarida_taza', {
  mundo: 'actual',
  desc: 'Taza de café con asa y borde oscuro de café (0,1 m).',
  op: { color: '#f0efe6', cafe: '#3b2316' },
}, (o) => {
  const p = new Pieza('guarida_taza');
  p.cilindro({ radio: 0.12, alto: 0.012, lados: 16, color: '#cfd3e0' });
  p.cilindro({ radio: 0.052, alto: 0.1, lados: 14, en: [0, 0.01, 0], color: o.color });
  p.cilindro({ radio: 0.044, alto: 0.004, lados: 14, en: [0, 0.108, 0], color: o.cafe, funde: true });
  p.tubo({ puntos: [[0.05, 0.085, 0], [0.095, 0.08, 0], [0.095, 0.035, 0], [0.05, 0.03, 0]], radio: 0.011, lados: 6, color: o.color });
  return p.fin();
});
