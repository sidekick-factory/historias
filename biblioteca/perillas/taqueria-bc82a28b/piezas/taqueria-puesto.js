// Puesto de tacos al pastor de la Ciudad de México: carrito con toldo tricolor, trompo girando, comal con llama,
// mostrador con salsas, limones y platos de tacos. Mira a +Z; el origen es el centro del mostrador, en el suelo.
// Partes: trompo (gira solo), llama (parpadea), comal.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const VERDE = '#139a4a', BLANCO = '#fff4de', ROJO = '#e0262b';
const rayas = () => texturaPropia('taqueria:toldo', null, [512, 128], (g, w, h) => {
  const n = 16, cic = [VERDE, BLANCO, ROJO, BLANCO];
  for (let i = 0; i < n; i++) { g.fillStyle = cic[i % 4]; g.fillRect((i * w) / n, 0, w / n + 1, h); }
});

registrar('taqueria_puesto', {
  mundo: 'actual',
  desc: 'Puesto de tacos al pastor (3,2 m): toldo de rayas verde-blanco-rojo, trompo que gira, comal con llama, salsas, limones y tacos. Mira a +Z. partes.trompo, llama, comal.',
  op: { cuerpo: '#2a5fd0', fondo: '#0f8f86', luz: true },
}, (o) => {
  const p = new Pieza('taqueria_puesto');
  const Y = 0.95;   // altura del mostrador
  // cuerpo del carrito con ruedas
  p.caja({ tam: [3.0, 0.62, 0.95], en: [0, 0.3, 0], color: o.cuerpo });
  p.caja({ tam: [3.1, 0.05, 1.05], en: [0, 0.9, 0.02], color: '#cdd2da' });
  p.caja({ tam: [3.16, 0.08, 1.1], en: [0, 0.27, 0.02], color: '#1a1822' });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.3, alto: 0.07, lados: 14, gira: [0, 0, 90], centro: true, en: [s * 1.56, 0.3, -0.12], color: '#1a1822' });
    p.cilindro({ radio: 0.11, alto: 0.09, lados: 8, gira: [0, 0, 90], centro: true, en: [s * 1.56, 0.3, -0.12], color: '#e9b020', funde: true });
  }
  // faldón con el rótulo de lo que se vende
  p.cartel({ tam: [1.9, 0.44], texto: 'AL PASTOR', fondo: '#d9261c', colorTexto: '#ffe14a', en: [-0.55, 0.62, 0.485] });
  p.cartel({ tam: [0.72, 0.44], texto: '$15', fondo: '#f6c32c', colorTexto: '#b01c1c', en: [0.82, 0.62, 0.485] });
  // postes, toldo de rayas y faldón de picos
  for (const sx of [-1, 1]) for (const z of [0.7, -1.0]) p.cilindro({ radio: 0.035, alto: 2.45 + (z > 0 ? -0.18 : 0.12), lados: 8, en: [sx * 1.6, 0, z], color: '#d8d8e0' });
  p.caja({ tam: [3.5, 0.06, 2.3], centro: true, en: [0, 2.46, -0.1], gira: [7.5, 0, 0], textura: rayas() });
  const cic = [VERDE, BLANCO, ROJO, BLANCO];
  for (let i = 0; i < 18; i++) {
    const x = -1.66 + i * 0.195;
    p.caja({ tam: [0.19, 0.19, 0.04], centro: true, en: [x, 2.17, 1.05], gira: [0, 0, 45], color: cic[i % 4], tinta: i % 2 === 0 });
  }
  // lona del fondo y repisa
  p.caja({ tam: [3.2, 2.15, 0.05], en: [0, 0, -1.05], color: o.fondo });
  p.caja({ tam: [3.0, 0.05, 0.3], en: [0, 1.55, -0.9], color: '#c79a66' });
  const bote = ['#d9261c', '#f6c32c', '#e0662f', '#3fae4a', '#fff4de'];
  for (let i = 0; i < 9; i++) p.cilindro({ radio: 0.07, alto: 0.2 + (i % 3) * 0.05, lados: 8, en: [-1.3 + i * 0.32, 1.6, -0.9], color: bote[i % 5] });
  p.caja({ tam: [3.0, 0.05, 0.3], en: [0, 1.95, -0.9], color: '#c79a66' });
  for (let i = 0; i < 7; i++) p.cilindro({ radio: 0.09, radio2: 0.07, alto: 0.15, lados: 8, en: [-1.2 + i * 0.4, 2.0, -0.9], color: bote[(i + 2) % 5] });
  // luces de bombillas bajo el toldo
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.05, en: [-1.5 + i * 0.375, 2.2 + Math.sin(i * 1.7) * 0.02, 0.55], emite: '#ffd27a', fuerza: 2.2, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, 2.0, 0.3], color: '#ffb25a', fuerza: 1.5, alcance: 6 });

  // --- TROMPO (izquierda del mostrador) ---
  const tx = -0.95, tz = -0.08;
  p.cilindro({ radio: 0.3, alto: 0.04, lados: 14, en: [tx, Y, tz], color: '#3a3a46' });
  p.caja({ tam: [0.62, 0.95, 0.06], en: [tx, Y, tz - 0.34], color: '#2a2a34' });
  p.caja({ tam: [0.5, 0.78, 0.05], en: [tx, Y + 0.06, tz - 0.3], color: '#ff6a1a', emite: '#ff7a22', fuerza: 1.9, tinta: false });
  const tr = p.parte('trompo', { en: [tx, Y + 0.04, tz] });
  tr.cilindro({ radio: 0.015, alto: 1.0, lados: 6, en: [0, 0, 0], color: '#cfd3dc' });
  tr.torno({ perfil: [[0.09, 0.02], [0.13, 0.06], [0.17, 0.2], [0.21, 0.38], [0.24, 0.55], [0.245, 0.68], [0.2, 0.75], [0.0001, 0.77]], lados: 16, color: '#d9561e' });
  for (const [yy, rr] of [[0.2, 0.172], [0.4, 0.222], [0.6, 0.246]]) tr.cilindro({ radio: rr + 0.012, alto: 0.035, lados: 16, en: [0, yy, 0], color: '#f4c27a', funde: true });
  for (let i = 0; i < 7; i++) { const a = i * 2.3, yy = 0.15 + i * 0.09; tr.caja({ tam: [0.07, 0.07, 0.07], centro: true, en: [Math.cos(a) * (0.17 + yy * 0.12), yy + 0.04, Math.sin(a) * (0.17 + yy * 0.12)], gira: [0, a * 57, 0], color: '#9c3412', funde: true, tinta: false }); }
  tr.esfera({ radio: 0.1, achata: 1.2, en: [0, 0.88, 0], color: '#f2b81c' });
  for (let i = 0; i < 5; i++) tr.cilindro({ radio: 0.035, radio2: 0, alto: 0.2, lados: 4, en: [Math.cos(i * 1.26) * 0.04, 0.95, Math.sin(i * 1.26) * 0.04], gira: [Math.sin(i * 1.26) * 25, 0, -Math.cos(i * 1.26) * 25], color: '#2f9c3c', funde: true, tinta: false });
  p.anima((t, g) => { g.userData.partes.trompo.rotation.y = t * 0.9; });

  // --- COMAL con llama (centro-derecha) ---
  const cx = 0.45, cz = -0.05;
  p.caja({ tam: [0.78, 0.2, 0.62], en: [cx, Y, cz], color: '#1d1b26' });
  p.cilindro({ radio: 0.36, alto: 0.035, lados: 18, en: [cx, Y + 0.2, cz], color: '#34323f' });
  p.cilindro({ radio: 0.38, radio2: 0.38, alto: 0.05, lados: 18, en: [cx, Y + 0.2, cz], color: '#22202b', funde: true });
  const cm = p.parte('comal', { en: [cx, Y + 0.235, cz] });
  for (const [dx, dz, c] of [[-0.18, 0.08, '#c0561e'], [-0.05, -0.12, '#a8431a'], [0.12, 0.05, '#d9742a'], [0.2, -0.1, '#a8431a'], [-0.22, -0.1, '#e8c070']]) cm.cilindro({ radio: 0.065, alto: 0.03, lados: 8, en: [dx, 0, dz], color: c });
  for (const [dx, dz] of [[0.0, 0.18], [-0.12, 0.2], [0.14, 0.2]]) cm.cilindro({ radio: 0.07, alto: 0.012, lados: 10, en: [dx, 0, dz], color: '#f0d68a' });
  const ll = p.parte('llama', { en: [cx, Y + 0.08, cz + 0.32] });
  for (let i = -2; i <= 2; i++) ll.cilindro({ radio: 0.032, radio2: 0, alto: 0.11 + (i % 2 ? 0.03 : 0), lados: 6, en: [i * 0.11, 0, 0], color: '#ff8a1a', emite: '#ff9a2a', fuerza: 2.4, tinta: false, sombra: false });
  for (let i = -2; i <= 2; i++) ll.cilindro({ radio: 0.016, radio2: 0, alto: 0.07, lados: 5, en: [i * 0.11, 0, 0.01], color: '#ffe27a', emite: '#ffe27a', fuerza: 2.6, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [cx, Y + 0.5, cz + 0.4], color: '#ff8a2a', fuerza: 1.2, alcance: 3.2, parpadea: 0.3 });
  p.anima((t, g) => { const l = g.userData.partes.llama; l.scale.set(1, 1 + 0.25 * Math.sin(t * 17) + 0.12 * Math.sin(t * 29), 1); });

  // --- MOSTRADOR: salsas, limones, platos, tortillas ---
  const zf = 0.3;  // línea de delante
  // molcajete y cuencos de salsa
  p.cilindro({ radio: 0.14, radio2: 0.17, alto: 0.1, lados: 12, en: [-0.2, Y + 0.025, zf + 0.05], color: '#4a4a52' });
  p.cilindro({ radio: 0.12, alto: 0.02, lados: 12, en: [-0.2, Y + 0.11, zf + 0.05], color: '#c8201c', funde: true });
  [['#2fae3c', 0.12], ['#e8321e', 0.35], ['#ff8a1a', 0.58]].forEach(([s, x]) => {
    p.cilindro({ radio: 0.09, radio2: 0.11, alto: 0.07, lados: 12, en: [x, Y + 0.025, zf + 0.12], color: '#fff4de' });
    p.cilindro({ radio: 0.085, alto: 0.01, lados: 12, en: [x, Y + 0.095, zf + 0.12], color: s, funde: true });
  });
  // limones
  p.cilindro({ radio: 0.15, radio2: 0.17, alto: 0.05, lados: 12, en: [1.05, Y + 0.025, zf + 0.08], color: '#fff4de' });
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.05, achata: 0.85, en: [1.05 + Math.cos(i * 2.4) * 0.07 * (i % 3 ? 1 : 0.4), Y + 0.1 + Math.floor(i / 4) * 0.06, zf + 0.08 + Math.sin(i * 2.4) * 0.07 * (i % 3 ? 1 : 0.4)], color: '#6fd23a', funde: i > 0 });
  // cilantro y cebolla en tarros
  p.cilindro({ radio: 0.1, alto: 0.12, lados: 10, en: [1.38, Y + 0.025, zf + 0.0], color: '#cfe9ff' });
  for (let i = 0; i < 5; i++) p.esfera({ radio: 0.055, en: [1.38 + Math.cos(i * 1.3) * 0.04, Y + 0.17, zf + Math.sin(i * 1.3) * 0.04], color: '#2f9c3c', funde: i > 0 });
  p.cilindro({ radio: 0.1, alto: 0.12, lados: 10, en: [-1.45, Y + 0.025, zf + 0.0], color: '#cfe9ff' });
  for (let i = 0; i < 5; i++) p.esfera({ radio: 0.055, en: [-1.45 + Math.cos(i * 1.3) * 0.04, Y + 0.17, zf + Math.sin(i * 1.3) * 0.04], color: '#fff0c8', funde: i > 0 });
  // platos de tacos (tres platos de tres tacos)
  const taco = (x, y, z) => {
    p.esfera({ radio: 0.065, achata: 0.5, en: [x, y + 0.02, z], color: '#f0d27a' });
    p.esfera({ radio: 0.032, achata: 0.5, en: [x - 0.012, y + 0.05, z + 0.005], color: '#d84a1a', funde: true });
    p.esfera({ radio: 0.022, en: [x + 0.018, y + 0.058, z - 0.004], color: '#2fae3c', funde: true });
    p.esfera({ radio: 0.018, en: [x + 0.002, y + 0.062, z + 0.012], color: '#fff6e0', funde: true });
  };
  [[-0.58, zf + 0.2], [0.98, zf + 0.28], [1.25, zf + 0.04]].forEach(([x, z], j) => {
    p.cilindro({ radio: 0.145, radio2: 0.155, alto: 0.02, lados: 14, en: [x, Y + 0.025, z], color: j === 1 ? '#e0262b' : '#fff4de' });
    for (let i = 0; i < 3; i++) taco(x + (i - 1) * 0.085, Y + 0.05, z + (i === 1 ? 0.03 : -0.02));
  });
  // pila de tortillas con su paño de cuadros
  p.cilindro({ radio: 0.12, alto: 0.1, lados: 12, en: [-0.55, Y + 0.025, -0.1], color: '#f0d68a' });
  p.caja({ tam: [0.28, 0.025, 0.28], en: [-0.55, Y + 0.12, -0.1], color: '#d9261c', gira: [0, 20, 0] });
  // cuchillo de taquero y tabla
  p.caja({ tam: [0.4, 0.04, 0.26], en: [-0.2, Y + 0.025, -0.28], color: '#c79a66' });
  p.caja({ tam: [0.2, 0.012, 0.03], en: [-0.2, Y + 0.075, -0.28], color: '#cfd3dc', funde: true });
  return p.fin();
});

