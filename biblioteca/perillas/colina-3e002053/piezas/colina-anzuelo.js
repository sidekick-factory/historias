import { Pieza, registrar } from '../motor/src/motor.js';

// El punto `en` de la pieza es el fondo del seno del anzuelo. La parte `hilo` lleva el hilo (70 m hacia arriba) y su pivote
// está en el ojal del anzuelo: la pieza entera baja y el hilo siempre sale por arriba del cuadro.
registrar('colina_anzuelo', {
  mundo: 'comun',
  desc: 'Anzuelo de pesca gigante (3,5 m) de acero con su hilo larguísimo hacia arriba (partes.hilo). Seno en y = 0; se ve de tres cuartos.',
  op: { color: '#c3ccd8', hilo: '#e9e4d2', largoHilo: 70 },
}, (o) => {
  const p = new Pieza('colina_anzuelo');
  const R = 0.6, A = 40, a = (A * Math.PI) / 180;
  const g = p.parte('gancho', { en: [0, 0, 0], gira: [0, A, 0] });
  const pts = [[R, 3.0, 0], [R, 2.1, 0], [R, 1.3, 0], [R, R, 0]];
  for (let d = 20; d <= 205; d += 20) { const t = (-d * Math.PI) / 180; pts.push([R * Math.cos(t), R + R * Math.sin(t), 0]); }
  g.tubo({ puntos: pts, radio: 0.1, lados: 10, color: o.color });
  // ojal
  const ojal = [];
  for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; ojal.push([R + Math.cos(t) * 0.27, 3.27 + Math.sin(t) * 0.27, 0]); }
  g.tubo({ puntos: ojal, cerrado: true, radio: 0.055, lados: 8, color: o.color });
  // lengüeta (la punta con su púa)
  const tp = (-205 * Math.PI) / 180;
  g.cilindro({ radio: 0.14, radio2: 0, alto: 0.42, lados: 8, en: [R * Math.cos(tp), R + R * Math.sin(tp) - 0.02, 0], gira: [0, 0, -25], color: '#e6edf5' });
  const hilo = p.parte('hilo', { en: [R * Math.cos(a), 3.56, -R * Math.sin(a)] });
  hilo.cilindro({ radio: 0.022, alto: o.largoHilo, lados: 6, color: o.hilo, sombra: false });
  return p.fin();
});
