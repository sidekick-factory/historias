// Plató «laboratorio»: unidad de cinta magnética de los ochenta (0,8 × 1,85 m): dos carretes tras un cristal que giran a
// tirones, columnas de vacío y botonera con pilotos. Mira a +Z. partes.carrete_izq / carrete_der (giran en Z).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('laboratorio_cintas', {
  mundo: 'actual',
  desc: 'Unidad de cinta magnética de ordenador antiguo (0,8 × 0,7 m y 1,85 de alto): dos carretes que giran a tirones tras un cristal y botonera con pilotos. Mira a +Z. partes.carrete_izq / carrete_der.',
  op: { color: '#d6dde6', color2: '#2f63d6', carrete: '#f2f4f8', velocidad: 1, semilla: 1 },
}, (o) => {
  const p = new Pieza('laboratorio_cintas');
  const W = 0.8, H = 1.85, D = 0.7, zf = D / 2;
  p.caja({ tam: [W, H, D], color: o.color });
  p.caja({ tam: [W + 0.03, 0.16, D + 0.03], en: [0, H - 0.16, 0], color: o.color2 });                 // franja de arriba
  p.caja({ tam: [W + 0.03, 0.07, D + 0.03], color: tono(o.color, 0.6), funde: true });                 // zócalo
  // ventana de los carretes
  p.caja({ tam: [W - 0.1, 0.62, 0.02], en: [0, 1.02, zf], color: '#1c2233', funde: true });
  for (const [nombre, x] of [['carrete_izq', -0.18], ['carrete_der', 0.18]]) {
    const c = p.parte(nombre, { en: [x, 1.33, zf + 0.03] });
    c.cilindro({ radio: 0.15, alto: 0.012, centro: true, gira: [90, 0, 0], lados: 22, color: o.carrete });
    c.cilindro({ radio: 0.105, alto: 0.016, centro: true, gira: [90, 0, 0], lados: 20, color: '#6b4a3a', funde: true });   // la cinta enrollada
    c.cilindro({ radio: 0.035, alto: 0.02, centro: true, gira: [90, 0, 0], lados: 10, color: '#3a3d4a', funde: true });
    for (let k = 0; k < 3; k++) c.caja({ tam: [0.025, 0.06, 0.004], en: [Math.sin(k * 2.094) * 0.065, Math.cos(k * 2.094) * 0.065, 0.011], centro: true, gira: [0, 0, -k * 120], color: '#1c2233', funde: true, tinta: false });
  }
  // columnas de vacío con su lazo de cinta
  for (const x of [-0.18, 0.18]) {
    p.caja({ tam: [0.08, 0.26, 0.01], en: [x, 0.74, zf + 0.012], color: '#9fb4c8', funde: true });
    p.caja({ tam: [0.06, 0.012, 0.004], en: [x, 0.82 + (x > 0 ? 0.05 : 0), zf + 0.018], color: '#6b4a3a', funde: true, tinta: false });
  }
  p.cristal({ tam: [W - 0.12, 0.6], en: [0, 1.02 + 0.31, zf + 0.04], opacidad: 0.16 });
  // botonera
  p.caja({ tam: [W - 0.1, 0.22, 0.03], en: [0, 0.4, zf], color: tono(o.color, 0.85), funde: true });
  const cols = ['#ff4a4a', '#49ff8c', '#ffd23f', '#5ab8ff', '#ffffff'];
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.07, 0.05, 0.02], en: [-0.24 + i * 0.12, 0.47, zf + 0.025], emite: cols[i], fuerza: 2.4, sombra: false, funde: true });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.1, 0.05, 0.03], en: [-0.2 + i * 0.13, 0.41 - 0.0, zf + 0.025], color: i === 0 ? '#d63a3a' : '#e9ebf0', funde: true });
  // puertecilla de abajo
  p.caja({ tam: [W - 0.14, 0.26, 0.02], en: [0, 0.1, zf], color: tono(o.color, 0.92), funde: true });
  p.caja({ tam: [0.14, 0.025, 0.03], en: [0, 0.3, zf + 0.01], color: '#3a3d4a', funde: true });
  const v = o.velocidad, fase = o.semilla * 1.7;
  // giro a tirones: avanza y se para, siempre igual para el mismo t
  const ang = (t) => { const c = t * 0.9 + fase, n = Math.floor(c), f = c - n; return (n + Math.min(1, f * 2.2)) * 2.6 * v; };
  p.anima((t, g) => { const P = g.userData.partes; if (P.carrete_izq) P.carrete_izq.rotation.z = -ang(t); if (P.carrete_der) P.carrete_der.rotation.z = -ang(t) * 1.3; });
  return p.fin();
});
