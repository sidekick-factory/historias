// calcuta_muelle: muelle de tablones sobre pilotes. El borde del mar queda en z = -fondo/2 + ... (su frente al agua está en -Z);
// la cubierta está en y = 0 y el pilotaje baja hasta `hondo`. Con bolardos, defensas de cuerda y cabos enrollados.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('calcuta_muelle', { mundo: 'comun', desc: 'Muelle de tablones (largo en X, fondo en Z, cubierta en y = 0) con vigas, pilotes, bolardos y cabos. El agua queda del lado -Z.', op: { largo: 30, fondo: 10, hondo: 1.4, color: '#b8854f' } }, (o) => {
  const p = new Pieza('calcuta_muelle');
  const L = o.largo, F = o.fondo;
  // cubierta: dos capas de tablones para que se vean las juntas a dos escalas
  p.caja({ tam: [L, o.hondo, F], en: [0, -o.hondo, 0], textura: tex.tablones({ color: tono(o.color, 0.8), tablas: 4, metros: 2.2, semilla: 3 }) });
  p.caja({ tam: [L, 0.14, F], en: [0, -0.14, 0], textura: tex.tablones({ color: o.color, tablas: 5, metros: 1.8, semilla: 5 }), funde: true });
  // viga de borde (el filo del muelle) y tablón de rozadura
  p.caja({ tam: [L + 0.2, 0.3, 0.34], en: [0, -0.05, -F / 2 - 0.05], color: tono(o.color, 0.55) });
  p.caja({ tam: [L + 0.2, 0.12, 0.2], en: [0, 0.2, -F / 2 - 0.02], color: tono(o.color, 0.45), funde: true });
  // pilotes de frente al agua
  for (let x = -L / 2 + 1; x <= L / 2; x += 2.6) {
    p.cilindro({ radio: 0.17, alto: o.hondo + 0.55, en: [x, -o.hondo - 0.15, -F / 2 - 0.3], lados: 8, color: tono(o.color, 0.42) });
    p.cilindro({ radio: 0.19, alto: 0.06, en: [x, 0.38, -F / 2 - 0.3], lados: 8, color: '#2a2a30', funde: true });
  }
  // bolardos de hierro
  for (const x of [-9.5, -2.5, 4.5, 11.5]) {
    const z = -F / 2 + 0.6;
    p.cilindro({ radio: 0.2, radio2: 0.14, alto: 0.5, en: [x, 0, z], lados: 10, color: '#2d3038' });
    p.esfera({ radio: 0.22, en: [x, 0.55, z], achata: 0.6, lados: 10, color: '#3a3e48' });
  }
  // cabos enrollados
  for (const [x, z] of [[-6, -F / 2 + 1.4], [8, -F / 2 + 1.2]]) {
    for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.42 - i * 0.03, radio2: 0.42 - i * 0.03, alto: 0.1, en: [x, i * 0.1, z], lados: 14, color: i % 2 ? '#c9a66b' : '#b88f55' });
    p.cilindro({ radio: 0.14, alto: 0.32, en: [x, 0.02, z], lados: 8, color: '#8a6a3a', funde: true });
  }
  return p.fin();
});
