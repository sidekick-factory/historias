// Fachada de un club nocturno de Las Vegas: muro violeta, puerta doble con marco de neón rosa, toldo a rayas rosa y crema
// con volante, gran rótulo de neón «GROUP CALL» con bombillas, dos paneles de ecualizador y tubos azules en las esquinas.
// Frente en z = 0 (el muro se hunde hacia −Z), centrada en x = 0, base en y = 0. El toldo sale hasta z ≈ 2,8.
// Luces propias: rosa bajo el rótulo, azul a la izquierda y cálida junto a la puerta (3 de las 10 del plató).
import { Pieza, tex, hacer, registrar } from '../motor/src/motor.js';
import './club-neon.js';

registrar('club_fachada', {
  mundo: 'actual',
  desc: 'Fachada de club nocturno 9 × 6,4 m con puerta, toldo (sale 2,8 m), rótulo de neón y paneles. Frente en z=0. `texto` rotula el neón grande.',
  op: { ancho: 9, alto: 6.2, texto: 'GROUP CALL', muro: '#7a45c8', luces: true },
}, (o) => {
  const p = new Pieza('club_fachada', { tinta: 'edificio' });
  const W = o.ancho, A = o.alto, D = 1.2;
  const ROSA = '#ff2fa8', AZUL = '#3fb8ff';
  // muro con hueco de puerta y zócalo
  p.muro({ tam: [W, A, D], en: [0, 0, -D / 2], huecos: [{ x: 0, y: 0, ancho: 1.8, alto: 2.6, arco: false }], textura: tex.enlucido({ color: o.muro, metros: 3, semilla: 3 }) });
  p.caja({ tam: [W + 0.1, 0.22, D + 0.1], en: [0, A, -D / 2], color: '#2a1550' });                     // cornisa
  p.caja({ tam: [W + 0.06, 0.12, 0.3], en: [0, A + 0.22, -0.2], color: '#3a1d70' });
  p.caja({ tam: [W + 0.04, 0.5, 0.06], en: [0, 0, 0.02], color: '#3d2a6e', funde: false });           // zócalo
  p.caja({ tam: [1.8, 2.6, 0.5], en: [0, 0, -0.9], color: '#0c0618' });                                // fondo oscuro del hueco
  // puerta doble negra con asas doradas y ojos de buey
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.86, 2.5, 0.07], en: [s * 0.44, 0, -0.1], color: '#1c0f34' });
    p.cilindro({ radio: 0.17, alto: 0.03, en: [s * 0.44, 1.7, -0.05], gira: [90, 0, 0], centro: true, lados: 16, color: '#e3b33d' });
    p.cilindro({ radio: 0.12, alto: 0.03, en: [s * 0.44, 1.7, -0.03], gira: [90, 0, 0], centro: true, lados: 16, emite: '#ff7ad9', fuerza: 0.9, tinta: false });
    p.cilindro({ radio: 0.022, alto: 0.7, en: [s * 0.09, 0.9, 0.0], lados: 8, color: '#f2c230' });
  }
  // marco de neón de la puerta
  const rz = 0.05;
  p.tubo({ puntos: [[-0.93, 0, rz], [-0.93, 2.66, rz], [0.93, 2.66, rz], [0.93, 0.0, rz]], curva: false, radio: 0.028, lados: 6, emite: ROSA, fuerza: 2.5, tinta: false });
  // rótulo grande
  p.pon(hacer('club_neon', { texto: o.texto, ancho: 4.9, alto: 1.35, color: ROSA, color2: '#fff0fa', bombillas: true, fuerza: 2.0 }), { en: [0, 3.85, 0.09] });
  // dos letreros pequeños a los lados
  p.pon(hacer('club_neon', { texto: 'VIP', ancho: 1.1, alto: 0.6, color: AZUL, color2: '#e6f7ff' }), { en: [-3.2, 3.9, 0.09] });
  p.pon(hacer('club_neon', { texto: 'LIVE', ancho: 1.1, alto: 0.6, color: '#b6ff3b', color2: '#f6ffe0' }), { en: [3.2, 3.9, 0.09] });
  // paneles de ecualizador a los lados de la puerta
  for (const s of [-1, 1]) {
    p.caja({ tam: [1.7, 1.2, 0.08], en: [s * 2.8, 1.0, 0.0], color: '#1a0e34' });
    p.pantalla({ tam: [1.56, 1.06], en: [s * 2.8, 1.6, 0.045], tipo: 'barras', acento: s < 0 ? '#ff5bd6' : '#4fd8ff', fondo: '#140a2c', fuerza: 1.5, semilla: s < 0 ? 3 : 7 });
  }
  // tubos verticales azules en las esquinas y banda rosa bajo la cornisa
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * (W / 2 - 0.2), 0.3, 0.05], [s * (W / 2 - 0.2), A - 0.35, 0.05]], curva: false, radio: 0.04, lados: 6, emite: AZUL, fuerza: 2.3, tinta: false });
  p.tubo({ puntos: [[-W / 2 + 0.2, A - 0.35, 0.05], [W / 2 - 0.2, A - 0.35, 0.05]], curva: false, radio: 0.03, lados: 6, emite: ROSA, fuerza: 2.3, tinta: false });
  // apliques cálidos junto a la puerta
  for (const s of [-1, 1]) { p.caja({ tam: [0.1, 0.24, 0.12], en: [s * 1.25, 2.4, 0.0], color: '#2a2d3a' }); p.esfera({ radio: 0.09, en: [s * 1.25, 2.68, 0.12], lados: 8, emite: '#ffd27a', fuerza: 2.3, tinta: false }); }
  // toldo: franjas rosa y crema inclinadas, volante en picos y dos postes
  const NF = 9, SW = 0.4, x0 = -(NF * SW) / 2 + SW / 2, ang = 11, LZ = 2.9, YC = 3.04;
  for (let i = 0; i < NF; i++) {
    const c = i % 2 ? '#fff0f8' : '#ff2f9a';
    p.caja({ tam: [SW, 0.07, LZ], en: [x0 + i * SW, YC, 1.4], gira: [ang, 0, 0], centro: true, color: c });
    const ez = 1.4 + (LZ / 2) * Math.cos((ang * Math.PI) / 180), ey = YC - (LZ / 2) * Math.sin((ang * Math.PI) / 180);
    p.extrusion({ forma: [[-SW / 2, 0], [SW / 2, 0], [0, -0.26]], fondo: 0.04, color: c, en: [x0 + i * SW, ey, ez] });
  }
  for (const s of [-1, 1]) p.cilindro({ radio: 0.035, alto: 2.52, en: [s * 1.72, 0, 2.72], lados: 8, color: '#e3b33d' });
  // luces
  if (o.luces) {
    p.luz({ en: [0, 4.6, 2.4], color: '#ff55b8', fuerza: 2.4, alcance: 10 });
    p.luz({ en: [-3.4, 1.6, 2.0], color: '#4aa8ff', fuerza: 1.8, alcance: 7 });
    p.luz({ en: [0.3, 2.3, 1.6], color: '#ffc880', fuerza: 1.4, alcance: 4.5 });
  }
  return p.fin();
});
