// taller_monton — pila de heno suelto (~1,4 m de ancho, 0,7 de alto), con briznas que asoman.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_monton', { mundo: 'comun', desc: 'Pila de heno suelto (1,4 m de ancho, 0,7 de alto).', op: { ancho: 1.4, color: '#e8c45a', semilla: 1 } }, (o) => {
  const p = new Pieza('taller_monton');
  const r = azar(o.semilla + 2), W = o.ancho;
  p.esfera({ radio: W * 0.5, achata: 0.5, en: [0, 0.02, 0], lados: 9, color: o.color });
  for (let i = 0; i < 4; i++) p.esfera({ radio: W * r.entre(0.22, 0.32), achata: 0.6, en: [r.entre(-0.3, 0.3) * W, W * r.entre(0.08, 0.2), r.entre(-0.25, 0.25) * W], lados: 8, color: tono(o.color, r.entre(0.88, 1.1)) });
  for (let i = 0; i < 26; i++) { const a = r() * 6.283, d = r.entre(0.1, 0.5) * W; p.cilindro({ radio: 0.012, radio2: 0.004, alto: r.entre(0.18, 0.4), lados: 4, en: [Math.cos(a) * d, W * 0.2 * (1 - d / W) + 0.08, Math.sin(a) * d * 0.8], gira: [r.entre(-70, 70), 0, r.entre(-70, 70)], color: tono(o.color, r.entre(0.85, 1.12)), tinta: false }); }
  return p.fin();
});
