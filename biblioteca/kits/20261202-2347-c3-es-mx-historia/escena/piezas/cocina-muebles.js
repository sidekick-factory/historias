// Plató «cocina»: muebles altos y cacharros de una cocina de hoy. Todas miran a +Z; las de pared llevan la trasera en z = 0.
//   cocina_alacena (muebles altos, base en y = 0), cocina_campana, cocina_azulejo (franja de azulejos, base en y = 0),
//   cocina_microondas, cocina_hervidor, cocina_tostador, cocina_tarros, cocina_jabon, cocina_utensilios (barra de pared:
//   origen = la barra), cocina_frutero, cocina_tabla, cocina_trapeador (cubo y trapeador), cocina_basura.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

const CROMO = '#dfe8f2';

registrar('cocina_alacena', { mundo: 'comun', desc: 'Muebles altos de cocina (largo × 0,7 × 0,34), trasera en z = 0, base en y = 0.', op: { largo: 1.8, alto: 0.7, fondo: 0.34, color: '#e2574c', modulo: 0.45, tirador: CROMO } }, (o) => {
  const p = new Pieza('cocina_alacena');
  const L = o.largo, H = o.alto, D = o.fondo;
  p.caja({ tam: [L, H, D - 0.02], en: [0, 0, (D - 0.02) / 2], color: o.color });
  p.caja({ tam: [L + 0.04, 0.04, D + 0.02], en: [0, H, (D + 0.02) / 2], color: '#f2ede2' });
  const n = Math.max(1, Math.round(L / o.modulo)), w = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + w * (i + 0.5);
    p.caja({ tam: [w - 0.03, H - 0.05, 0.02], en: [x, 0.025, D - 0.01], color: o.color });
    p.caja({ tam: [w - 0.12, H - 0.16, 0.004], en: [x, 0.08, D + 0.002], color: '#f07a62', funde: true, tinta: false });
    p.caja({ tam: [0.022, 0.14, 0.03], en: [x + (i % 2 ? -1 : 1) * (w / 2 - 0.06), 0.06, D + 0.015], color: o.tirador, funde: true });
  }
  // tira de luz bajo el mueble
  p.caja({ tam: [L - 0.1, 0.012, 0.03], en: [0, -0.012, D - 0.06], color: '#fff3cf', emite: '#ffe7a8', fuerza: 1.6, tinta: false, sombra: false });
  return p.fin();
});

registrar('cocina_campana', { mundo: 'comun', desc: 'Campana extractora de acero (0,8 m), trasera en z = 0, base en y = 0; con su luz encendida.', op: { ancho: 0.8, color: '#c9d2de' } }, (o) => {
  const p = new Pieza('cocina_campana');
  const W = o.ancho;
  p.caja({ tam: [W, 0.12, 0.5], en: [0, 0, 0.25], color: o.color });
  p.caja({ tam: [W * 0.72, 0.16, 0.4], en: [0, 0.12, 0.2], color: o.color, funde: true });
  p.caja({ tam: [0.28, 0.9, 0.24], en: [0, 0.4, 0.12], color: o.color });
  p.caja({ tam: [W - 0.2, 0.01, 0.3], en: [0, -0.008, 0.25], color: '#fff6d8', emite: '#ffe7a8', fuerza: 1.5, tinta: false, sombra: false });
  return p.fin();
});

registrar('cocina_azulejo', { mundo: 'comun', desc: 'Franja de azulejos de pared (ancho × alto), trasera en z = 0, base en y = 0.', op: { ancho: 2, alto: 0.6, color: '#fffaf0', color2: '#ffd84a' } }, (o) => {
  const p = new Pieza('cocina_azulejo', { tinta: 'suelo' });
  p.caja({ tam: [o.ancho, o.alto, 0.012], en: [0, 0, 0.006], textura: tex.baldosa({ color: o.color, color2: o.color2, junta: '#b9b1a4', metros: 0.6 }), sombra: false });
  return p.fin();
});

registrar('cocina_microondas', { mundo: 'comun', desc: 'Microondas de 0,52 m con reloj verde que emite. Mira a +Z.', op: { color: '#f4f4f0' } }, (o) => {
  const p = new Pieza('cocina_microondas');
  p.caja({ tam: [0.52, 0.3, 0.38], en: [0, 0.01, 0], color: o.color });
  p.caja({ tam: [0.34, 0.22, 0.01], en: [-0.07, 0.05, 0.19], color: '#2a3140', funde: true });
  p.caja({ tam: [0.26, 0.15, 0.004], en: [-0.07, 0.085, 0.196], color: '#4d5a72', funde: true, tinta: false });
  p.caja({ tam: [0.09, 0.035, 0.006], en: [0.18, 0.24, 0.19], color: '#123', emite: '#49ffa1', fuerza: 1.6, funde: true, tinta: false });
  for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.018, alto: 0.015, gira: [90, 0, 0], centro: true, en: [0.18, 0.17 - i * 0.05, 0.195], color: '#8a93a6', lados: 8, funde: true });
  return p.fin();
});

