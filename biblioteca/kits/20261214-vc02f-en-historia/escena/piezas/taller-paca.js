// taller_paca — paca de heno atada con dos cuerdas (0,9 × 0,45 × 0,45 m) con pajas que sobresalen.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_paca', { mundo: 'comun', desc: 'Paca de heno atada (0,9 × 0,45 × 0,45 m), a lo largo de X.', op: { color: '#e6c25a', semilla: 1 } }, (o) => {
  const p = new Pieza('taller_paca');
  const r = azar(o.semilla + 5);
  p.caja({ tam: [0.9, 0.45, 0.45], en: [0, 0, 0], textura: tex.paja({ color: o.color }) });
  for (const x of [-0.24, 0.24]) p.caja({ tam: [0.04, 0.47, 0.47], en: [x, -0.01, 0], color: '#7a5230' });
  for (let i = 0; i < 9; i++) p.cilindro({ radio: 0.012, radio2: 0.004, alto: r.entre(0.12, 0.26), lados: 4, en: [r.entre(-0.42, 0.42), 0.44, r.entre(-0.2, 0.2)], gira: [r.entre(-40, 40), 0, r.entre(-40, 40)], color: tono(o.color, r.entre(0.85, 1.1)), tinta: false });
  return p.fin();
});
