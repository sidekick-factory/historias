import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Facultad de ladrillo: dos alas de 3 plantas, cuerpo central con pórtico de 4 columnas, cartel de pared enorme y frontón.
// Origen: centro de la fachada de las alas (z = 0, mira a +Z). El pórtico sale a z = 2,4 y los peldaños llegan a z = 3,3.
registrar('campus_facultad', {
  mundo: 'comun',
  desc: 'Facultad de ladrillo con pórtico, escalinata y cartel de pared (24 m de ancho, 13 m de alto). Fachada en z = 0; peldaños hasta z = 3,3.',
  op: { texto: 'BUSINESS SCHOOL', ladrillo: '#c4552f', piedra: '#efe4cc', ancho: 26 },
}, (o) => {
  const p = new Pieza('campus_facultad', { tinta: 'edificio' });
  const L = tex.ladrillo({ color: o.ladrillo, metros: 2.2 });
  const W = o.ancho, P = 0.8, H = 10.2;
  // cuerpo y alas
  p.caja({ tam: [W, H, 6], en: [0, 0, -6], textura: L });
  p.caja({ tam: [W + 0.3, 0.5, 6.3], en: [0, H, -6.15], color: o.piedra });             // cornisa de las alas
  p.caja({ tam: [W + 0.3, P, 0.2], en: [0, 0, 0.1], color: '#d8cdb3' });                 // zócalo
  // cuerpo central (sobresale 0,8)
  p.caja({ tam: [12, 12.2, 1.0], en: [0, 0, 0.5], textura: L });
  p.caja({ tam: [12.4, 0.5, 1.3], en: [0, 12.2, 0.55], color: o.piedra });
  p.caja({ tam: [12.2, P, 1.1], en: [0, 0, 0.62], color: '#d8cdb3' });
  // frontón
  p.extrusion({ forma: [[-6.4, 0], [6.4, 0], [0, 2.3]], fondo: 1.3, en: [0, 12.7, 0.55], color: o.piedra });
  p.cilindro({ radio: 0.5, alto: 0.2, lados: 16, gira: [90, 0, 0], centro: true, en: [0, 13.6, 1.27], color: '#f2c230' });
  // ventanas de las alas (3 plantas)
  const vent = (x, y, ancho = 1.3, alto = 2.0) => {
    p.caja({ tam: [ancho + 0.3, alto + 0.3, 0.14], en: [x, y - 0.15, 0.05], color: o.piedra });
    p.caja({ tam: [ancho, alto, 0.1], en: [x, y, 0.1], color: '#6fb6ee', funde: true });
    p.caja({ tam: [0.07, alto, 0.06], en: [x, y, 0.16], color: '#f5f0e2', funde: true });
    p.caja({ tam: [ancho, 0.07, 0.06], en: [x, y + alto * 0.55, 0.16], color: '#f5f0e2', funde: true });
  };
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const y of [1.3, 4.5, 7.7]) vent(s * (7.8 + i * 1.85), y);
  // plantas altas del cuerpo central
  for (const x of [-3.9, -1.3, 1.3, 3.9]) { vent(x, 8.0 + 0.3, 1.25, 2.1); }
  vent(-4.6, 4.9, 1.3, 1.9); vent(4.6, 4.9, 1.3, 1.9);
  // cartel de pared bajo la cornisa, sobre el pórtico
  p.cartel({ tam: [10.4, 1.7], texto: o.texto, fondo: '#12306b', colorTexto: '#ffd23f', borde: '#efe4cc', en: [0, 6.25, 1.07] });
  // pórtico: columnas, entablamento, suelo y peldaños
  p.caja({ tam: [9.4, 0.35, 2.5], en: [0, 4.35, 1.2], color: o.piedra });
  p.caja({ tam: [9.0, 0.3, 2.4], en: [0, 4.7, 1.2], color: '#d8cdb3' });
  for (const x of [-4.0, -1.9, 1.9, 4.0]) {
    p.caja({ tam: [0.8, 0.22, 0.8], en: [x, P, 2.0], color: o.piedra });
    p.cilindro({ radio: 0.3, alto: 3.35, lados: 14, en: [x, P + 0.22, 2.0], color: '#f6eedb' });
    p.caja({ tam: [0.8, 0.22, 0.8], en: [x, 4.13, 2.0], color: o.piedra });
  }
  p.caja({ tam: [9.2, P, 2.2], en: [0, 0, 1.3], color: '#cfc4aa' });
  for (let i = 0; i < 3; i++) p.caja({ tam: [8.2 - i * 0.3, P * (2 - i) / 3, 0.3], en: [0, 0, 2.4 + 0.3 * (i + 0.5) + (i === 0 ? 0.1 : 0)], color: i % 2 ? '#d8cdb3' : '#e2d8be' });
  // puerta doble con cristal
  p.caja({ tam: [3.2, 3.5, 0.15], en: [0, P, 1.02], color: '#5b3a22' });
  for (const s of [-1, 1]) {
    p.caja({ tam: [1.4, 3.1, 0.08], en: [s * 0.76, P + 0.05, 1.1], color: '#7a4a28' });
    p.caja({ tam: [1.0, 2.0, 0.06], en: [s * 0.76, P + 0.7, 1.16], color: '#8fd0f5', funde: true });
    p.cilindro({ radio: 0.05, alto: 0.5, lados: 6, en: [s * 0.12, P + 1.2, 1.2], color: '#f2c230', funde: true });
  }
  // ventanas de planta baja a los lados de la puerta, bajo el pórtico
  for (const x of [-3.0, 3.0]) { p.caja({ tam: [1.2, 2.4, 0.08], en: [x, P + 0.4, 1.02], color: '#6fb6ee' }); }
  // farolillos del pórtico
  for (const x of [-0.95, 0.95]) p.caja({ tam: [0.3, 0.3, 0.3], en: [x, 4.0, 1.3], emite: '#fff2c0', fuerza: 1.6, sombra: false });
  return p.fin();
});
