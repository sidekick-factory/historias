// Tintero de latón y cristal azul SECO (costra de tinta agrietada) con una pluma y telarañas, 0,45 m con la pluma. Para planos detalle sobre una mesa.
import { Pieza, tex, registrar, texturaPropia, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('desp_tintero', {
  mundo: 'dinero',
  desc: 'Tintero seco de latón y cristal con pluma cubierta de telarañas y una arañita (0,45 m con la pluma; base de 17 cm). partes.pluma. Se mira de frente (+Z).',
  op: { latón: '#e3a62f', cristal: '#2c49b8', pluma: '#f3e4bd', telaranas: true },
}, (o) => {
  const p = new Pieza('desp_tintero');
  const L = o['latón'];
  // base de latón (dos escalones) y cuerpo de cristal azul
  p.cilindro({ radio: 0.095, alto: 0.022, lados: 20, color: L });
  p.cilindro({ radio: 0.082, alto: 0.02, lados: 20, en: [0, 0.022, 0], color: tono(L, 1.12), funde: true });
  p.cilindro({ radio: 0.07, radio2: 0.064, alto: 0.07, lados: 20, en: [0, 0.042, 0], color: o.cristal, emite: o.cristal, fuerza: 0.18 });
  p.cilindro({ radio: 0.03, alto: 0.012, lados: 14, en: [0, 0.112, 0], color: tono(o.cristal, 1.25), funde: true });
  // cuello y borde de latón (tapa abierta) y la costra de tinta seca
  p.cilindro({ radio: 0.046, radio2: 0.04, alto: 0.03, lados: 18, en: [0, 0.112, 0], color: L });
  p.cilindro({ radio: 0.052, alto: 0.012, lados: 18, en: [0, 0.14, 0], color: tono(L, 1.15), funde: true });
  p.cilindro({ radio: 0.036, alto: 0.004, lados: 14, en: [0, 0.146, 0], color: '#2a1a14', funde: true });
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + 0.4; p.caja({ tam: [0.034, 0.002, 0.004], en: [Math.cos(a) * 0.012, 0.151, Math.sin(a) * 0.012], gira: [0, -a * 57.3, 0], color: '#7a5a38', funde: true, tinta: false }); }
  // pluma apoyada en el cuello (ladeada para que se vea de tres cuartos)
  const pl = p.parte('pluma', { en: [0.012, 0.13, 0], gira: [0, 25, -20] });
  pl.cilindro({ radio: 0.0045, alto: 0.36, lados: 6, color: '#a77a3a' });
  const ala = [[0.003, 0.07], [0.022, 0.12], [0.042, 0.2], [0.04, 0.28], [0.016, 0.37], [-0.003, 0.32], [-0.016, 0.22], [-0.018, 0.12], [-0.004, 0.07]];
  pl.extrusion({ forma: ala, fondo: 0.006, color: o.pluma, en: [0, 0, 0.004], funde: true });
  pl.extrusion({ forma: [[-0.004, 0.12], [-0.018, 0.2], [-0.01, 0.3], [0.006, 0.22]], fondo: 0.008, color: tono(o.pluma, 0.78), en: [0, 0, 0.006], funde: true, tinta: false });
  if (o.telaranas) {
    const W = '#fffaf0', cima = [0.083, 0.37, 0.0];
    const rim = (k, r = 0.058) => [Math.cos(k) * r, 0.155, Math.sin(k) * r + 0.01];
    const fino = (puntos, r) => p.tubo({ puntos, radio: r, curva: false, tapas: false, lados: 4, color: W, emite: W, fuerza: 0.5, tinta: false, sombra: false });
    const N = 6, k0 = -0.2, K = Math.PI * 1.15;
    const ang = (i) => k0 + (i / N) * K;
    for (let i = 0; i <= N; i++) fino([cima, rim(ang(i))], 0.0009);
    for (const t of [0.3, 0.55, 0.8]) for (let i = 0; i < N; i++) {
      const f = (q) => [cima[0] + (q[0] - cima[0]) * t, cima[1] + (q[1] - cima[1]) * t, cima[2] + (q[2] - cima[2]) * t];
      const A = f(rim(ang(i))), B = f(rim(ang(i + 1)));
      fino([A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 0.014, (A[2] + B[2]) / 2 + 0.006], B], 0.0008);
    }
    // jirones colgando del borde de latón hasta la base
    for (let i = 0; i < 3; i++) { const k = 0.2 + i * 0.9; fino([rim(k, 0.055), [Math.cos(k) * 0.085, 0.06, Math.sin(k) * 0.085 + 0.01], [Math.cos(k) * 0.098, 0.03, Math.sin(k) * 0.098 + 0.012]], 0.0008); }
    // una arañita colgada de un hilo
    p.esfera({ radio: 0.011, en: [0.07, 0.25, 0.03], lados: 8, color: '#1a1220', tinta: false });
    fino([[0.07, 0.25, 0.03], [0.08, 0.33, 0.02]], 0.0008);
  }
  return p.fin();
});
