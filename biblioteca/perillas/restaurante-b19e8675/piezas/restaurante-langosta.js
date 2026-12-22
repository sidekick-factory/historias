// Bandeja plateada oval con una langosta roja gigante (~0,85 m de largo; cabeza y pinzas hacia +X, cola hacia −X).
// Mira a +Z (se ve de costado); apoyada en y = 0 (poner a la altura del tablero). Guarnición de limón y perejil.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_langosta', { mundo: 'comun', desc: 'Bandeja plateada con una langosta roja gigante (0,85 m).', op: { color: '#ee4a24', tam: 1 } }, (o) => {
  const p = new Pieza('restaurante_langosta');
  const S = o.tam, C = o.color, CL = '#ff7a45', CO = '#b8260f', BELLY = '#ffc9a0';
  // bandeja: óvalo plateado con borde y pie
  p.cilindro({ radio: 0.47, alto: 0.025, lados: 28, en: [0, 0.0, 0], escala: [1, 1, 0.66], color: '#a9b2cc' });
  p.cilindro({ radio: 0.5, alto: 0.02, lados: 28, en: [0, 0.0, 0], escala: [1, 1, 0.66], color: '#8892b0' });
  p.cilindro({ radio: 0.43, alto: 0.012, lados: 28, en: [0, 0.025, 0], escala: [1, 1, 0.62], color: '#e9d8b0' });
  const y0 = 0.06;
  // cola: seis segmentos que se curvan hacia atrás y suben un poco
  const seg = [[-0.05, 0.1, 0.15], [-0.14, 0.105, 0.14], [-0.23, 0.115, 0.13], [-0.31, 0.13, 0.115], [-0.38, 0.15, 0.1]];
  seg.forEach(([x, y, r], i) => {
    p.esfera({ radio: r, en: [x, y0 + y, 0], achata: 0.82, escala: [0.9, 1, 1.12], color: i % 2 ? CL : C });
    p.cilindro({ radio: r * 0.55, radio2: r * 0.55, alto: 0.05, lados: 8, en: [x, y0 + y - 0.11, 0.0], color: BELLY, tinta: false });
  });
  // abanico de la cola
  for (const [z, g] of [[-0.12, 28], [0, 0], [0.12, -28]]) p.caja({ tam: [0.16, 0.02, 0.1], en: [-0.5, y0 + 0.17, z * 1.0], gira: [0, g, 0], color: CO });
  p.caja({ tam: [0.12, 0.02, 0.1], en: [-0.47, y0 + 0.165, 0], color: C });
  // caparazón y cabeza
  p.esfera({ radio: 0.19, en: [0.09, y0 + 0.14, 0], achata: 0.82, escala: [1.25, 1, 0.95], color: C });
  p.esfera({ radio: 0.11, en: [0.27, y0 + 0.13, 0], achata: 0.8, escala: [1.1, 1, 0.9], color: CL });
  p.caja({ tam: [0.1, 0.03, 0.025], en: [0.36, y0 + 0.13, 0], color: CO });   // rostro
  // ojos
  for (const z of [-0.06, 0.06]) { p.esfera({ radio: 0.026, en: [0.33, y0 + 0.215, z], color: '#14101a' }); p.esfera({ radio: 0.008, en: [0.347, y0 + 0.225, z], color: '#ffffff', tinta: false }); }
  // pinzas: brazo + mano grande con dedos
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[0.2, y0 + 0.1, s * 0.12], [0.33, y0 + 0.13, s * 0.22], [0.43, y0 + 0.12, s * 0.27]], radio: 0.035, color: C });
    p.esfera({ radio: 0.085, en: [0.45, y0 + 0.12, s * 0.285], achata: 0.55, escala: [1.5, 1, 0.95], color: CL });
    p.cilindro({ radio: 0.045, radio2: 0.0, alto: 0.2, lados: 6, en: [0.52, y0 + 0.12, s * 0.33], gira: [0, 0, -90], color: CO, escala: [1, 1, 0.5] });
    p.cilindro({ radio: 0.035, radio2: 0.0, alto: 0.18, lados: 6, en: [0.52, y0 + 0.115, s * 0.25], gira: [0, 0, -90], color: C, escala: [1, 1, 0.5] });
    // patas
    for (const [x, dz] of [[0.0, 0.2], [0.09, 0.22], [0.17, 0.2]]) p.tubo({ puntos: [[x, y0 + 0.08, s * 0.1], [x + 0.02, y0 + 0.07, s * dz], [x + 0.05, y0 + 0.01, s * (dz + 0.08)]], radio: 0.012, color: CO, tapas: false });
    // antenas largas
    p.tubo({ puntos: [[0.35, y0 + 0.2, s * 0.03], [0.5, y0 + 0.32, s * 0.12], [0.62, y0 + 0.28, s * 0.2]], radio: 0.006, color: '#7d1a0c', tapas: false });
  }
  // guarnición
  for (const [x, z, g] of [[-0.3, 0.26, 0], [-0.22, 0.28, 20], [0.3, -0.24, 10]]) {
    p.cilindro({ radio: 0.05, alto: 0.018, lados: 10, en: [x, 0.04, z], gira: [0, g, 0], color: '#ffe14a' });
    p.cilindro({ radio: 0.035, alto: 0.02, lados: 10, en: [x, 0.04, z], gira: [0, g, 0], color: '#fff3a8' });
  }
  for (const [x, z, r] of [[-0.4, -0.22, 0.05], [-0.34, -0.26, 0.04], [0.15, 0.3, 0.045], [0.22, 0.3, 0.035]]) p.esfera({ radio: r, en: [x, 0.07, z], achata: 0.7, color: '#3f9a3a', lados: 8 });
  if (S !== 1) { /* escala: la de la propia pieza */ }
  return p.fin();
});
