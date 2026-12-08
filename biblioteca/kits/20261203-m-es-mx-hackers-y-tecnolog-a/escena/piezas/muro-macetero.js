// muro_macetero: jardinera larga de ladrillo con arbustos y flores (2,4 × 0,6 m, 0,55 de alto). Mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muro_macetero', {
  mundo: 'comun',
  desc: 'Jardinera de ladrillo con arbustos y flores; largo configurable.',
  op: { largo: 2.4, color: '#c46a58', verde: '#3f9a4a', flores: ['#ff5d73', '#ffffff', '#b06cff', '#ffd23f'] },
}, (o) => {
  const p = new Pieza('muro_macetero');
  p.caja({ tam: [o.largo, 0.55, 0.6], en: [0, 0, 0], textura: tex.ladrillo({ color: o.color, junta: '#7a3a3a', metros: 1.2, semilla: 4 }) });
  p.caja({ tam: [o.largo + 0.1, 0.07, 0.7], en: [0, 0.55, 0], color: '#e9e6f2' });
  p.caja({ tam: [o.largo - 0.1, 0.1, 0.5], en: [0, 0.62, 0], color: '#5b3a29', sombra: false });
  const n = Math.max(2, Math.round(o.largo / 0.65));
  for (let i = 0; i < n; i++) {
    const x = -o.largo / 2 + (i + 0.5) * (o.largo / n);
    p.esfera({ radio: 0.27 + (i % 2) * 0.05, achata: 0.9, en: [x, 0.95, ((i % 3) - 1) * 0.04], color: o.verde, plana: true });
    p.esfera({ radio: 0.065, en: [x + 0.14, 1.12 + (i % 2) * 0.05, 0.2], color: o.flores[i % o.flores.length], tinta: false });
    p.esfera({ radio: 0.065, en: [x - 0.12, 1.05, 0.22], color: o.flores[(i + 2) % o.flores.length], tinta: false });
  }
  return p.fin();
});
