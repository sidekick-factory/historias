// tribunal_mazo — mazo de juez con su tabla de golpe (la tabla de 26 cm de diámetro; el mazo mide 55 cm).
// Origen: centro de la tabla, apoyada en el pupitre. partes.martillo: pivote en el extremo del mango; rotation.z = 0 es
// «mazo abajo» (la cabeza sobre la tabla); rotation.z positivo lo levanta (0,9 rad ≈ 50°). `alza` (grados) lo deja levantado.
// `golpea` > 0: se anima solo, un golpe cada `golpea` segundos (función pura de t).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_mazo', {
  mundo: 'comun',
  desc: 'Mazo de juez sobre su tabla de golpe. partes.martillo (rotation.z > 0 lo levanta). `alza` en grados; `golpea` = periodo en s para que golpee solo.',
  op: { alza: 0, color: '#7a3a14', oro: '#f2c230', golpea: 0 },
}, (o) => {
  const p = new Pieza('tribunal_mazo');
  const L = 0.46, R = 0.09;
  // la tabla: disco de madera con aro dorado
  p.cilindro({ radio: 0.14, alto: 0.025, lados: 20, en: [0, 0, 0], color: o.oro });
  p.cilindro({ radio: 0.125, alto: 0.07, lados: 20, en: [0, 0.025, 0], textura: tex.madera({ color: o.color }) });
  const top = 0.095;
  // el martillo: pivote en el extremo del mango
  const m = p.parte('martillo', { en: [-(L + 0.04), top + R, 0], gira: [0, 0, o.alza] });
  m.cilindro({ radio: 0.02, alto: L, lados: 8, centro: true, en: [L / 2, 0, 0], gira: [0, 0, 90], color: tono(o.color, 1.15) });
  m.cilindro({ radio: R, alto: 0.34, lados: 14, centro: true, en: [L + 0.04, 0, 0], gira: [90, 0, 0], textura: tex.madera({ color: tono(o.color, 1.1) }) });
  for (const s of [-1, 1]) m.cilindro({ radio: R + 0.012, alto: 0.03, lados: 14, centro: true, en: [L + 0.04, 0, s * 0.12], gira: [90, 0, 0], color: o.oro });
  m.cilindro({ radio: 0.026, alto: 0.05, lados: 8, centro: true, en: [0.02, 0, 0], gira: [0, 0, 90], color: o.oro });
  if (o.golpea > 0) {
    const T = o.golpea;
    p.anima((t, g) => {
      const f = (t % T) / T;                                   // 0..1 dentro del ciclo
      const a = f < 0.55 ? 0.9 * Math.sin((f / 0.55) * Math.PI * 0.5) : f < 0.7 ? 0.9 * (1 - (f - 0.55) / 0.15) : 0;
      g.userData.partes.martillo.rotation.z = a;
    });
  }
  return p.fin();
});
