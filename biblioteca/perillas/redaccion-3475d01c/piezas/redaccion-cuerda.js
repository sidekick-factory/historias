// Cuerda tendida con hojas de periódico recién impresas colgando a secar. A lo largo de X, centrada; el origen es la
// altura de los extremos; la cuerda cuelga `caida` m en el centro. Las hojas cuelgan unos 0,55 m.
import { Pieza, registrar } from '../motor/src/motor.js';
import { paginaTex } from './redaccion-papel.js';

registrar('redaccion_cuerda', { mundo: 'comun', desc: 'Cuerda con hojas de periódico colgadas a secar (largo 6 m).', op: { largo: 6, n: 10, caida: 0.35, semilla: 1 } }, (o) => {
  const p = new Pieza('redaccion_cuerda');
  const L = o.largo, y = (x) => -o.caida * (1 - (2 * x / L) ** 2);
  const pts = []; for (let i = 0; i <= 12; i++) { const x = -L / 2 + (L * i) / 12; pts.push([x, y(x), 0]); }
  p.tubo({ puntos: pts, radio: 0.012, color: '#8a7350', lados: 5, sombra: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.06, 0.06], centro: true, en: [s * L / 2, 0, 0], color: '#2b2b38' });
  let sem = o.semilla * 7 + 1;
  const azar = () => { sem = (sem * 9301 + 49297) % 233280; return sem / 233280; };
  for (let i = 0; i < o.n; i++) {
    const x = -L / 2 + (L * (i + 0.7)) / (o.n + 0.4);
    const w = 0.34 + azar() * 0.1, h = 0.5 + azar() * 0.1, ang = (azar() - 0.5) * 16;
    p.plano({ tam: [w, h], en: [x, y(x) - h / 2 + 0.02, 0.01 * (i % 2)], gira: [0, (azar() - 0.5) * 30, ang], textura: paginaTex(1 + (i % 6)), dobleCara: true });
    p.caja({ tam: [0.04, 0.05, 0.04], centro: true, en: [x, y(x), 0.015], color: '#c9962f' });
  }
  return p.fin();
});
