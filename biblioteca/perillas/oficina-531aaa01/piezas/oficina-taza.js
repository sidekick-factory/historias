// Taza de café humeante: tres hilos de vapor que suben y se desvanecen solos (función pura de t).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_taza', {
  mundo: 'comun',
  desc: 'Taza de café roja con vapor animado (0,12 m); base en y = 0.',
  op: { color: '#e23b3b' },
}, (o) => {
  const p = new Pieza('oficina_taza');
  p.cilindro({ radio: 0.055, radio2: 0.05, alto: 0.11, lados: 16, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.046, alto: 0.004, lados: 16, en: [0, 0.106, 0], color: '#4a2410', funde: true });
  p.tubo({ puntos: [[0.052, 0.085, 0], [0.095, 0.075, 0], [0.095, 0.04, 0], [0.05, 0.025, 0]], radio: 0.011, lados: 6, color: o.color });
  p.cilindro({ radio: 0.075, alto: 0.008, lados: 18, en: [0, -0.003, 0], color: '#f6f1e2' });
  for (let i = 0; i < 3; i++) {
    const v = p.parte('vapor' + i, { en: [(i - 1) * 0.03, 0.12, 0] });
    v.esfera({ radio: 0.03, achata: 0.7, color: '#fff6ee', tinta: false, sombra: false });
  }
  p.anima((t, g) => {
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.45 + i / 3) % 1;
      const v = g.userData.partes['vapor' + i];
      v.position.set((i - 1) * 0.03 + Math.sin(k * 6 + i * 2) * 0.025, 0.12 + k * 0.38, 0);
      const e = Math.sin(Math.PI * Math.min(1, k * 1.15)) * (0.8 + k * 1.2);
      v.scale.setScalar(Math.max(0.01, e));
    }
  });
  return p.fin();
});
