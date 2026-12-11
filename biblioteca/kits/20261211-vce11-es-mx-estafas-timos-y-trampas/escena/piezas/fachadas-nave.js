// Nave industrial con dientes de sierra, portones, chimenea a rayas y dos silos. Fachada a +Z; el origen es el centro de la base.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('fachadas_nave', {
  mundo: 'actual',
  desc: 'Nave industrial (`ancho` × `fondo`, `alto` 7 m) de chapa con tejado en dientes de sierra, tres portones, ventanal, chimenea de rayas rojas y blancas y dos silos detrás.',
  op: { ancho: 16, fondo: 10, alto: 7, color: '#c3cfe0', porton: '#f0b429', chimenea: true, silos: true },
}, (o) => {
  const p = new Pieza('fachadas_nave', { tinta: 'edificio' });
  const { ancho: W, fondo: D, alto: H } = o;
  p.caja({ tam: [W, H, D], textura: tex.chapa({ color: o.color, junta: '#4a5568', paneles: 4, metros: 2.4 }) });
  p.caja({ tam: [W + 0.3, 0.3, D + 0.3], en: [0, H, 0], color: '#8a97ab' });
  // dientes de sierra
  const n = Math.max(3, Math.round(W / 3.2)), tw = W / n;
  for (let i = 0; i < n; i++) {
    p.extrusion({ forma: [[-tw / 2, 0], [tw / 2, 0], [tw / 2, 1.5], [-tw / 2, 0.2]], fondo: D - 0.2, en: [-W / 2 + tw * (i + 0.5), H + 0.3, 0], color: '#7d8ba3' });
  }
  // portones, ventanal y franja de color
  const z = D / 2 + 0.03;
  const np = Math.max(2, Math.round(W / 5.2));
  for (let i = 0; i < np; i++) {
    const x = -W / 2 + (W / np) * (i + 0.5);
    p.caja({ tam: [3.6, 4.2, 0.12], en: [x, 0, z], color: '#4a566b' });
    p.caja({ tam: [3.3, 3.9, 0.1], en: [x, 0, z + 0.08], color: o.porton });
    for (let k = 0; k < 6; k++) p.caja({ tam: [3.3, 0.05, 0.03], en: [x, 0.5 + k * 0.62, z + 0.14], color: '#b9861a', funde: true });
  }
  p.caja({ tam: [W - 1.2, 1.1, 0.08], en: [0, H - 1.7, z], color: '#3b6fa8' });
  p.caja({ tam: [W - 1.4, 0.9, 0.05], en: [0, H - 1.6, z + 0.06], emite: '#9fd4ff', fuerza: 0.6, sombra: false, funde: true });
  p.caja({ tam: [W, 0.5, 0.06], en: [0, 4.6, z + 0.01], color: '#d93a2b', funde: true });
  // chimenea de rayas
  if (o.chimenea) {
    const cx = -W / 2 + 1.6, cz = -D / 2 - 1.5, h = 17;
    for (let i = 0; i < 6; i++) p.cilindro({ radio: 1.0 - i * 0.07, radio2: 1.0 - (i + 1) * 0.07, alto: h / 6, en: [cx, i * (h / 6), cz], lados: 14, color: i % 2 ? '#f6f1e6' : '#d93a2b', funde: i > 0 });
    p.cilindro({ radio: 0.62, radio2: 0.55, alto: 0.3, en: [cx, h, cz], lados: 14, color: '#2e2e38', funde: true });
  }
  // silos
  if (o.silos) for (const [sx, r, h] of [[W / 2 + 0.2, 2.1, 12], [W / 2 - 3.6, 1.8, 10]]) {
    const sz = -D / 2 - 2.8;
    p.cilindro({ radio: r, alto: h, en: [sx, 0, sz], lados: 18, textura: tex.chapa({ color: '#dfe5ee', junta: '#6a7587', paneles: 3, metros: 2.2 }) });
    p.cilindro({ radio: r, radio2: 0.2, alto: 1.8, en: [sx, h, sz], lados: 18, color: '#a9b4c5', funde: true });
    p.cilindro({ radio: 0.05, alto: h, en: [sx + r * 0.82, 0, sz + r * 0.5], lados: 6, color: '#6a7587' });
  }
  return p.fin();
});

registrar('fachadas_entrada', {
  mundo: 'actual',
  desc: 'Planta baja acristalada de una oficina-fábrica (`ancho` m) con puerta central, marquesina roja y escalones; espalda en z = 0 (pegada a la fachada), el frente a +Z.',
  op: { ancho: 12, color: '#2f3b57', cristal: '#8fd0ff', marquesina: '#d93a2b' },
}, (o) => {
  const p = new Pieza('fachadas_entrada', { tinta: 'edificio' });
  const W = o.ancho, n = Math.max(3, Math.round(W / 2.2)), vano = W / n;
  p.caja({ tam: [W, 3.0, 0.1], en: [0, 0, 0.05], color: o.color });
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + vano * (i + 0.5);
    const puerta = Math.abs(x) < vano * 0.6;
    p.caja({ tam: [vano - 0.2, puerta ? 2.5 : 1.9, 0.06], en: [x, puerta ? 0 : 0.55, 0.12], color: o.cristal, emite: '#bfe6ff', fuerza: 0.5, sombra: false, funde: true });
    p.caja({ tam: [0.05, puerta ? 2.5 : 1.9, 0.08], en: [x, puerta ? 0 : 0.55, 0.14], color: '#1b2236', funde: true });
    p.plano({ tam: [vano * 0.25, puerta ? 2.2 : 1.6], en: [x - vano * 0.18, puerta ? 0.1 : 0.7, 0.16], gira: [0, 0, 0], color: '#ffffff', emite: '#ffffff', fuerza: 0.25, sombra: false, tinta: false, funde: true });
  }
  p.caja({ tam: [4.2, 0.18, 1.5], en: [0, 2.9, 0.75], color: o.marquesina });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.05, alto: 2.9, lados: 8, en: [s * 1.9, 0, 1.35], color: '#c9d2dd' });
  p.caja({ tam: [4.6, 0.12, 1.4], en: [0, 0, 1.0], color: '#b9b6ad' });
  p.caja({ tam: [4.0, 0.12, 0.5], en: [0, 0.12, 0.85], color: '#cfcabf', funde: true });
  return p.fin();
});
