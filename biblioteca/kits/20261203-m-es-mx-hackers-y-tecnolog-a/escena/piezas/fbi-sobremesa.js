import { Pieza, registrar } from '../motor/src/motor.js';

// Pequeños objetos de sobremesa del despacho (cada uno una pieza): placa de nombre, expedientes, taza y faldón de la mesa.
registrar('fbi_placa', { mundo: 'comun', desc: 'Placa de nombre dorada sobre la mesa (0,3 m). Mira a +Z.', op: { texto: 'AGENTE ESPECIAL' } }, (o) => {
  const p = new Pieza('fbi_placa');
  p.caja({ tam: [0.32, 0.03, 0.09], en: [0, 0, 0], color: '#2a1810' });
  p.caja({ tam: [0.3, 0.07, 0.02], en: [0, 0.03, 0.01], gira: [-18, 0, 0], color: '#2a1810' });
  p.cartel({ texto: o.texto, tam: [0.27, 0.05], fondo: '#e0a824', colorTexto: '#3a2210', borde: '#e0a824', en: [0, 0.062, 0.027], gira: [-18, 0, 0] });
  return p.fin();
});
registrar('fbi_expedientes', { mundo: 'comun', desc: 'Pila de carpetas manila con papeles y un sello rojo (0,3 m).', op: { n: 4 } }, (o) => {
  const p = new Pieza('fbi_expedientes');
  const col = ['#e6c06a', '#d9a94a', '#ecd08a', '#e6c06a'];
  for (let i = 0; i < o.n; i++) p.caja({ tam: [0.3, 0.022, 0.23], en: [(i % 2 ? 0.012 : -0.01), i * 0.024, (i % 3 - 1) * 0.008], gira: [0, (i - 1.5) * 5, 0], color: col[i % 4] });
  p.caja({ tam: [0.27, 0.006, 0.2], en: [0.01, o.n * 0.024, 0], gira: [0, 8, 0], color: '#fbf6e6' });
  p.cartel({ texto: 'TOP SECRET', tam: [0.2, 0.06], fondo: '#fbf6e6', colorTexto: '#c4151f', borde: '#c4151f', en: [0.01, o.n * 0.024 + 0.008, 0.0], gira: [-90, 8, 0] });
  return p.fin();
});
registrar('fbi_taza', { mundo: 'comun', desc: 'Taza de café humeante (0,1 m).', op: { color: '#f4efe2' } }, (o) => {
  const p = new Pieza('fbi_taza');
  p.torno({ perfil: [[0.001, 0], [0.04, 0], [0.048, 0.1], [0.043, 0.1], [0.036, 0.01], [0.001, 0.01]], lados: 14, color: o.color });
  p.cilindro({ radio: 0.043, alto: 0.004, lados: 14, en: [0, 0.085, 0], color: '#4a2412', tinta: false });
  p.tubo({ puntos: [[0.046, 0.08, 0], [0.085, 0.07, 0], [0.085, 0.035, 0], [0.043, 0.025, 0]], radio: 0.008, lados: 6, color: o.color });
  p.cilindro({ radio: 0.07, alto: 0.008, lados: 14, color: '#c9272a', funde: false });
  return p.fin();
});
registrar('fbi_faldon', { mundo: 'comun', desc: 'Panel frontal de escritorio con sello dorado de Justicia. 1,4 × 0,62 m. Mira a +Z.', op: { ancho: 1.4, alto: 0.62, color: '#5a2f18' } }, (o) => {
  const p = new Pieza('fbi_faldon');
  p.caja({ tam: [o.ancho, o.alto, 0.03], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [o.ancho - 0.14, o.alto - 0.14, 0.01], en: [0, 0.07, 0.02], color: '#6e3a1e' });
  p.cilindro({ radio: 0.14, alto: 0.014, lados: 20, gira: [90, 0, 0], centro: true, en: [0, o.alto / 2, 0.036], color: '#e0a824' });
  p.cartel({ texto: 'FBI', tam: [0.2, 0.1], fondo: '#1b3a8c', colorTexto: '#ffe08a', borde: '#1b3a8c', en: [0, o.alto / 2, 0.046] });
  return p.fin();
});
