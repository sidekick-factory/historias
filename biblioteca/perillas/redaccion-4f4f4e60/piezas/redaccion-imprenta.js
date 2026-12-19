// Prensa de imprenta de 1849: bastidor de hierro negro con tornillo, palanca y rodillo, sobre su bancada de madera, con
// la pila de periódicos al lado y una hoja recién impresa. ~1,7 m de alto. Mira a +Z. partes: palanca (gira en Y), platina
// (baja y sube), hoja. La palanca y la platina se mueven solas (anima) como si alguien tirase de la prensa.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { paginaTex } from './redaccion-papel.js';

registrar('redaccion_imprenta', { mundo: 'comun', desc: 'Prensa de imprenta de hierro con palanca, rodillo y pila de periódicos (1,7 m).', op: { hierro: '#2b2b38', madera: '#8a5a33', pila: true, anda: true } }, (o) => {
  const p = new Pieza('redaccion_imprenta');
  const mad = tex.madera({ color: o.madera });
  const fe = o.hierro;
  // bancada: patas, tablero y la forma tipográfica con tinta
  for (const [x, z] of [[-0.46, -0.3], [0.46, -0.3], [-0.46, 0.3], [0.46, 0.3]]) p.caja({ tam: [0.1, 0.8, 0.1], en: [x, 0, z], textura: mad });
  p.caja({ tam: [1.1, 0.12, 0.8], en: [0, 0.78, 0], textura: mad });
  p.caja({ tam: [0.9, 0.06, 0.06], en: [0, 0.25, 0.3], textura: mad });
  p.caja({ tam: [0.9, 0.06, 0.06], en: [0, 0.25, -0.3], textura: mad });
  p.caja({ tam: [0.6, 0.05, 0.52], en: [0, 0.9, -0.04], color: '#6c6c7c' });
  p.caja({ tam: [0.5, 0.02, 0.42], en: [0, 0.95, -0.04], color: '#14141c' });
  // bastidor de hierro: dos montantes, travesaño superior y zapata
  p.caja({ tam: [0.14, 0.82, 0.2], en: [-0.42, 0.9, -0.3], color: fe });
  p.caja({ tam: [0.14, 0.82, 0.2], en: [0.42, 0.9, -0.3], color: fe });
  p.caja({ tam: [1.0, 0.18, 0.24], en: [0, 1.5, -0.3], color: fe });
  p.caja({ tam: [1.0, 0.1, 0.24], en: [0, 0.9, -0.3], color: fe });
  p.caja({ tam: [0.9, 0.04, 0.04], en: [0, 1.62, -0.17], color: '#c9962f' });            // filete dorado
  p.cilindro({ radio: 0.07, alto: 0.3, en: [0, 1.62, -0.3], color: fe });             // cuello del tornillo
  // platina (la placa que baja) y tornillo
  const pl = p.parte('platina', { en: [0, 1.28, -0.12] });
  pl.caja({ tam: [0.62, 0.07, 0.56], centro: true, en: [0, 0, 0], color: '#4a4a5c' });
  pl.cilindro({ radio: 0.045, alto: 0.4, en: [0, 0.03, -0.18], color: '#8f8fa0' });
  // palanca: barra larga con empuñadura y bola
  const pa = p.parte('palanca', { en: [0, 1.78, -0.3] });
  pa.cilindro({ radio: 0.07, alto: 0.12, color: fe });
  pa.caja({ tam: [1.05, 0.05, 0.05], centro: true, en: [0.5, 0.05, 0], color: '#a3a3b8' });
  pa.esfera({ radio: 0.075, en: [1.05, 0.05, 0], color: '#c0392b', lados: 12 });
  pa.caja({ tam: [0.05, 0.26, 0.05], centro: true, en: [1.03, -0.1, 0], color: '#6e4a2c' });
  // rodillo de entintar sobre su mesita, a la izquierda
  p.caja({ tam: [0.6, 0.04, 0.36], en: [-1.0, 0.7, 0.05], textura: mad });
  for (const [x, z] of [[-1.27, -0.1], [-0.73, -0.1], [-1.27, 0.2], [-0.73, 0.2]]) p.caja({ tam: [0.05, 0.7, 0.05], en: [x, 0, z], textura: mad });
  p.caja({ tam: [0.44, 0.015, 0.26], en: [-1.0, 0.74, 0.05], color: '#14141c' });
  p.cilindro({ radio: 0.055, alto: 0.4, centro: true, gira: [0, 0, 90], en: [-1.0, 0.8, 0.05], color: '#1d1d2a', lados: 14 });
  p.caja({ tam: [0.04, 0.03, 0.04], centro: true, en: [-1.24, 0.8, 0.05], color: '#6e4a2c' });
  p.caja({ tam: [0.04, 0.03, 0.04], centro: true, en: [-0.76, 0.8, 0.05], color: '#6e4a2c' });
  // hoja recién impresa que asoma de la bancada
  const ho = p.parte('hoja', { en: [0.04, 0.965, 0.34] });
  ho.plano({ tam: [0.46, 0.6], suelo: true, en: [0, 0, 0], textura: paginaTex(3), dobleCara: true, letrero: true, sombra: false, gira: [0, -8, 0] });
  // pila de periódicos al lado (derecha) y algunos sueltos
  if (o.pila) {
    const pila = [[0, 0.46, 0.38, 0], [0, 0.36, 0.38, 5], [0, 0.3, 0.37, -3]];
    let y = 0.02;
    [[0.44, 0.16, 1], [0.42, 0.14, 4], [0.44, 0.15, 2], [0.42, 0.14, 5], [0.4, 0.12, 3]].forEach(([w, h, s], i) => {
      p.caja({ tam: [w * 1.25, h, w * 0.95], en: [1.0 + (i % 2 ? 0.02 : -0.02), y, 0.05], gira: [0, [4, -5, 7, -3, 9][i], 0], color: i % 2 ? '#e9dcb4' : '#f1e6c4', textura: undefined });
      y += h;
    });
    // lomo impreso en la cara de arriba
    p.plano({ tam: [0.5, 0.4], suelo: true, en: [1.01, y + 0.012, 0.05], gira: [0, 9, 0], textura: paginaTex(5), dobleCara: false, letrero: true, sombra: false });
    p.cilindro({ radio: 0.012, alto: 0.4, centro: true, gira: [90, 0, 0], en: [1.0, 0.45, 0.08], color: '#c0392b', lados: 6 });
  }
  if (o.anda) p.anima((t, g) => {
    const k = 0.5 + 0.5 * Math.sin(t * 1.4);
    g.userData.partes.palanca.rotation.y = -k * 1.2;
    g.userData.partes.platina.position.y = 1.28 - Math.max(0, k - 0.3) * 0.2;
  });
  return p.fin();
});
