// Tienda de pueblo del Medio Oeste (1904): fachada falsa más alta que el tejado, gran rótulo, escaparates, toldo de rayas
// y tablado de madera delante. Fachada en z = 0 (el cuerpo va hacia -Z), tablado hasta z = +1.7. Mira a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('pueblo_tienda', {
  mundo: 'comun',
  desc: 'Tienda de pueblo 1904 con fachada falsa, rótulo, escaparates, toldo de rayas y tablado. Fachada en z=0, mira a +Z.',
  op: { ancho: 6.4, fondo: 7, alto: 6.2, color: '#4aa6a0', adorno: '#fbf3df', rotulo: '#7a1f2b', texto: 'GENERAL STORE', letras: '#ffe08a', toldo: '#c8553d', toldo2: '#fbf3df', tejado: '#5b4a42', semilla: 1 },
}, (o) => {
  const p = new Pieza('pueblo_tienda', { tinta: 'edificio' });
  const W = o.ancho, F = o.fondo, H = o.alto, Hc = H - 1.5;
  const tablas = tex.tablones({ color: o.color, junta: tono(o.color, 0.62), tablas: 9, vertical: false, metros: 1.6, semilla: o.semilla });
  const duelas = tex.tablones({ color: '#b08a58', junta: '#4a2f24', tablas: 4, vertical: false, metros: 1.6 });
  // tablado
  p.caja({ tam: [W + 0.4, 0.2, 1.7], en: [0, 0, 0.85], textura: duelas });
  // cuerpo y fachada falsa
  p.caja({ tam: [W, Hc, F], en: [0, 0.2, -F / 2], textura: tablas });
  p.caja({ tam: [W, H - 0.2, 0.3], en: [0, 0.2, -0.15], textura: tablas });
  p.caja({ tam: [W + 0.3, 0.3, 0.45], en: [0, H, -0.2], color: o.adorno });                             // cornisa
  p.caja({ tam: [W + 0.1, 0.18, 0.38], en: [0, H - 1.0, -0.15], color: o.adorno });
  for (const s of [-1, 1]) p.caja({ tam: [0.28, H - 0.2, 0.18], en: [s * (W / 2 - 0.1), 0.2, 0.0], color: o.adorno });
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.22, 0.3, 0.3], en: [-W / 2 + 0.6 + i * ((W - 1.2) / 4), H - 0.3, 0.0], color: tono(o.adorno, 0.92) });   // ménsulas
  p.cartel({ texto: o.texto, tam: [W - 1.0, 0.8], en: [0, H - 1.85, 0.03], fondo: o.rotulo, colorTexto: o.letras, borde: '#2a1a1f' });
  // tejado plano trasero
  p.caja({ tam: [W + 0.3, 0.2, F + 0.3], en: [0, Hc + 0.2, -F / 2], color: o.tejado });
  // escaparates y puerta
  const vx = W / 2 - 1.15;
  for (const s of [-1, 1]) {
    p.caja({ tam: [1.9, 2.5, 0.12], en: [s * vx, 0.75, 0.02], color: o.adorno });
    p.caja({ tam: [1.6, 2.2, 0.12], en: [s * vx, 0.9, 0.07], color: '#ffd98a', emite: '#ffc35a', fuerza: 0.45 });
    p.caja({ tam: [0.06, 2.2, 0.05], en: [s * vx, 0.9, 0.14], color: o.adorno, funde: true });
    p.caja({ tam: [1.6, 0.06, 0.05], en: [s * vx, 1.9, 0.14], color: o.adorno, funde: true });
    p.caja({ tam: [1.9, 0.75, 0.16], en: [s * vx, 0.2, 0.04], color: tono(o.color, 0.78) });
  }
  p.caja({ tam: [1.4, 2.7, 0.12], en: [0, 0.2, 0.02], color: o.adorno });
  p.caja({ tam: [1.1, 2.3, 0.12], en: [0, 0.2, 0.07], textura: tex.tablones({ color: tono(o.rotulo, 0.9), tablas: 2, metros: 1.2 }) });
  p.caja({ tam: [0.7, 0.55, 0.12], en: [0, 2.6, 0.07], color: '#ffd98a', emite: '#ffc35a', fuerza: 0.4 });
  p.esfera({ radio: 0.05, en: [0.38, 1.3, 0.16], color: '#f2c230' });
  // toldo de rayas inclinado
  const n = 12, ax = (W + 0.1) / n;
  for (let i = 0; i < n; i++) p.caja({ tam: [ax, 0.05, 1.7], centro: true, en: [-W / 2 - 0.05 + ax * (i + 0.5), 3.4, 0.85], gira: [20, 0, 0], color: i % 2 ? o.toldo2 : o.toldo, tinta: false });
  for (let i = 0; i < n; i++) p.caja({ tam: [ax, 0.32, 0.04], centro: true, en: [-W / 2 - 0.05 + ax * (i + 0.5), 2.58, 1.62], color: i % 2 ? o.toldo2 : o.toldo, tinta: false });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.05, alto: 2.45, lados: 6, en: [s * (W / 2 - 0.1), 0.2, 1.55], color: '#3b2f2a' });
  // detalles de tablado
  p.caja({ tam: [0.7, 0.55, 0.5], en: [W / 2 - 0.6, 0.2, 0.65], color: '#a9703c' });
  p.caja({ tam: [0.6, 0.45, 0.45], en: [W / 2 - 1.35, 0.2, 0.7], color: '#c9a56a' });
  return p.fin();
});