registrar('taqueria_letrero', {
  mundo: 'actual',
  desc: 'Letrero grande de puesto (2,7 x 0,95 m) con su marco y dos soportes: texto en una cara que no recibe luz. Mira a +Z; el origen es el pie de los soportes.',
  op: { texto: 'TACOS', ancho: 2.7, alto: 0.95, fondo: '#d9261c', colorTexto: '#ffe14a', marco: '#f6c32c', soporte: 0.6 },
}, (o) => {
  const p = new Pieza('taqueria_letrero');
  for (const s of [-1, 1]) p.caja({ tam: [0.06, o.soporte + 0.1, 0.06], en: [s * (o.ancho / 2 - 0.2), 0, -0.04], color: '#d8d8e0' });
  p.caja({ tam: [o.ancho + 0.2, o.alto + 0.2, 0.1], en: [0, o.soporte, -0.06], color: o.marco });
  p.cartel({ tam: [o.ancho, o.alto], texto: o.texto, fondo: o.fondo, colorTexto: o.colorTexto, en: [0, o.soporte + o.alto / 2 + 0.1, 0.0] });
  for (let i = 0; i < 9; i++) p.esfera({ radio: 0.04, en: [-o.ancho / 2 - 0.02 + (i * (o.ancho + 0.04)) / 8, o.soporte + o.alto + 0.24, 0.02], emite: '#fff2b0', fuerza: 2, tinta: false, sombra: false });
  return p.fin();
});
