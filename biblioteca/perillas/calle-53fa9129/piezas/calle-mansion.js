// La mansión de Ella: palacete parisino de 3 pisos (16 × 9 m; ~17 m hasta las chimeneas), piedra crema, mansarda de
// pizarra azul con buhardillas, cuerpo central adelantado con frontón, portal en arco con escalinata de 3 peldaños,
// faroles a los lados de la puerta y ventanas encendidas. `en` = centro de la base; la fachada mira a +Z.
//   ['calle-mansion', { en: [0, 0, -10], id: 'mansion' }]
// Con en [0, 0, -10]: fachada en z = -5.5, cuerpo central en z = -5.0, pie de la escalinata en z = -4.25 (umbral a 0,51 m).
// partes: puerta_izq y puerta_der (hojas del portal; bisagras en los cantos: rotation.y positiva abre la izquierda hacia
// dentro, negativa la derecha), faroles (los dos faroles de la puerta).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono, azar } = util;

registrar('calle-mansion', {
  mundo: 'comun',
  desc: 'Palacete parisino de 1890: 3 pisos de piedra crema, mansarda de pizarra azul, frontón, portal con escalinata y faroles. Mira a +Z.',
  op: { color: '#f2dcac', pizarra: '#4d6fc0', puerta: '#1f5a6e', encendidas: 0.55, luz: true, fuerza: 1.6, semilla: 7 },
}, (o) => {
  const p = new Pieza('calle-mansion', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = 16, D = 9, zf = D / 2, za = zf + 0.5, AC = 6.4; // AC: ancho del cuerpo central
  const ORO = '#f2c230', CRISTAL = '#3c5fae', LUZ = '#ffd27a';
  const yRdc = 0.5, yP1 = 4.7, yP2 = 8.6, yC = 12.0;
  const piedra = tex.sillares({ color: o.color, junta: tono(o.color, 0.8), filas: 5, columnas: 2, metros: 3, semilla: 2 });
  const almohadillado = tex.sillares({ color: tono(o.color, 0.97), junta: tono(o.color, 0.6), filas: 4, columnas: 1, metros: 2.1, semilla: 5 });
  const claro = tono(o.color, 1.1), zocalo = '#c4bcae';

  // zócalo, bajos almohadillados y pisos
  p.caja({ tam: [W, yRdc, D], color: zocalo });
  p.caja({ tam: [W, yP1 - yRdc, D], en: [0, yRdc, 0], textura: almohadillado });
  p.caja({ tam: [W, yC - yP1, D], en: [0, yP1, 0], textura: piedra });
  // cuerpo central adelantado
  p.caja({ tam: [AC, yRdc, za - zf + 0.02], en: [0, 0, zf + (za - zf) / 2 - 0.01], color: zocalo });
  p.caja({ tam: [AC, yP1 - yRdc, za - zf + 0.02], en: [0, yRdc, zf + (za - zf) / 2 - 0.01], textura: almohadillado });
  p.caja({ tam: [AC, yC - yP1, za - zf + 0.02], en: [0, yP1, zf + (za - zf) / 2 - 0.01], textura: piedra });
  for (const s of [-1, 1]) p.caja({ tam: [0.5, yC - yP1, 0.12], en: [s * (AC / 2 - 0.25), yP1, za + 0.05], color: claro }); // pilastras
  // impostas y cornisa
  p.caja({ tam: [W + 0.2, 0.3, D + 0.2], en: [0, yP1 - 0.15, 0], color: claro });
  p.caja({ tam: [AC + 0.2, 0.3, 0.3], en: [0, yP1 - 0.15, za], color: claro });
  p.caja({ tam: [W + 0.2, 0.18, D + 0.2], en: [0, yP2 - 0.1, 0], color: claro });
  p.caja({ tam: [AC + 0.2, 0.18, 0.3], en: [0, yP2 - 0.1, za], color: claro });
  p.caja({ tam: [W + 0.7, 0.5, D + 0.7], en: [0, yC, 0], color: claro });
  p.caja({ tam: [AC + 0.6, 0.5, 0.8], en: [0, yC, za], color: claro });
  // frontón del cuerpo central, con un óculo dorado
  p.tejado({ tam: [AC + 0.6, 1.9, 0.7], en: [0, yC + 0.5, za - 0.05], textura: piedra });
  p.cilindro({ radio: 0.42, alto: 0.12, lados: 20, en: [0, yC + 1.05, za + 0.32], gira: [90, 0, 0], color: ORO, emite: ORO, fuerza: 0.3 });

  // bahías: 3 en el cuerpo central (la de en medio es el portal) y 2 en cada ala
  const bahias = [[-6.6, zf], [-4.6, zf], [-2.1, za], [0, za], [2.1, za], [4.6, zf], [6.6, zf]];
  const ventana = (x, z, y0, ancho, alto, arco) => {
    p.caja({ tam: [ancho + 0.32, alto + 0.3, 0.1], en: [x, y0 - 0.15, z + 0.03], color: claro });
    const enc = r() < o.encendidas;
    p.caja({ tam: [ancho, alto, 0.1], en: [x, y0, z + 0.07], color: enc ? '#f2b84a' : CRISTAL, emite: enc ? LUZ : undefined, fuerza: 1.0 });
    p.caja({ tam: [0.07, alto, 0.04], en: [x, y0, z + 0.13], color: '#f6f1e6', funde: true });
    p.caja({ tam: [ancho, 0.07, 0.04], en: [x, y0 + alto * 0.62, z + 0.13], color: '#f6f1e6', funde: true });
    if (arco) p.cilindro({ radio: ancho / 2 + 0.16, alto: 0.12, lados: 16, arco: 180, en: [x, y0 + alto + 0.15, z + 0.03], gira: [90, 0, 90], color: claro });
  };
  for (const [x, z] of bahias) {
    if (x !== 0) ventana(x, z, yRdc + 0.55, 1.2, 2.55, true);
    ventana(x, z, yP1 + 0.45, 1.15, 2.6, false);
    ventana(x, z, yP2 + 0.45, 1.05, 2.0, false);
    // frontoncillo sobre las ventanas del piso noble
    p.tejado({ tam: [1.7, 0.45, 0.25], en: [x, yP1 + 3.25, z + 0.1], color: claro });
    // balconcillo de hierro en las alas del piso noble
    if (z === zf) {
      p.caja({ tam: [1.6, 0.14, 0.5], en: [x, yP1 + 0.3, z + 0.25], color: claro });
      p.caja({ tam: [1.6, 0.05, 0.05], en: [x, yP1 + 1.25, z + 0.48], color: '#22243a' });
      for (let k = 0; k <= 6; k++) p.caja({ tam: [0.035, 0.81, 0.035], en: [x - 0.8 + k * 0.2667, yP1 + 0.44, z + 0.48], color: '#22243a', funde: true });
    }
  }
  // balcón corrido del cuerpo central sobre ménsulas, con barandilla dorada
  p.caja({ tam: [AC - 0.2, 0.2, 0.9], en: [0, yP1 + 0.15, za + 0.45], color: claro });
  for (const x of [-2.8, -1, 1, 2.8]) p.caja({ tam: [0.25, 0.45, 0.6], en: [x, yP1 - 0.3, za + 0.3], color: claro });
  p.caja({ tam: [AC - 0.2, 0.06, 0.06], en: [0, yP1 + 1.3, za + 0.86], color: '#22243a' });
  for (let k = 0; k <= 24; k++) p.caja({ tam: [0.035, 0.95, 0.035], en: [-(AC - 0.2) / 2 + k * ((AC - 0.2) / 24), yP1 + 0.35, za + 0.86], color: '#22243a', funde: true });
  for (let k = 0; k < 6; k++) p.esfera({ radio: 0.09, en: [-(AC - 0.6) / 2 + k * ((AC - 0.6) / 5), yP1 + 0.85, za + 0.86], color: ORO });

  // portal en arco con la puerta de dos hojas
  const AP = 2.2, HP = 3.5, yu = 0.51;
  p.caja({ tam: [AP + 0.8, HP - AP / 2 + 0.1, 0.16], en: [-(AP + 0.8) / 2 + 0.2, yu, za + 0.04], color: claro, sombra: true });
  p.caja({ tam: [0.4, HP - AP / 2 + 0.1, 0.16], en: [-(AP / 2 + 0.2), yu, za + 0.06], color: claro });
  p.caja({ tam: [0.4, HP - AP / 2 + 0.1, 0.16], en: [AP / 2 + 0.2, yu, za + 0.06], color: claro, funde: true });
  p.cilindro({ radio: AP / 2 + 0.4, alto: 0.16, lados: 20, arco: 180, en: [0, yu + HP - AP / 2, za + 0.06], gira: [90, 0, 90], color: claro });
  p.cilindro({ radio: AP / 2, alto: 0.06, lados: 20, arco: 180, en: [0, yu + HP - AP / 2, za + 0.02], gira: [90, 0, 90], color: '#f2b84a', emite: LUZ, fuerza: 1.1 }); // montante encendido
  p.caja({ tam: [0.5, 0.6, 0.1], en: [0, yu + HP - 0.15, za + 0.16], color: claro }); // clave del arco
  const hoja = (nombre, s) => {
    const h = p.parte(nombre, { en: [s * AP / 2, yu, za + 0.05] });
    h.caja({ tam: [AP / 2, HP - AP / 2, 0.1], en: [-s * AP / 4, 0, 0], color: o.puerta });
    h.caja({ tam: [AP / 2 - 0.3, 1.0, 0.04], en: [-s * AP / 4, 0.3, 0.07], color: tono(o.puerta, 1.25), funde: true });
    h.caja({ tam: [AP / 2 - 0.3, 1.0, 0.04], en: [-s * AP / 4, 1.5, 0.07], color: tono(o.puerta, 1.25), funde: true });
    h.esfera({ radio: 0.07, en: [-s * (AP / 2 - 0.15), 1.25, 0.1], color: ORO });
  };
  hoja('puerta_izq', -1);
  hoja('puerta_der', 1);
  // escalinata de 3 peldaños (el último a ras del umbral)
  for (let i = 0; i < 3; i++) p.caja({ tam: [4.6 - i * 0.4, 0.17 * (i + 1), 0.75 - i * 0.25], en: [0, 0, za + (0.75 - i * 0.25) / 2], color: tono('#d8d0c2', 1 - i * 0.04) });
  // faroles a los lados de la puerta
  const fa = p.parte('faroles', { en: [0, 0, za] });
  for (const s of [-1, 1]) {
    fa.caja({ tam: [0.1, 0.5, 0.3], en: [s * 1.85, yu + 2.55, 0.15], color: '#22243a' });
    fa.caja({ tam: [0.36, 0.55, 0.36], en: [s * 1.85, yu + 2.75, 0.45], color: '#ffdf8a', emite: '#ffd27a', fuerza: 2.2, sombra: false });
    fa.cilindro({ radio: 0.28, radio2: 0.02, alto: 0.3, lados: 4, en: [s * 1.85, yu + 3.3, 0.45], gira: 45, color: '#22243a' });
    if (o.luz) fa.luz({ en: [s * 1.85, yu + 2.6, 0.9], color: '#ffc979', fuerza: o.fuerza, alcance: 7 });
  }

  // mansarda: pendiente delantera y trasera (los costados son piñones con chimenea)
  const hm = 3.6, yM = yC + 0.5;
  const pizarra = tex.tejas({ color: o.pizarra, junta: tono(o.pizarra, 0.45), metros: 1.1 });
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [D / 2 - 0.9, 2.7], [D / 2 - 2.8, hm], [-D / 2 + 2.8, hm], [-D / 2 + 0.9, 2.7]], fondo: W - 0.2, en: [0, yM, 0], gira: [0, 90, 0], textura: pizarra });
  p.caja({ tam: [W - 0.2, 0.18, 0.4], en: [0, yM + hm, 0], color: '#9aa8c4' });
  for (let k = 0; k < 15; k++) p.cilindro({ radio: 0.05, alto: 0.4, lados: 6, en: [-(W - 1) / 2 + k * ((W - 1) / 14), yM + hm + 0.18, 0], color: '#22243a', funde: k > 0 }); // crestería
  // pabellón central más alto sobre el frontón
  p.cilindro({ radio: 2.9, radio2: 0.9, alto: 3.4, lados: 4, en: [0, yM + 1.2, zf - 2.4], gira: 45, textura: pizarra });
  p.cilindro({ radio: 0.12, alto: 1.2, lados: 8, en: [0, yM + 4.6, zf - 2.4], color: ORO });
  p.esfera({ radio: 0.2, en: [0, yM + 5.8, zf - 2.4], color: ORO });
  // buhardillas en las alas
  for (const x of [-6.6, -4.6, 4.6, 6.6]) {
    p.caja({ tam: [1.1, 1.6, 1.1], en: [x, yM + 0.15, zf - 0.85], color: claro });
    const enc = r() < o.encendidas;
    p.caja({ tam: [0.7, 1.05, 0.1], en: [x, yM + 0.35, zf - 0.26], color: enc ? '#f2b84a' : CRISTAL, emite: enc ? LUZ : undefined, fuerza: 1.0 });
    p.cilindro({ radio: 0.62, alto: 1.1, lados: 12, arco: 180, en: [x, yM + 1.75, zf - 0.85], gira: [90, 0, 90], color: tono(o.pizarra, 0.85) });
  }
  // chimeneas
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.9, 5.4, 2.4], en: [s * (W / 2 - 0.45), yC, 0], color: tono(o.color, 0.93) });
    p.caja({ tam: [1.05, 0.2, 2.55], en: [s * (W / 2 - 0.45), yC + 5.4, 0], color: claro });
    for (let k = 0; k < 3; k++) p.cilindro({ radio: 0.14, alto: 0.6, lados: 8, en: [s * (W / 2 - 0.45), yC + 5.6, -0.7 + k * 0.7], color: '#c8603a' });
  }
  // jardineras con bolas de boj a los lados de la escalinata
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.9, 0.7, 0.9], en: [s * 3.0, 0, za + 0.55], color: zocalo });
    p.torno({ perfil: [[0.01, 0], [0.25, 0], [0.18, 0.15], [0.45, 0.45], [0.5, 0.55], [0.01, 0.55]], en: [s * 3.0, 0.7, za + 0.55], color: '#3a3f5a' });
    p.esfera({ radio: 0.55, en: [s * 3.0, 1.75, za + 0.55], color: '#3f9a3a' });
  }
  return p.fin();
});
