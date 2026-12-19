// Piezas del plató «estudio»: el equipo de un estudio de televisión de los 80 (cámara de TV, parrilla de focos, panel de aros).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('estudio_camara_tv', {
  mundo: 'comun',
  desc: 'Cámara de estudio de TV sobre pedestal con ruedas (1,7 m). Apunta hacia +Z; con piloto rojo (tally). partes.piloto.',
  op: { color: '#4b5160', piloto: true },
}, (o) => {
  const p = new Pieza('estudio_camara_tv');
  // base de ruedas y columna
  p.cilindro({ radio: 0.38, radio2: 0.3, alto: 0.1, lados: 12, en: [0, 0.1, 0], color: '#2a2d38' });
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; p.cilindro({ radio: 0.07, alto: 0.1, lados: 8, en: [Math.cos(a) * 0.33, 0, Math.sin(a) * 0.33], color: '#1b1d25' }); }
  p.cilindro({ radio: 0.09, alto: 0.85, lados: 10, en: [0, 0.2, 0], color: '#c9ced9' });
  p.cilindro({ radio: 0.13, alto: 0.16, lados: 10, en: [0, 1.05, 0], color: '#2a2d38' });
  // cuerpo
  p.caja({ tam: [0.34, 0.32, 0.62], en: [0, 1.36, 0.0], centro: true, color: o.color });
  p.caja({ tam: [0.3, 0.1, 0.5], en: [0, 1.62, -0.02], centro: true, color: '#3a3f4d' });
  // visor
  p.caja({ tam: [0.24, 0.2, 0.34], en: [0.0, 1.78, -0.1], centro: true, color: '#1b1d25' });
  p.caja({ tam: [0.2, 0.15, 0.02], en: [0.0, 1.78, 0.075], centro: true, color: '#7be3ff', emite: '#7be3ff', fuerza: 1.2, tinta: false });
  // objetivo y parasol
  p.cilindro({ radio: 0.11, alto: 0.3, lados: 14, en: [0, 1.36, 0.5], gira: [90, 0, 0], centro: true, color: '#1b1d25' });
  p.cilindro({ radio: 0.19, radio2: 0.13, alto: 0.18, lados: 14, en: [0, 1.36, 0.72], gira: [90, 0, 0], centro: true, color: '#2a2d38' });
  p.cilindro({ radio: 0.095, alto: 0.01, lados: 14, en: [0, 1.36, 0.815], gira: [90, 0, 0], centro: true, color: '#7be3ff', emite: '#7be3ff', fuerza: 0.9, tinta: false });
  // asas de mando
  p.cilindro({ radio: 0.02, alto: 0.7, lados: 6, en: [0.28, 1.0, -0.2], gira: [60, 0, -12], color: '#c9ced9' });
  p.cilindro({ radio: 0.02, alto: 0.7, lados: 6, en: [-0.28, 1.0, -0.2], gira: [60, 0, 12], color: '#c9ced9' });
  // piloto
  const pil = p.parte('piloto', { en: [0, 1.58, 0.3] });
  pil.esfera({ radio: 0.04, lados: 8, color: '#ff2a2a', emite: o.piloto ? '#ff2a2a' : undefined, fuerza: 2.2, tinta: false, sombra: false });
  // cable al suelo
  p.tubo({ puntos: [[0, 0.2, -0.3], [-0.2, 0.02, -0.7], [-0.6, 0.02, -1.0], [-1.1, 0.02, -1.0]], radio: 0.02, lados: 5, color: '#14151b', tinta: false, tapas: false });
  return p.fin();
});

registrar('estudio_parrilla', {
  mundo: 'comun',
  desc: 'Parrilla de focos de estudio colgada del techo: un tubo a lo largo de X con `n` focos que emiten (sin luz puntual). El origen es el centro del tubo; los focos cuelgan 0,45 m y apuntan a +Z y abajo.',
  op: { largo: 8, n: 6, color: '#ffe8b0', cuelga: 0.5 },
}, (o) => {
  const p = new Pieza('estudio_parrilla');
  p.cilindro({ radio: 0.04, alto: o.largo, lados: 8, en: [0, 0, 0], gira: [0, 0, 90], centro: true, color: '#2a2d38' });
  for (const sx of [-1, 1]) p.cilindro({ radio: 0.015, alto: o.cuelga, lados: 5, en: [sx * (o.largo / 2 - 0.3), 0, 0], color: '#2a2d38', tinta: false });
  for (let i = 0; i < o.n; i++) {
    const x = -o.largo / 2 + 0.5 + (i * (o.largo - 1)) / Math.max(1, o.n - 1);
    p.caja({ tam: [0.1, 0.1, 0.1], en: [x, -0.12, 0], centro: true, color: '#14151b', tinta: false });
    p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.36, lados: 12, en: [x, -0.32, 0.12], gira: [-40, 0, 0], centro: true, color: '#3a3f4d' });
    p.cilindro({ radio: 0.18, alto: 0.02, lados: 12, en: [x, -0.4, 0.27], gira: [-40, 0, 0], centro: true, color: o.color, emite: o.color, fuerza: 2.4, tinta: false, sombra: false });
  }
  return p.fin();
});

registrar('estudio_aros', {
  mundo: 'comun',
  desc: 'Panel de pared de aros concéntricos de colores de los 80 (radio 0,9 m): trasera en z = 0, origen en su centro. Emite un poco.',
  op: { radio: 0.9, colores: ['#ff3d7f', '#ffd23f', '#3ad0ff', '#ffffff', '#ff3d7f'] },
}, (o) => {
  const p = new Pieza('estudio_aros');
  const n = o.colores.length;
  o.colores.forEach((c, i) => {
    const r = o.radio * (1 - i / n);
    p.cilindro({ radio: r, alto: 0.04 + i * 0.012, lados: 28, en: [0, 0, 0.0], gira: [90, 0, 0], color: c, emite: c, fuerza: 0.45, funde: i > 0 });
  });
  return p.fin();
});
