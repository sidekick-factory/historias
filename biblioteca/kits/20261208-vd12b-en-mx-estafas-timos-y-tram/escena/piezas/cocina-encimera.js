// Muebles bajos de cocina con encimera; opcional el fregadero con su grifo.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('cocina_encimera', {
  mundo: 'comun',
  desc: 'Tramo de muebles bajos de cocina (`ancho` × 0,9 m, 0,62 de fondo; la encimera a 0,9). Frente a +Z, trasera en z = −0,31. Puertas de 0,5 m con cajones encima. `fregadero` = x del centro del fregadero (o null).',
  op: { ancho: 1.6, color: '#3fb8a2', encimera: '#f6f1e6', fregadero: null, pomo: '#f6c32c' },
}, (o) => {
  const p = new Pieza('cocina_encimera');
  const W = o.ancho, D = 0.62, H = 0.9, z = D / 2 - 0.03;
  p.caja({ tam: [W, H - 0.1, D - 0.05], en: [0, 0.1, -0.025], color: o.color });
  p.caja({ tam: [W, 0.1, D - 0.12], en: [0, 0, -0.06], color: '#2f3340' });
  p.caja({ tam: [W + 0.02, 0.045, D], en: [0, H - 0.045, 0], textura: tex.marmol({ color: o.encimera }) });
  const n = Math.max(1, Math.round(W / 0.52)), w = W / n;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + w * (i + 0.5);
    p.caja({ tam: [w - 0.03, 0.52, 0.025], en: [x, 0.13, z], color: o.color, gira: 0 });
    p.caja({ tam: [w - 0.03, 0.14, 0.025], en: [x, 0.69, z], color: o.color });
    p.esfera({ radio: 0.018, en: [x + (i % 2 ? -1 : 1) * (w / 2 - 0.07), 0.55, z + 0.03], color: o.pomo });
    p.caja({ tam: [0.12, 0.02, 0.02], en: [x, 0.75, z + 0.03], color: o.pomo });
  }
  if (o.fregadero !== null && o.fregadero !== undefined) {
    const x = o.fregadero;
    p.caja({ tam: [0.62, 0.012, 0.44], en: [x, H, 0], color: '#cfd8e3' });
    p.plano({ tam: [0.52, 0.34], en: [x, H + 0.014, 0.0], suelo: true, color: '#5d6a80', tinta: false });
    p.cilindro({ radio: 0.025, alto: 0.003, en: [x, H + 0.0145, 0.0], lados: 10, color: '#2a2d3e', tinta: false, sombra: false });
    p.tubo({ puntos: [[x, H, -0.2], [x, H + 0.3, -0.19], [x, H + 0.34, -0.12], [x, H + 0.28, -0.05]], radio: 0.018, color: '#e9eef5', lados: 10 });
    for (const s of [-1, 1]) p.cilindro({ radio: 0.022, alto: 0.06, en: [x + s * 0.13, H, -0.2], lados: 8, color: s < 0 ? '#e2434b' : '#3d7fd9' });
  }
  return p.fin();
});
