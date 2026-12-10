// Receptor de radio de campaña de 1942 sobre una mesa (origen = centro de su base, y = tablero), con dial que brilla, perillas,
// válvulas, dos bobinas, manipulador de morse, libreta y auriculares. Frente a +Z. Ancho total ~1,25 m (radio 0,62 + bobinas a la derecha).
// partes: dial (emite), auriculares, aguja.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('sotano_radio', { mundo: 'comun', desc: 'Radio receptora militar de 1942 sobre la mesa: caja verde oliva con dial brillante, perillas, válvulas, bobinas de cobre, manipulador de morse, libreta y auriculares. Frente a +Z; ~1,25 m de ancho.', op: { color: '#4f7a3f', auriculares: true, luz: true } }, (o) => {
  const p = new Pieza('sotano_radio');
  const c = o.color;
  // chasis
  p.caja({ tam: [0.64, 0.34, 0.34], en: [-0.2, 0.03, 0], color: c });
  p.caja({ tam: [0.68, 0.03, 0.38], en: [-0.2, 0.37, 0], color: tono(c, 0.8) });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.03, 0.3], en: [-0.2 + sx * 0.28, 0, 0], color: '#2b2f3c' });
  // frontal
  p.caja({ tam: [0.58, 0.28, 0.02], en: [-0.2, 0.06, 0.17], color: tono(c, 1.18), funde: true });
  // dial grande redondo que brilla
  const dial = p.parte('dial', { en: [-0.3, 0.26, 0.185] });
  dial.cilindro({ radio: 0.105, alto: 0.02, lados: 24, gira: [90, 0, 0], centro: true, color: '#1a1c24' });
  dial.cilindro({ radio: 0.088, alto: 0.014, lados: 24, gira: [90, 0, 0], centro: true, en: [0, 0, 0.012], color: '#ffe1a0', emite: '#ffc860', fuerza: 1.8, tinta: false });
  for (let i = 0; i < 10; i++) { const a = (-70 + i * 15) * Math.PI / 180; dial.caja({ tam: [0.004, 0.018, 0.003], centro: true, en: [Math.sin(a) * 0.07, Math.cos(a) * 0.07 - 0.0, 0.024], gira: [0, 0, -(-70 + i * 15)], color: '#3a2a10', tinta: false, sombra: false }); }
  const aguja = p.parte('aguja', { en: [-0.3, 0.26, 0.2], gira: [0, 0, -22] });
  aguja.caja({ tam: [0.006, 0.08, 0.004], en: [0, 0, 0], color: '#d6241c', tinta: false });
  // perillas
  [[-0.08, 0.28, 0.045], [0.04, 0.28, 0.045], [-0.08, 0.14, 0.035], [0.04, 0.14, 0.035], [-0.2, 0.12, 0.04]].forEach(([x, y, r]) => {
    p.cilindro({ radio: r, alto: 0.04, lados: 14, gira: [90, 0, 0], centro: true, en: [x, y, 0.2], color: '#2a2a32' });
    p.cilindro({ radio: r * 0.55, alto: 0.01, lados: 10, gira: [90, 0, 0], centro: true, en: [x, y, 0.223], color: '#f0d9a0', tinta: false });
  });
  // rejilla de altavoz
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.1, 0.008, 0.004], centro: true, en: [0.12, 0.12 + i * 0.03, 0.182], color: '#1a1c24', tinta: false });
  // válvulas sobre el chasis
  [[-0.38, 0], [-0.26, 0.06], [-0.12, -0.03]].forEach(([x, z], i) => {
    p.cilindro({ radio: 0.03, alto: 0.1, lados: 10, en: [x, 0.4, z], color: '#d9e8f2', cristal: 0.55 });
    p.esfera({ radio: 0.03, en: [x, 0.5, z], lados: 10, color: '#d9e8f2', cristal: 0.55 });
    p.cilindro({ radio: 0.012, alto: 0.07, lados: 6, en: [x, 0.4, z], color: '#ff7a2a', emite: '#ff7a2a', fuerza: 2, tinta: false });
  });
  // bobinas de cobre a la derecha
  p.caja({ tam: [0.5, 0.025, 0.3], en: [0.38, 0.0, 0], color: '#7a5a3a' });
  [[0.25, -0.04], [0.45, 0.04]].forEach(([x, z]) => {
    p.cilindro({ radio: 0.07, alto: 0.2, lados: 14, en: [x, 0.025, z], color: '#c8793c' });
    for (let k = 0; k < 6; k++) p.cilindro({ radio: 0.074, alto: 0.012, lados: 14, en: [x, 0.05 + k * 0.03, z], color: '#8a4a1c', tinta: false });
    p.cilindro({ radio: 0.082, alto: 0.02, lados: 14, en: [x, 0.025, z], color: '#2b2f3c' });
  });
  p.tubo({ puntos: [[0.25, 0.22, -0.04], [0.35, 0.3, -0.02], [0.45, 0.22, 0.04]], radio: 0.008, color: '#d6241c' });
  // manipulador de morse
  p.caja({ tam: [0.16, 0.025, 0.1], en: [0.2, 0.0, 0.27], color: '#2a2a32' });
  p.caja({ tam: [0.14, 0.012, 0.018], en: [0.2, 0.03, 0.27], color: '#d9b04a', gira: [0, 0, 6] });
  p.esfera({ radio: 0.022, en: [0.28, 0.06, 0.27], lados: 8, color: '#1a1c24' });
  // libreta y lápiz
  p.caja({ tam: [0.2, 0.012, 0.15], en: [-0.38, 0.0, 0.3], color: '#f6efd2', gira: [0, 12, 0] });
  p.caja({ tam: [0.16, 0.003, 0.004], en: [-0.38, 0.013, 0.3], color: '#c8402f', gira: [0, 12, 0], tinta: false });
  p.cilindro({ radio: 0.006, alto: 0.17, lados: 6, gira: [0, 0, 90], centro: true, en: [-0.25, 0.015, 0.34], color: '#f2c230' });
  // auriculares sobre el chasis (diadema y dos cazoletas)
  if (o.auriculares) {
    const au = p.parte('auriculares', { en: [-0.2, 0.4, 0.0] });
    au.tubo({ puntos: [[-0.1, 0.02, 0.0], [-0.09, 0.14, 0.0], [0, 0.18, 0.0], [0.09, 0.14, 0.0], [0.1, 0.02, 0.0]], radio: 0.011, color: '#23232c' });
    for (const s of [-1, 1]) {
      au.cilindro({ radio: 0.045, alto: 0.04, lados: 14, gira: [0, 0, 90], centro: true, en: [s * 0.105, 0.04, 0], color: '#23232c' });
      au.cilindro({ radio: 0.034, alto: 0.01, lados: 12, gira: [0, 0, 90], centro: true, en: [s * 0.126, 0.04, 0], color: '#d6241c', tinta: false });
    }
    p.tubo({ puntos: [[-0.3, 0.4, 0.0], [-0.5, 0.2, 0.2], [-0.54, 0.02, 0.22], [-0.45, 0.0, 0.1]], radio: 0.007, color: '#23232c', tapas: false });
  }
  if (o.luz) p.luz({ en: [-0.3, 0.3, 0.45], color: '#ffc064', fuerza: 0.7, alcance: 2.2 });
  return p.fin();
});
