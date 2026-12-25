// Camilla de urgencias con ruedas, barandillas y respaldo alzado; `ocupada` la deja con un paciente tapado.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('hospital_camilla', {
  mundo: 'actual',
  desc: 'Camilla de hospital de 2 m a lo largo de X (cabecera en −X, 0,9 m de alto) con colchón, sábana, barandillas y ruedas. `ocupada` pone un paciente tapado; `gotero` un soporte de suero.',
  op: { color: '#2f7fd6', sabana: '#f4f8ff', manta: '#e23b3b', ocupada: false, gotero: false },
}, (o) => {
  const p = new Pieza('hospital_camilla');
  const ACERO = '#c9d3df', OSC = '#3a4150';
  // base con patas y ruedas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.024, alto: 0.5, lados: 8, en: [sx * 0.78, 0.1, sz * 0.27], color: ACERO });
    p.cilindro({ radio: 0.075, alto: 0.05, lados: 12, centro: true, gira: [90, 0, 0], en: [sx * 0.78, 0.075, sz * 0.27], color: OSC });
  }
  for (const sz of [-1, 1]) p.caja({ tam: [1.62, 0.04, 0.05], en: [0, 0.34, sz * 0.27], color: ACERO, funde: true });
  p.caja({ tam: [0.05, 0.04, 0.54], en: [0, 0.34, 0], color: ACERO, funde: true });
  // plataforma, colchón, sábana
  p.caja({ tam: [1.98, 0.06, 0.76], en: [0, 0.6, 0], color: '#e6edf4' });
  p.caja({ tam: [1.94, 0.13, 0.72], en: [0, 0.66, 0], color: o.color });
  p.caja({ tam: [1.1, 0.06, 0.74], en: [0.4, 0.78, 0], color: o.sabana });
  p.caja({ tam: [0.5, 0.075, 0.745], en: [0.55, 0.78, 0], color: o.manta, funde: true });
  // cabecera alzada con almohada
  p.caja({ tam: [0.72, 0.1, 0.7], en: [-0.72, 0.84, 0], gira: [0, 0, -16], color: o.color });
  p.caja({ tam: [0.42, 0.1, 0.5], en: [-0.84, 0.95, 0], gira: [0, 0, -16], color: '#ffffff' });
  // barandillas
  for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.014, alto: 1.1, lados: 6, centro: true, gira: [0, 0, 90], en: [0.1, 1.0, sz * 0.385], color: ACERO });
    for (const x of [-0.45, 0.65]) p.cilindro({ radio: 0.014, alto: 0.32, lados: 6, en: [x, 0.68, sz * 0.385], color: ACERO, funde: true });
  }
  if (o.ocupada) {
    p.caja({ tam: [1.15, 0.2, 0.52], en: [0.3, 0.8, 0], color: tono(o.sabana, 0.96) });
    p.esfera({ radio: 0.12, achata: 1, en: [-0.82, 1.1, 0], color: '#f3c9a2' });
  }
  if (o.gotero) {
    p.cilindro({ radio: 0.016, alto: 1.9, lados: 6, en: [-0.95, 0, -0.55], color: ACERO });
    p.caja({ tam: [0.5, 0.04, 0.04], en: [-0.95, 0, -0.55], color: ACERO, funde: true });
    p.caja({ tam: [0.1, 0.22, 0.04], en: [-0.95, 1.55, -0.55], color: '#bfe9ff' });
    p.cilindro({ radio: 0.004, alto: 0.7, lados: 4, en: [-0.95, 0.85, -0.52], color: '#dfe9f0' });
  }
  return p.fin();
});