registrar('cocina_hervidor', { mundo: 'comun', desc: 'Hervidor de agua rojo (0,28 m) con asa y pitorro.', op: { color: '#ff5a4e' } }, (o) => {
  const p = new Pieza('cocina_hervidor');
  p.torno({ perfil: [[0, 0], [0.1, 0], [0.11, 0.06], [0.1, 0.16], [0.06, 0.2], [0, 0.21]], lados: 16, en: [0, 0, 0], color: o.color });
  p.esfera({ radio: 0.025, en: [0, 0.215, 0], color: '#2c2f3c' });
  p.tubo({ puntos: [[-0.07, 0.17, 0], [0, 0.29, 0], [0.07, 0.17, 0]], radio: 0.015, color: '#2c2f3c', lados: 6 });
  p.cilindro({ radio: 0.02, radio2: 0.012, alto: 0.1, gira: [0, 0, -55], en: [0.09, 0.06, 0], color: o.color, lados: 8 });
  return p.fin();
});

registrar('cocina_tostador', { mundo: 'comun', desc: 'Tostador azul cielo con dos panes asomando (0,3 m).', op: { color: '#5ab8ff' } }, (o) => {
  const p = new Pieza('cocina_tostador');
  p.caja({ tam: [0.3, 0.18, 0.18], en: [0, 0, 0], color: o.color });
  for (const x of [-0.06, 0.06]) p.caja({ tam: [0.1, 0.05, 0.11], en: [x, 0.16, 0], color: '#e8b25e' });
  p.caja({ tam: [0.025, 0.05, 0.03], en: [0.16, 0.09, 0], color: '#2c2f3c', funde: true });
  return p.fin();
});

registrar('cocina_tarros', { mundo: 'comun', desc: 'Tres tarros de cocina con tapa de madera y una botella de aceite.', op: { colores: ['#ffd23f', '#ff7bb0', '#7be0a0'] } }, (o) => {
  const p = new Pieza('cocina_tarros');
  [0.26, 0.21, 0.16].forEach((h, i) => {
    const x = -0.22 + i * 0.16;
    p.cilindro({ radio: 0.065, alto: h, en: [x, 0, 0], color: o.colores[i % o.colores.length], lados: 14 });
    p.cilindro({ radio: 0.07, alto: 0.035, en: [x, h, 0], color: '#a56c3a', lados: 14 });
  });
  p.torno({ perfil: [[0, 0], [0.045, 0], [0.045, 0.2], [0.018, 0.27], [0.018, 0.31], [0, 0.31]], lados: 12, en: [0.24, 0, 0.02], color: '#e8c23a' });
  return p.fin();
});

registrar('cocina_jabon', { mundo: 'comun', desc: 'Botella de jabón de trastes verde limón con su tapón (0,25 m) y una esponja.', op: { color: '#b7f03c' } }, (o) => {
  const p = new Pieza('cocina_jabon');
  p.caja({ tam: [0.1, 0.19, 0.06], en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.018, radio2: 0.01, alto: 0.06, en: [0, 0.19, 0], color: '#f4f4f0', lados: 8 });
  p.caja({ tam: [0.07, 0.04, 0.05], en: [0.1, 0, 0.02], color: '#ffd23f' });
  p.caja({ tam: [0.07, 0.015, 0.05], en: [0.1, 0.04, 0.02], color: '#3fae5a', funde: true });
  return p.fin();
});

registrar('cocina_utensilios', { mundo: 'comun', desc: 'Barra de pared con cucharón, espátula, batidor y sartén colgados. Origen = la barra; trasera en z = 0.', op: { largo: 0.8 } }, (o) => {
  const p = new Pieza('cocina_utensilios');
  p.cilindro({ radio: 0.012, alto: o.largo, gira: [0, 0, 90], centro: true, en: [0, 0, 0.05], color: CROMO, lados: 8 });
  const x0 = -o.largo / 2 + 0.1;
  // cucharón
  p.cilindro({ radio: 0.01, alto: 0.3, en: [x0, -0.33, 0.06], color: '#3a3e50', lados: 6 });
  p.esfera({ radio: 0.05, media: true, gira: [180, 0, 0], en: [x0, -0.33, 0.06], color: '#3a3e50' });
  // espátula
  p.cilindro({ radio: 0.01, alto: 0.24, en: [x0 + 0.16, -0.27, 0.06], color: '#e85a5a', lados: 6 });
  p.caja({ tam: [0.08, 0.1, 0.01], en: [x0 + 0.16, -0.37, 0.06], color: '#e85a5a' });
  // batidor
  p.cilindro({ radio: 0.012, alto: 0.12, en: [x0 + 0.32, -0.15, 0.06], color: '#3a3e50', lados: 6 });
  p.esfera({ radio: 0.05, achata: 1.8, en: [x0 + 0.32, -0.2, 0.06], color: CROMO });
  // sartén colgada
  p.cilindro({ radio: 0.012, alto: 0.2, en: [x0 + 0.55, -0.2, 0.05], color: '#2c2f3c', lados: 6 });
  p.cilindro({ radio: 0.13, alto: 0.03, gira: [90, 0, 0], centro: true, en: [x0 + 0.55, -0.32, 0.05], color: '#2c2f3c', lados: 18 });
  return p.fin();
});

