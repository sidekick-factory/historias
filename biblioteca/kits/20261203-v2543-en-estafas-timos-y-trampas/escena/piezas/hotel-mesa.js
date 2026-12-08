// Atrezo de lujo para mesas y paredes de la suite: cubitera con champán, cornisa dorada, consola de patas doradas.
import { Pieza, registrar } from '../motor/src/motor.js';

// Cubitera de plata con una botella de champán y dos copas (0,5 m). Va SOBRE una mesa (y = tablero).
registrar('hotel_champan', {
  mundo: 'comun',
  desc: 'Cubitera de plata con botella de champán y hielo (0,45 m de alto). Para poner sobre una mesa.',
  op: { plata: '#d8dde6', botella: '#1f6a3a', etiqueta: '#f2c230' },
}, (o) => {
  const p = new Pieza('hotel_champan');
  p.torno({ perfil: [[0.06, 0], [0.09, 0.02], [0.1, 0.2], [0.12, 0.24], [0.11, 0.25], [0.001, 0.25]], lados: 16, color: o.plata });
  for (const s of [-1, 1]) p.esfera({ radio: 0.025, lados: 6, en: [s * 0.12, 0.2, 0], color: o.plata, funde: true });
  // botella inclinada con su cuello dorado
  p.torno({ perfil: [[0.001, 0], [0.045, 0], [0.045, 0.2], [0.02, 0.28], [0.018, 0.36], [0.001, 0.36]], lados: 12, en: [0.02, 0.08, 0], gira: [0, 0, -14], color: o.botella });
  p.cilindro({ radio: 0.022, alto: 0.1, lados: 10, en: [0.065, 0.36, 0], gira: [0, 0, -14], color: o.etiqueta, funde: true });
  p.caja({ tam: [0.07, 0.06, 0.01], en: [0.04, 0.2, 0.045], gira: [0, 0, -14], color: '#fff3d6', funde: true });
  // hielo
  for (const [x, z] of [[-0.06, 0.03], [-0.04, -0.05], [0.06, -0.04]]) p.caja({ tam: [0.05, 0.05, 0.05], en: [x, 0.22, z], gira: [20, 30, 10], color: '#e9f8ff', tinta: false, sombra: false });
  return p.fin();
});

// Cornisa dorada a lo largo de X (para el remate de las paredes). Trasera en z = 0, `en` en su borde de abajo.
registrar('hotel_cornisa', {
  mundo: 'comun',
  desc: 'Moldura dorada corrida a lo largo de X (`largo` m, 0,3 de alto). Trasera en z=0, origen en el centro de su borde de abajo.',
  op: { largo: 10, color: '#e9b443' },
}, (o) => {
  const p = new Pieza('hotel_cornisa', { tinta: 'edificio' });
  p.caja({ tam: [o.largo, 0.08, 0.06], en: [0, 0, 0.03], color: o.color });
  p.caja({ tam: [o.largo, 0.12, 0.12], en: [0, 0.08, 0.06], color: '#f4cf6a', funde: true });
  p.caja({ tam: [o.largo, 0.1, 0.2], en: [0, 0.2, 0.1], color: o.color, funde: true });
  return p.fin();
});

// Consola de pared: tablero de mármol sobre patas doradas curvas, con un jarrón de flores (1,3 m; alto 0,85).
registrar('hotel_consola', {
  mundo: 'comun',
  desc: 'Consola de pared con tablero de mármol y patas doradas curvas (1,3 × 0,45 m, 0,85 de alto). Trasera en z=0, mira a +Z.',
  op: { ancho: 1.3, oro: '#f0b93a', marmol: '#efe7da' },
}, (o) => {
  const p = new Pieza('hotel_consola');
  const W = o.ancho;
  p.caja({ tam: [W, 0.05, 0.45], en: [0, 0.8, 0.225], color: o.marmol });
  p.caja({ tam: [W - 0.08, 0.12, 0.4], en: [0, 0.68, 0.2], color: o.oro });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[s * (W / 2 - 0.1), 0.68, 0.36], [s * (W / 2 - 0.16), 0.4, 0.42], [s * (W / 2 - 0.08), 0.12, 0.34], [s * (W / 2 - 0.1), 0.02, 0.36]], radio: 0.03, lados: 6, color: o.oro });
    p.caja({ tam: [0.04, 0.68, 0.04], en: [s * (W / 2 - 0.1), 0, 0.04], color: o.oro, funde: true });
  }
  p.caja({ tam: [W - 0.3, 0.03, 0.2], en: [0, 0.14, 0.2], color: o.oro, funde: true });
  return p.fin();
});

// Trozo de pasillo para ver detrás de una puerta abierta (2 × 1,4 m, 3 de alto): suelo, paredes y un aplique.
// `en` = el centro del hueco de la puerta en el eje del muro; el pasillo se mete hacia −Z.
registrar('hotel_pasillo', {
  mundo: 'comun',
  desc: 'Trozo de pasillo de hotel tras una puerta (2,4 m de ancho, 1,5 de fondo, 3 de alto) con moqueta, papel pintado y un aplique encendido. Se mete hacia −Z desde `en`.',
  op: { ancho: 2.4, fondo: 1.5, pared: '#6e1a33', moqueta: '#2b63b0' },
}, (o) => {
  const p = new Pieza('hotel_pasillo', { tinta: 'suelo' });
  const W = o.ancho, D = o.fondo;
  p.caja({ tam: [W, 0.02, D], en: [0, -0.01, -D / 2 - 0.12], color: o.moqueta, sombra: false });
  p.caja({ tam: [W, 3, 0.1], en: [0, 0, -D - 0.12], color: o.pared });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, 3, D], en: [s * W / 2, 0, -D / 2 - 0.12], color: o.pared });
  p.caja({ tam: [W, 0.8, 0.04], en: [0, 0, -D - 0.06], color: '#c99a3c' });
  p.cilindro({ radio: 0.12, radio2: 0.07, alto: 0.18, lados: 10, en: [0, 1.9, -D - 0.0], color: '#fff0c4', emite: '#ffd27a', fuerza: 1.8, sombra: false });
  return p.fin();
});
