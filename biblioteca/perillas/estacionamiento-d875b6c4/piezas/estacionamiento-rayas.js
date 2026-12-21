// Pintura de suelo del aparcamiento: rayas de plazas y el rectángulo del lote vacío. Todo pegado al asfalto (1-2 cm).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('estacionamiento_rayas', {
  mundo: 'actual',
  desc: 'Rayas de plazas: una línea a lo largo de Z por cada x de `xs` (entre z0 y z1) más, si `fondo`, la raya de remate en z0. Pegadas al asfalto.',
  op: { xs: [0, 2.5, 5], z0: -5, z1: 0, ancho: 0.12, color: '#fff2c8', fondo: true, y: 0.016 },
}, (o) => {
  const p = new Pieza('estacionamiento_rayas', { tinta: 'suelo' });
  const L = o.z1 - o.z0;
  for (const x of o.xs) p.plano({ tam: [o.ancho, L], suelo: true, en: [x, o.y, (o.z0 + o.z1) / 2], color: o.color, tinta: false, sombra: false });
  if (o.fondo && o.xs.length > 1) {
    const x0 = Math.min(...o.xs), x1 = Math.max(...o.xs);
    p.plano({ tam: [x1 - x0 + o.ancho, o.ancho], suelo: true, en: [(x0 + x1) / 2, o.y, o.z0], color: o.color, tinta: false, sombra: false });
  }
  return p.fin();
});

registrar('estacionamiento_lote', {
  mundo: 'actual',
  desc: 'El lote vacío: rectángulo de `ancho` × `fondo` m (centrado en `en`) con el asfalto un poco más claro, borde grueso amarillo, esquinas marcadas y una raya central.',
  op: { ancho: 6, fondo: 5, suelo: '#6a55c6', borde: '#ffd23a', raya: '#fff2c8' },
}, (o) => {
  const p = new Pieza('estacionamiento_lote', { tinta: 'suelo' });
  const W = o.ancho, F = o.fondo, g = 0.22, op = { tinta: false, sombra: false, suelo: true };
  p.plano({ ...op, tam: [W, F], en: [0, 0.011, 0], color: o.suelo });
  p.plano({ ...op, tam: [W + g, g], en: [0, 0.02, -F / 2], color: o.borde });
  p.plano({ ...op, tam: [W + g, g], en: [0, 0.02, F / 2], color: o.borde });
  p.plano({ ...op, tam: [g, F], en: [-W / 2, 0.02, 0], color: o.borde });
  p.plano({ ...op, tam: [g, F], en: [W / 2, 0.02, 0], color: o.borde });
  p.plano({ ...op, tam: [0.12, F - 0.4], en: [0, 0.018, 0], color: o.raya });
  // aspas de «libre» en las dos mitades
  for (const cx of [-W / 4, W / 4]) for (const a of [38, -38]) p.plano({ ...op, tam: [0.1, 1.7], en: [cx, 0.016, 0], gira: [0, a, 0], color: o.raya });
  return p.fin();
});

registrar('estacionamiento_flecha', {
  mundo: 'actual',
  desc: 'Flecha de circulación pintada en el suelo (apunta a −Z; 3 m de largo). Pegada al asfalto.',
  op: { largo: 3, ancho: 0.9, color: '#fff2c8' },
}, (o) => {
  const p = new Pieza('estacionamiento_flecha', { tinta: 'suelo' });
  const L = o.largo, w = o.ancho / 2;
  // forma en XY: la punta en y = L; se tumba con gira [-90,0,0] (la punta queda hacia −Z)
  p.extrusion({ forma: [[-w * 0.35, 0], [w * 0.35, 0], [w * 0.35, L * 0.55], [w, L * 0.55], [0, L], [-w, L * 0.55], [-w * 0.35, L * 0.55]], fondo: 0.01, color: o.color, en: [0, 0.016, L / 2], gira: [-90, 0, 0], tinta: false, sombra: false });
  return p.fin();
});

registrar('estacionamiento_baden', {
  mundo: 'actual',
  desc: 'Badén reductor de velocidad de `largo` m a lo largo de X, bajo (7 cm), con tacos amarillos y negros.',
  op: { largo: 9.6, ancho: 0.55, color: '#ffd23a', color2: '#1b1740' },
}, (o) => {
  const p = new Pieza('estacionamiento_baden');
  const n = Math.round(o.largo / 0.6), w = o.largo / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [w, 0.07, o.ancho], en: [-o.largo / 2 + w * (i + 0.5), 0, 0], color: i % 2 ? o.color2 : o.color, tinta: false });
  return p.fin();
});