registrar('cocina_frutero', { mundo: 'comun', desc: 'Frutero con manzanas, naranjas y plátanos (0,36 m).', op: { color: '#3d7fd9' } }, (o) => {
  const p = new Pieza('cocina_frutero');
  p.cilindro({ radio: 0.12, radio2: 0.18, alto: 0.09, en: [0, 0, 0], color: o.color, lados: 16 });
  const f = [[-0.07, 0, '#e23b3b'], [0.07, 0.02, '#ff9a1c'], [0, -0.07, '#ff9a1c'], [0.01, 0.07, '#6fcf3c'], [0, 0, '#e23b3b']];
  f.forEach(([x, z, c], i) => p.esfera({ radio: 0.06, en: [x, i === 4 ? 0.18 : 0.12, z], color: c, lados: 12 }));
  p.tubo({ puntos: [[-0.12, 0.14, 0.04], [-0.02, 0.2, 0.08], [0.11, 0.16, 0.05]], radio: 0.025, color: '#ffd23f', lados: 7 });
  return p.fin();
});

registrar('cocina_tabla', { mundo: 'comun', desc: 'Tabla de cortar de madera apoyada en la pared con un cuchillo (0,45 m).', op: {} }, () => {
  const p = new Pieza('cocina_tabla');
  p.caja({ tam: [0.32, 0.45, 0.025], en: [0, 0, 0.05], gira: [-12, 0, 0], color: '#c98a45' });
  p.cilindro({ radio: 0.03, alto: 0.03, gira: [-102, 0, 0], centro: true, en: [0, 0.38, 0.0], color: '#7a4a25', funde: true });
  return p.fin();
});

registrar('cocina_trapeador', { mundo: 'comun', desc: 'Cubo amarillo de fregar con agua jabonosa y un trapeador apoyado (1,3 m).', op: { color: '#ffcc1f' } }, (o) => {
  const p = new Pieza('cocina_trapeador');
  p.cilindro({ radio: 0.17, radio2: 0.21, alto: 0.32, en: [0, 0, 0], color: o.color, lados: 16 });
  p.cilindro({ radio: 0.19, alto: 0.01, en: [0, 0.29, 0], color: '#d8f2ff', funde: true, tinta: false });
  for (let i = 0; i < 5; i++) p.esfera({ radio: 0.04 + (i % 2) * 0.02, en: [-0.1 + i * 0.05, 0.31, (i % 3 - 1) * 0.06], color: '#ffffff', lados: 10 });
  p.cilindro({ radio: 0.016, alto: 1.3, gira: [0, 0, -14], en: [0.06, 0.05, 0.05], color: '#3d7fd9', lados: 8 });
  for (let i = 0; i < 7; i++) p.cilindro({ radio: 0.022, alto: 0.2, gira: [0, 0, -14 + (i - 3) * 9], en: [0.06 + (i - 3) * 0.02, 0.06, 0.05], color: '#f4efe0', lados: 6, funde: true });
  return p.fin();
});

registrar('cocina_basura', { mundo: 'comun', desc: 'Bote de basura de pedal verde (0,6 m).', op: { color: '#2fa866' } }, (o) => {
  const p = new Pieza('cocina_basura');
  p.cilindro({ radio: 0.17, radio2: 0.19, alto: 0.55, en: [0, 0, 0], color: o.color, lados: 16 });
  p.esfera({ radio: 0.19, achata: 0.3, media: true, en: [0, 0.55, 0], color: CROMO, lados: 16 });
  p.caja({ tam: [0.12, 0.03, 0.1], en: [0, 0, 0.2], color: '#3a3e50' });
  return p.fin();
});

registrar('cocina_bolsa', { mundo: 'comun', desc: 'Bolsa de papel del mandado con pan, apio y una botella de leche (0,6 m).', op: { color: '#d9a066' } }, (o) => {
  const p = new Pieza('cocina_bolsa');
  p.caja({ tam: [0.34, 0.4, 0.22], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.34, 0.03, 0.22], en: [0, 0.38, 0], color: '#c48a52', funde: true });
  p.cilindro({ radio: 0.05, alto: 0.4, gira: [0, 0, 18], en: [-0.08, 0.25, 0], color: '#e8b25e', lados: 10 });
  for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.018, alto: 0.3, gira: [0, 0, -12 + i * 8], en: [0.06 + i * 0.02, 0.28, 0.03], color: '#6fcf3c', lados: 6 });
  p.esfera({ radio: 0.07, en: [0.09, 0.62, 0.03], color: '#4caf3c', lados: 10 });
  p.torno({ perfil: [[0, 0], [0.055, 0], [0.055, 0.18], [0.03, 0.24], [0.03, 0.27], [0, 0.27]], lados: 12, en: [0.02, 0.3, -0.05], color: '#ffffff' });
  p.cilindro({ radio: 0.032, alto: 0.025, en: [0.02, 0.57, -0.05], color: '#3d7fd9', lados: 10 });
  return p.fin();
});
