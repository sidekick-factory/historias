// Aparcabicis de arcos con n bicicletas de colores (a lo largo de X, 0,5 m por bici; vistas de perfil).
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

const rueda = (p, x, c) => {
  const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push([x + Math.cos(a) * 0.34, 0.36 + Math.sin(a) * 0.34, 0]); }
  p.tubo({ puntos: pts, radio: 0.028, lados: 6, cerrado: true, color: '#23252f' });
  p.cilindro({ radio: 0.04, alto: 0.05, lados: 8, centro: true, gira: [90, 0, 0], en: [x, 0.36, 0], color: '#c9ced8' });
};

registrar('campus_bicis', {
  mundo: 'comun',
  desc: 'Aparcabicis con n bicis de colores, de perfil (mira a +Z). Alto 1 m; 0,55 m por bici.',
  op: { n: 4, colores: ['#e23b3b', '#ffd23f', '#1fbfa5', '#8b3fd0'] },
}, (o) => {
  const p = new Pieza('campus_bicis');
  const paso = 0.55, L = o.n * paso + 0.6;
  p.caja({ tam: [L, 0.04, 0.5], en: [0, 0, 0], color: '#6f7786' });
  for (let i = 0; i < o.n; i++) {
    const x = (i - (o.n - 1) / 2) * paso, c = o.colores[i % o.colores.length];
    // cada bici queda de lado, ladeada hacia atrás (un poco girada para que se lea como fila)
    const b = p.parte('bici' + i, { en: [x, 0.04, 0], gira: [0, 78, 0] });
    rueda(b, -0.55, c); rueda(b, 0.55, c);
    b.tubo({ puntos: [[-0.55, 0.36, 0], [-0.12, 0.36, 0], [0.2, 0.78, 0], [-0.3, 0.74, 0], [-0.55, 0.36, 0]], radio: 0.022, lados: 6, curva: false, color: c });
    b.tubo({ puntos: [[0.2, 0.78, 0], [0.55, 0.36, 0]], radio: 0.022, lados: 6, curva: false, color: c, funde: true });
    b.tubo({ puntos: [[0.2, 0.78, 0], [0.26, 0.98, 0], [0.18, 1.0, 0], [0.3, 1.0, 0]], radio: 0.018, lados: 6, curva: false, color: '#23252f' });
    b.caja({ tam: [0.22, 0.05, 0.1], en: [-0.34, 0.76, 0], centro: true, color: '#23252f' });
  }
  // arcos del aparcabicis
  for (let i = 0; i <= o.n; i++) { const x = (i - o.n / 2) * paso; p.tubo({ puntos: [[x, 0.04, 0.2], [x, 0.7, 0.2], [x, 0.7, -0.2], [x, 0.04, -0.2]], radio: 0.022, lados: 6, curva: false, color: '#b8bfce' }); }
  return p.fin();
});
