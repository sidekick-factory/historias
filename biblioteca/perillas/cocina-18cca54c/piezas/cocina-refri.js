// Plató «cocina»: refrigerador grande de 1,9 m (0,9 × 0,75 m de planta), crema con tiradores cromados.
// Origen = centro de la base; el frente (puertas) mira a +Z. Encima lleva una cesta con pan y una caja de cereales.
//   ['cocina_refri', { en, id: 'refri', color: '#f4e1ad' }]
//   partes.puerta_alta (congelador) y partes.puerta_baja: bisagra a la izquierda; rotation.y negativa las abre hacia +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_refri', { mundo: 'comun', desc: 'Refrigerador crema de 1,9 m con tiradores cromados, imanes y dibujo en la puerta (partes puerta_alta / puerta_baja, bisagra a la izquierda). Mira a +Z.', op: { ancho: 0.9, alto: 1.9, fondo: 0.75, color: '#f4e1ad', cromo: '#dfe8f2' } }, (o) => {
  const p = new Pieza('cocina_refri');
  const W = o.ancho, H = o.alto, D = o.fondo, crema = o.color;
  // zócalo con rejilla y patas
  p.caja({ tam: [W - 0.06, 0.09, D - 0.08], en: [0, 0, -0.02], color: '#4a4a60' });
  for (let i = 0; i < 5; i++) p.caja({ tam: [W - 0.2, 0.012, 0.01], en: [0, 0.018 + i * 0.014, D / 2 - 0.055], color: '#2b2b3a', funde: true, tinta: false });
  // cuerpo (un poco más estrecho arriba para que el canto se lea redondeado)
  p.caja({ tam: [W, H - 0.13, D - 0.06], en: [0, 0.09, -0.03], color: crema });
  p.caja({ tam: [W - 0.04, 0.04, D - 0.1], en: [0, H - 0.04, -0.03], color: crema, funde: true });
  const zf = D / 2 - 0.06; // cara de delante del cuerpo (las puertas, pegadas)
  // puertas (partes): bisagra en el canto izquierdo
  const puerta = (nombre, y0, alto, tirador) => {
    const d = p.parte(nombre, { en: [-W / 2 + 0.01, y0, zf] });
    const ancho = W - 0.02;
    d.caja({ tam: [ancho, alto, 0.06], en: [ancho / 2, 0, 0.03], color: crema });
    d.caja({ tam: [ancho - 0.06, 0.012, 0.01], en: [ancho / 2, alto - 0.03, 0.062], color: '#e2cc92', funde: true, tinta: false });
    // tirador cromado vertical, a la derecha, con sus dos patas
    const xt = ancho - 0.075, y1 = tirador[0], y2 = tirador[1];
    d.caja({ tam: [0.035, 0.035, 0.07], en: [xt, y1 - 0.02, 0.09], color: o.cromo, centro: true });
    d.caja({ tam: [0.035, 0.035, 0.07], en: [xt, y2 + 0.02, 0.09], color: o.cromo, centro: true, funde: true });
    d.cilindro({ radio: 0.022, alto: y2 - y1 + 0.08, en: [xt, y1 - 0.04, 0.13], color: o.cromo, lados: 10 });
    d.caja({ tam: [0.008, y2 - y1, 0.008], en: [xt - 0.012, y1, 0.152], color: '#ffffff', emite: '#ffffff', fuerza: 1.1, funde: true, tinta: false });
    return d;
  };
  const yCorte = 1.3;
  const alta = puerta('puerta_alta', yCorte + 0.01, H - yCorte - 0.06, [0.06, 0.42]);
  const baja = puerta('puerta_baja', 0.1, yCorte - 0.11, [0.62, 1.12]);
  // placa de la marca en la puerta alta
  alta.caja({ tam: [0.22, 0.05, 0.01], en: [W / 2 - 0.01, 0.42, 0.065], color: '#c7ccd8', funde: true });
  // imanes de colores y papeles en la puerta baja (a la izquierda del tirador)
  const iman = (x, y, c) => baja.cilindro({ radio: 0.035, alto: 0.025, gira: [90, 0, 0], centro: true, en: [x, y, 0.075], color: c, lados: 12 });
  // dibujo de un niño: hoja blanca con sol y casita
  baja.caja({ tam: [0.3, 0.36, 0.006], en: [0.27, 0.62, 0.064], color: '#fbfaf4' });
  baja.cilindro({ radio: 0.045, alto: 0.004, gira: [90, 0, 0], centro: true, en: [0.35, 0.91, 0.069], color: '#ffc928', lados: 12, funde: true, tinta: false });
  baja.caja({ tam: [0.13, 0.1, 0.004], en: [0.22, 0.68, 0.068], color: '#e8473b', funde: true, tinta: false });
  baja.caja({ tam: [0.04, 0.06, 0.004], en: [0.22, 0.68, 0.071], color: '#3a5fd0', funde: true, tinta: false });
  baja.caja({ tam: [0.26, 0.03, 0.004], en: [0.27, 0.64, 0.068], color: '#4fb34a', funde: true, tinta: false });
  iman(0.27, 0.95, '#e23b3b');
  // nota amarilla de la compra
  baja.caja({ tam: [0.16, 0.16, 0.006], en: [0.56, 0.38, 0.064], color: '#ffe066', gira: [0, 0, 6] });
  for (let i = 0; i < 3; i++) baja.caja({ tam: [0.1, 0.008, 0.003], en: [0.555, 0.5 - i * 0.03, 0.068], color: '#5a6ad0', funde: true, tinta: false });
  iman(0.56, 0.52, '#3d7fd9');
  iman(0.18, 0.3, '#ff7bb0');
  iman(0.42, 0.2, '#ffd23f');
  // encima: cesta de mimbre con pan y una caja de cereales
  p.cilindro({ radio: 0.2, radio2: 0.24, alto: 0.14, en: [-0.18, H, -0.05], color: '#c98a45', lados: 14 });
  p.esfera({ radio: 0.11, achata: 0.55, en: [-0.2, H + 0.15, -0.05], color: '#e2a356' });
  p.esfera({ radio: 0.09, achata: 0.6, en: [-0.1, H + 0.14, 0.02], color: '#d99448' });
  p.caja({ tam: [0.24, 0.34, 0.08], en: [0.24, H, -0.08], gira: [0, -12, 0], color: '#e8473b' });
  p.caja({ tam: [0.16, 0.12, 0.004], en: [0.245, H + 0.17, -0.035], gira: [0, -12, 0], color: '#ffd23f', funde: true, tinta: false });
  return p.fin();
});
