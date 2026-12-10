// Magnetófono de carretes (0,9 × 0,55 m, para poner sobre una mesa; frente a +Z) con los dos carretes girando
// (partes carrete_i y carrete_d), y una caja de filtros (`centralita_filtros`, 0,5 × 0,3 m) con perillas.
import { Pieza, registrar } from '../motor/src/motor.js';

function carrete(p, nombre, x) {
  const c = p.parte(nombre, { en: [x, 0.36, 0.2] });
  c.cilindro({ radio: 0.155, alto: 0.05, gira: [90, 0, 0], centro: true, en: [0, 0, 0], color: '#5a3a22', lados: 24 });   // cinta enrollada
  c.cilindro({ radio: 0.19, alto: 0.02, gira: [90, 0, 0], centro: true, en: [0, 0, 0.04], color: '#f2f4fa', lados: 24 });  // brida
  c.cilindro({ radio: 0.05, alto: 0.04, gira: [90, 0, 0], centro: true, en: [0, 0, 0.06], color: '#3a3d4a', lados: 12 }); // buje
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    c.cilindro({ radio: 0.045, alto: 0.03, gira: [90, 0, 0], centro: true, en: [Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.055], color: '#d6283a', lados: 12 });
  }
  return c;
}

registrar('centralita_carrete', { mundo: 'actual', desc: 'Magnetófono de carretes de mesa (0,9 × 0,55 m) con dos carretes que giran (partes carrete_i, carrete_d), vúmetros y piloto REC. Frente a +Z; base en y = 0 (ponlo sobre la mesa).', op: { color: '#3d4766', velocidad: 4, luz: true } }, (o) => {
  const p = new Pieza('centralita_carrete');
  p.caja({ tam: [0.92, 0.56, 0.3], color: o.color });
  p.caja({ tam: [0.96, 0.05, 0.34], en: [0, 0.56, 0], color: '#c5ccd9' });
  p.caja({ tam: [0.84, 0.46, 0.02], en: [0, 0.05, 0.155], color: '#dfe4ee', funde: true });                 // frontal plateado
  carrete(p, 'carrete_i', -0.22); carrete(p, 'carrete_d', 0.22);
  // cinta por las cabezas
  p.tubo({ puntos: [[-0.3, 0.2, 0.19], [-0.18, 0.11, 0.2], [0, 0.12, 0.2], [0.18, 0.11, 0.2], [0.3, 0.2, 0.19]], radio: 0.006, color: '#4a2d1a', tapas: false, tinta: false });
  for (const x of [-0.07, 0, 0.07]) p.caja({ tam: [0.045, 0.06, 0.04], en: [x, 0.1, 0.19], color: '#2a2d3a' });   // cabezas
  // vúmetros, perillas y piloto
  for (const x of [-0.3, 0.3]) {
    p.cilindro({ radio: 0.07, alto: 0.02, gira: [90, 0, 0], en: [x, 0.04, 0.17], color: '#fff6dc', lados: 18, centro: true });
    p.caja({ tam: [0.012, 0.06, 0.012], en: [x + (x < 0 ? 0.012 : -0.012), 0.015, 0.185], gira: [0, 0, x < 0 ? -25 : 20], color: '#d6283a', funde: true });
  }
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.025, alto: 0.03, gira: [90, 0, 0], en: [-0.1 + i * 0.07, 0.04, 0.17], color: i % 2 ? '#ffd23f' : '#2a2d3a', lados: 10, centro: true });
  p.esfera({ radio: 0.03, en: [0.38 - 0.0, 0.5, 0.17], emite: '#ff3b3b', fuerza: 3.4 });
  p.cartel({ tam: [0.3, 0.07], en: [0, 0.53, 0.162], texto: 'SECRET', fondo: '#d6283a', colorTexto: '#ffffff', borde: '#5a0f18' });
  for (const x of [-0.38, 0.38]) p.cilindro({ radio: 0.04, alto: 0.04, en: [x, -0.04, 0], color: '#22252f' });
  if (o.luz) p.luz({ en: [0, 0.5, 0.9], color: '#ffd9a0', fuerza: 1.1, alcance: 4 });
  p.anima((t, g) => {
    const pt = g.userData.partes;
    pt.carrete_i.rotation.z = -t * o.velocidad;
    pt.carrete_d.rotation.z = -t * o.velocidad * 0.9;
  });
  return p.fin();
});

registrar('centralita_filtros', { mundo: 'actual', desc: 'Caja de filtros de mesa (0,5 × 0,3 × 0,3 m): chasis mostaza con rótulo FILTER, cuatro perillas, rejilla y piloto. Frente a +Z.', op: { color: '#e0a21c' } }, (o) => {
  const p = new Pieza('centralita_filtros');
  p.caja({ tam: [0.5, 0.3, 0.3], color: o.color });
  p.caja({ tam: [0.52, 0.03, 0.32], en: [0, 0.3, 0], color: '#ffd978' });
  p.caja({ tam: [0.44, 0.24, 0.02], en: [0, 0.03, 0.155], color: '#1f2433', funde: true });
  p.cartel({ tam: [0.36, 0.08], en: [0, 0.23, 0.17], texto: 'FILTER', fondo: '#1c4fd1', colorTexto: '#ffffff', borde: '#0d2563' });
  for (let i = 0; i < 4; i++) {
    p.cilindro({ radio: 0.04, alto: 0.04, gira: [90, 0, 0], en: [-0.15 + i * 0.1, 0.13, 0.19], color: ['#d6283a', '#f2f4fa', '#d6283a', '#f2f4fa'][i], lados: 12, centro: true });
    p.caja({ tam: [0.008, 0.035, 0.008], en: [-0.15 + i * 0.1, 0.13, 0.215], color: '#14161d', centro: true, gira: [0, 0, 25 * (i - 1.5)] });
  }
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.3, 0.012, 0.01], en: [-0.04, 0.04 + i * 0.022, 0.172], color: '#3b4056', funde: true });
  p.esfera({ radio: 0.022, en: [0.19, 0.06, 0.185], emite: '#3dffb0', fuerza: 3 });
  p.tubo({ puntos: [[-0.25, 0.15, 0], [-0.4, 0.1, 0.05], [-0.55, 0.03, 0.08]], radio: 0.02, color: '#1d1d28', tapas: true, tinta: false });
  return p.fin();
});
