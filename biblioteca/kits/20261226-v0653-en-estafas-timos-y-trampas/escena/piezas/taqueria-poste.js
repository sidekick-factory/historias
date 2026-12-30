// Poste de concreto de calle de la Ciudad de México con travesaños, aisladores, transformador y la maraña de cables
// que cuelga hasta otros postes (`cables`: lista de [dx, dy, dz] hacia el otro poste, relativos a este). Origen: pie del poste.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('taqueria_poste', {
  mundo: 'actual',
  desc: 'Poste de concreto con travesaños, transformador y cables caídos hacia otros postes (cables: [[dx,dy,dz], ...]).',
  op: { alto: 8.2, cables: [], transformador: true, semilla: 1, hilos: 5 },
}, (o) => {
  const p = new Pieza('taqueria_poste');
  const r = azar(o.semilla * 13 + 3);
  const A = o.alto;
  p.cilindro({ radio: 0.17, radio2: 0.1, alto: A, lados: 10, color: '#b9b4ba' });
  p.cilindro({ radio: 0.2, alto: 0.5, lados: 10, color: '#8c8794', funde: true });
  for (const [y, w] of [[A - 0.3, 2.0], [A - 1.3, 1.7]]) {
    p.caja({ tam: [w, 0.1, 0.1], en: [0, y, 0], color: '#6a4a2c' });
    for (let i = -2; i <= 2; i++) p.cilindro({ radio: 0.035, alto: 0.14, lados: 6, en: [i * (w / 4.4), y + 0.1, 0], color: '#2fb8a8', funde: true, tinta: false });
  }
  if (o.transformador) {
    p.cilindro({ radio: 0.28, alto: 0.7, lados: 12, en: [0.34, A - 2.5, 0], color: '#7d8798' });
    p.cilindro({ radio: 0.29, alto: 0.06, lados: 12, en: [0.34, A - 1.86, 0], color: '#4a5260', funde: true });
    p.cilindro({ radio: 0.03, alto: 0.2, lados: 6, en: [0.34, A - 1.8, 0], color: '#2fb8a8', funde: true, tinta: false });
  }
  const colg = (p0, p1, sag) => {
    const pts = [];
    for (let i = 0; i <= 6; i++) { const k = i / 6; pts.push([p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k - sag * 4 * k * (1 - k), p0[2] + (p1[2] - p0[2]) * k]); }
    p.tubo({ puntos: pts, radio: 0.014, lados: 4, color: '#14111a', tinta: false, sombra: false });
  };
  for (const c of o.cables) {
    const [dx, dy, dz] = c;
    const largo = Math.hypot(dx, dz);
    for (let i = 0; i < o.hilos; i++) {
      const y = i < 3 ? A - 0.3 + 0.04 : A - 1.3 + 0.04, x = -0.8 + (i % 3) * 0.8 + (i >= 3 ? 0.4 : 0);
      colg([x, y + 0.2, 0], [x + dx, y + 0.2 + dy, dz], 0.35 + largo * 0.025 + r() * 0.3);
    }
    // cable flojo de acometida que cuelga en bucle
    colg([0.1, A - 1.45, 0.1], [dx * 0.96, A - 3.2 + dy, dz], 0.9 + largo * 0.03);
  }
  return p.fin();
});
