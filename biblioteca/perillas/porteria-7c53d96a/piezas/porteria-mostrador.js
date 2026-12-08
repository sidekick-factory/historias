// Mostrador del portero (2,4 m, alto 1,05): el público delante (+Z), el portero detrás. Con sello, campanilla, lupa, bandeja de credenciales y monitor de espaldas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('porteria_mostrador', {
  mundo: 'comun',
  desc: 'Mostrador de vestíbulo con sello, lupa, campanilla y credenciales; el portero se pone detrás (−Z). Mira a +Z.',
  op: { largo: 2.4, color: '#7a2f5e', encimera: '#efe8f6' },
}, (o) => {
  const p = new Pieza('porteria_mostrador');
  const L = o.largo, D = 0.7, H = 1.0;
  p.caja({ tam: [L, H, D], color: o.color });
  p.caja({ tam: [L + 0.16, 0.06, D + 0.2], en: [0, H, 0.02], color: o.encimera });
  p.caja({ tam: [L - 0.1, 0.05, 0.02], en: [0, 0.78, D / 2 + 0.01], color: '#f2d64a', funde: true });
  p.caja({ tam: [L - 0.1, 0.05, 0.02], en: [0, 0.08, D / 2 + 0.01], color: '#f2d64a', funde: true });
  p.cartel({ texto: 'CONTROL', tam: [1.2, 0.32], en: [0, 0.43, D / 2 + 0.012], fondo: '#1f2a6e', colorTexto: '#f2d64a', borde: '#f2d64a' });
  const y = H + 0.06;
  // sello
  p.caja({ tam: [0.2, 0.025, 0.14], en: [-0.7, y, 0.1], color: '#2a2f7a' });
  p.cilindro({ radio: 0.07, alto: 0.05, en: [-0.7, y + 0.025, 0.1], lados: 12, color: '#d62f2f' });
  p.cilindro({ radio: 0.025, alto: 0.12, en: [-0.7, y + 0.07, 0.1], lados: 8, color: '#d62f2f' });
  p.esfera({ radio: 0.045, en: [-0.7, y + 0.2, 0.1], color: '#d62f2f' });
  // campanilla
  p.cilindro({ radio: 0.09, alto: 0.02, en: [0.15, y, 0.12], lados: 14, color: '#f2d64a' });
  p.esfera({ radio: 0.075, media: true, en: [0.15, y + 0.02, 0.12], color: '#f2d64a' });
  p.esfera({ radio: 0.02, en: [0.15, y + 0.105, 0.12], color: '#fff2a8' });
  // lupa (aro + mango)
  p.tubo({ puntos: Array.from({ length: 17 }, (_, i) => [0.55 + Math.cos(i / 16 * 6.283) * 0.1, y + 0.02, 0.1 + Math.sin(i / 16 * 6.283) * 0.1]), radio: 0.012, color: '#f2d64a' });
  p.cilindro({ radio: 0.016, alto: 0.22, en: [0.77, y + 0.02, 0.1], gira: [0, 0, 90], lados: 6, color: '#3a2a1c', centro: true });
  // bandeja con credenciales
  p.caja({ tam: [0.42, 0.04, 0.26], en: [0.9, y, 0.0], color: '#2a2f7a' });
  ['#3fb36a', '#ff5ea8', '#4fa0ff'].forEach((c, i) => p.caja({ tam: [0.3, 0.012, 0.19], en: [0.9, y + 0.04 + i * 0.014, 0.0 + i * 0.01], gira: [0, i * 8 - 8, 0], color: c, funde: i > 0 }));
  // monitor de espaldas, hacia el portero
  p.caja({ tam: [0.1, 0.28, 0.06], en: [-0.95, y, -0.12], color: '#2a2d3c' });
  p.caja({ tam: [0.56, 0.36, 0.04], en: [-0.95, y + 0.26, -0.12], color: '#2e3140' });
  p.caja({ tam: [0.5, 0.3, 0.012], en: [-0.95, y + 0.29, -0.142], color: '#4ad6c0', emite: '#4ad6c0', fuerza: 1.2, sombra: false, funde: true, gira: [0, 180, 0] });
  return p.fin();
});
