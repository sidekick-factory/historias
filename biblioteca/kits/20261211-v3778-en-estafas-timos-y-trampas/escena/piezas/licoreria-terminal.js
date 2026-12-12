// Terminal de lotería de tienda de barrio, sobre su pedestal rojo, con pantalla de jackpot y boca de impresión.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('licoreria_terminal', {
  mundo: 'actual',
  desc: 'Terminal de lotería (0,56 × 1,75 m, pedestal + máquina + pantalla de jackpot en un brazo; origen en el centro del pie, la máquina sale hasta z = +0,3, mira a +Z). La boca por donde sale la tira está en (0, 1,1, 0,32): ahí va `licoreria_tira`. partes.piloto.',
  op: { color: '#d62f2f', texto: '$5,000,000' },
}, (o) => {
  const p = new Pieza('licoreria_terminal');
  // pedestal
  p.caja({ tam: [0.6, 0.05, 0.5], en: [0, 0, 0], color: '#2d3142' });
  p.caja({ tam: [0.54, 0.95, 0.46], en: [0, 0.05, 0], color: o.color });
  p.caja({ tam: [0.5, 0.08, 0.02], en: [0, 0.55, 0.235], color: '#ffffff' });
  p.cartel({ tam: [0.44, 0.2], en: [0, 0.35, 0.245], texto: 'LOTERÍA', fondo: '#f2c230', colorTexto: '#7a1a1a', borde: '#fff6dc' });
  p.caja({ tam: [0.58, 0.04, 0.5], en: [0, 1.0, 0], color: '#fff6dc' });
  // máquina
  p.caja({ tam: [0.5, 0.36, 0.4], en: [0, 1.04, 0.1], color: '#2d3142' });
  p.caja({ tam: [0.52, 0.06, 0.42], en: [0, 1.4, 0.1], color: '#f2c230' });
  p.caja({ tam: [0.36, 0.1, 0.03], en: [0, 1.03, 0.29], color: '#0e1020' });          // boca
  p.caja({ tam: [0.38, 0.012, 0.07], en: [0, 1.13, 0.3], color: '#8a93a8' });
  p.caja({ tam: [0.14, 0.13, 0.014], en: [-0.14, 1.19, 0.298], color: '#3a4256' });   // teclado
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) p.caja({ tam: [0.03, 0.03, 0.012], en: [-0.19 + i * 0.045, 1.2 + j * 0.035, 0.306], color: ['#e04a4a', '#ffffff', '#2a5fd0'][(i + j) % 3], tinta: false });
  p.pantalla({ tam: [0.22, 0.14], en: [0.1, 1.28, 0.302], tipo: 'texto', texto: 'LOTERÍA', fondo: '#10204a', acento: '#ffd166', fuerza: 1.2 });
  const pil = p.parte('piloto', { en: [0.2, 1.36, 0.3] });
  pil.esfera({ radio: 0.018, color: '#ff3b30', emite: '#ff3b30', fuerza: 2.2, tinta: false });
  // brazo y pantalla de jackpot
  p.caja({ tam: [0.05, 0.5, 0.05], en: [0.2, 1.43, -0.14], color: '#2d3142' });
  p.caja({ tam: [0.62, 0.34, 0.07], en: [0.0, 1.78 - 0.1, -0.14], gira: [-6, 0, 0], color: '#1c1e27' });
  p.cartel({ tam: [0.56, 0.12], en: [0, 1.82, -0.1], gira: [-6, 0, 0], texto: 'PREMIO GORDO', fondo: '#d62f2f', colorTexto: '#fff6dc', borde: '#1c1e27' });
  p.pantalla({ tam: [0.56, 0.17], en: [0, 1.7, -0.098], gira: [-6, 0, 0], tipo: 'texto', texto: o.texto, fondo: '#10204a', acento: '#ffd166', fuerza: 1.4 });
  return p.fin();
});
