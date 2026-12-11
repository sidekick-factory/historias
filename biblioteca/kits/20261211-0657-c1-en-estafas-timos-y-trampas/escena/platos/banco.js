// Sala de un banco de Riga (2014) al atardecer: tabique con tres ventanillas, cajas de seguridad al fondo y una montaña de fajos.
import '../piezas/banco-montana.js';
import '../piezas/banco-rotulo.js';
import '../piezas/banco-tabique.js';
import '../piezas/banco-poste.js';
import '../piezas/banco-pilastra.js';
import '../piezas/banco-vigas.js';
import '../piezas/banco-reja.js';

export default {
  luz: { base: 'atardecer', sol: { az: 285, el: 13 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 16, fondo: 8, alto: 4.2,
    pared: '#2f7f86', pared_fondo: '#2f8a96', suelo: { tipo: 'baldosa', color: '#ead3a6' }, techo: '#e6bf86',
    zocalo: '#f1e2c0', zocaloAlto: 0.5,
    huecos: [
      { pared: 'izq', x: 1.0, y: 1.0, ancho: 1.5, alto: 2.4, arco: true },
      { pared: 'izq', x: 3.2, y: 1.0, ancho: 1.5, alto: 2.4, arco: true },
    ],
    sombra: true,
  },
  marcas: {
    ventI: [-3.5, 0, -2.5], ventC: [0, 0, -2.5], ventH: [3.5, 0, -2.5],
    montana: [5, 0, 1], delante: [0, 0, 3],
    detras_ventI: [-3.5, 0, -3.1], detras_ventC: [0, 0, -3.1], detras_ventH: [3.5, 0, -3.1],
    cima: [5, 2.2, 0.6], subida: [5, 0, -0.9],
  },
  piezas: [
    // el tabique de ventanillas (z = -2.5)
    ['ventanilla', { en: [-3.5, 0, -2.5], ancho: 3.5, texto: 'LATVIA', reja: false, id: 'v_latvia' }],
    ['banco_reja', { en: [-3.5, 0, -2.5] }],
    ['ventanilla', { en: [0, 0, -2.5], ancho: 3.5, texto: 'CYPRUS', reja: false, id: 'v_cyprus' }],
    ['banco_reja', { en: [0, 0, -2.5] }],
    ['ventanilla', { en: [3.5, 0, -2.5], ancho: 3.5, texto: 'HONG KONG', reja: false, id: 'v_hongkong' }],
    ['banco_reja', { en: [3.5, 0, -2.5] }],
    ['banco_tabique', { en: [-6.625, 0, -2.5], ancho: 2.75 }],
    ['banco_tabique', { en: [6.625, 0, -2.5], ancho: 2.75 }],
    // pilastras de mármol entre ventanillas
    ...[-5.25, -1.75, 1.75, 5.25].map((x) => ['banco_pilastra', { en: [x, 0, -2.38] }]),
    // rótulos colgantes con el país
    ['banco_rotulo', { en: [-3.5, 3.45, -2.2], texto: 'LATVIA', fondo: '#9e1b32', id: 'rot_latvia' }],
    ['banco_rotulo', { en: [0, 3.45, -2.2], texto: 'CYPRUS', fondo: '#c9702a', id: 'rot_cyprus' }],
    ['banco_rotulo', { en: [3.5, 3.45, -2.2], texto: 'HONG KONG', fondo: '#bf1f2f', id: 'rot_hongkong' }],
    // detrás del tabique: pared de cajas de seguridad
    ['cajas_seguridad', { en: [-3.6, 0, -3.65], ancho: 3.6, alto: 2.7, color: '#9aa8c0', id: 'cajas_i' }],
    ['cajas_seguridad', { en: [0, 0, -3.65], ancho: 3.6, alto: 2.7, color: '#a9b6cc', id: 'cajas_c' }],
    ['cajas_seguridad', { en: [3.6, 0, -3.65], ancho: 3.6, alto: 2.7, color: '#9aa8c0', id: 'cajas_h' }],
    ['cajas_seguridad', { en: [-7.0, 0, -3.65], ancho: 2.0, alto: 2.7, color: '#8f9bb0' }],
    ['cajas_seguridad', { en: [7.0, 0, -3.65], ancho: 2.0, alto: 2.7, color: '#8f9bb0' }],
    ['estandarte', { en: [-4.2, 3.95, -3.9], ancho: 1.1, alto: 1.1, color: '#9e1b32', color2: '#f6eedb', emblema: 'torre' }],
    ['estandarte', { en: [0, 3.95, -3.9], ancho: 1.1, alto: 1.1, color: '#f2c230', color2: '#2b3558', emblema: 'moneda' }],
    ['estandarte', { en: [4.2, 3.95, -3.9], ancho: 1.1, alto: 1.1, color: '#9e1b32', color2: '#f6eedb', emblema: 'torre' }],
    ['reloj_pared', { en: [0, 3.4, -3.88], radio: 0.4 }],
    // sobre las repisas: fajos y monedas que entran por la reja
    ['fajos', { en: [-3.0, 1.03, -2.2], n: 8, tam: 0.3, semilla: 2 }],
    ['monedas', { en: [-4.0, 1.03, -2.3], n: 14, tipo: 'pilas', semilla: 3 }],
    ['fajos', { en: [0.7, 1.03, -2.2], n: 6, tam: 0.3, semilla: 4 }],
    ['monedas', { en: [-0.75, 1.03, -2.3], n: 14, tipo: 'pilas', semilla: 5 }],
    ['fajos', { en: [4.2, 1.03, -2.2], n: 10, tam: 0.3, semilla: 6 }],
    ['monedas', { en: [2.8, 1.03, -2.3], n: 14, tipo: 'pilas', semilla: 7 }],
    // montaña de fajos
    ['banco_montana', { en: [5, 0, 0.3], id: 'montana' }],
    ['monedas', { en: [5, 2.22, 0.2], n: 22, tipo: 'monton', radio: 0.1, semilla: 4 }],
    ['saco_dinero', { en: [2.4, 0, 1.4], alto: 0.9, abierto: true }],
    ['saco_dinero', { en: [2.9, 0, 0.5], alto: 0.75, abierto: true, gira: 20 }],
    ['maletin', { en: [1.9, 0, 0.6], abierto: true, lleno: true, gira: -25 }],
    ['lingotes', { en: [7.4, 0, -1.3], n: 6, tam: 0.45 }],
    ['monedas', { en: [3.6, 0, 3.0], n: 30, tipo: 'monton', radio: 0.1, semilla: 9 }],
    // suelo y vida de la sala
    ['alfombra', { en: [-0.5, 0.02, 1.2], ancho: 3.4, largo: 5.2, color: '#a3202f', borde: '#e3b33d', motivo: '#6b1523' }],
    ['alfombra', { en: [-5.5, 0.02, 0.0], ancho: 1.8, largo: 2.2, color: '#c9702a', borde: '#f6e3b0', motivo: '#8f3f10', redonda: true }],
    ['banco_poste', { en: [-1.6, 0, 3.0], largo: 1.6 }],
    ['banco_poste', { en: [-1.6, 0, 1.5], largo: 1.6 }],
    ['mostrador', { en: [-6.8, 0, 0.8], gira: 90, largo: 2.6, texto: '' }],
    ['banco_madera', { en: [-7.3, 0, 3.2], gira: 90, largo: 1.8 }],
    ['planta', { en: [-7.4, 0, -1.6], alto: 1.5 }],
    ['planta', { en: [7.5, 0, -1.7], alto: 1.4, semilla: 3 }],
    ['planta', { en: [-7.4, 0, 2.0], alto: 1.2, semilla: 2 }],
    ['cuadro', { en: [7.97, 2.4, 1.8], gira: -90, ancho: 1.3, alto: 1.0, tipo: 'paisaje' }],
    ['cuadro', { en: [-7.97, 2.7, -1.0], gira: 90, ancho: 1.0, alto: 0.8, tipo: 'retrato' }],
    ['banco_vigas', { en: [0, 4.2, 0] }],
    ['cuadro', { en: [-5.75, 3.0, -3.93], ancho: 1.1, alto: 0.9, tipo: 'mapa' }],
    ['cuadro', { en: [5.75, 3.0, -3.93], ancho: 1.1, alto: 0.9, tipo: 'paisaje', semilla: 4 }],
    // luces colgantes
    ['lampara', { tipo: 'techo', en: [-1.75, 4.2, -1.4], alto: 1.2, color: '#c9962f', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.75, 4.2, -1.4], alto: 1.2, color: '#c9962f', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [-5.25, 4.2, -1.4], alto: 1.2, color: '#c9962f', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [0, 4.2, 2.5], alto: 1.3, color: '#c9962f', luz: false }],
  ],
  banco: {
    centro: [0, 1.4, -1], amplitud: 8,
    figurantes: [[-3.5, 0, -3.1], [5, 2.2, 0.6]],
    camaras: [
      // plano 10: medio de la ventanilla izquierda con el schemer detrás
      { apunta: 0, a: [-3.5, 1.5, -2.5], alto: 3.8, lado: 10, altura: 3, focal: 40 },
      // plano 10 (ráfaga a Cyprus)
      { apunta: 0, a: [0, 1.5, -2.5], alto: 3.8, lado: -8, altura: 3, focal: 40 },
      // plano 11: conjunto con la tercera ventanilla y la montaña, alguien encima
      { apunta: 0, a: [4.6, 1.9, -0.8], alto: 12, lado: -14, altura: 4, focal: 24 },
      // vista general de la sala
      { apunta: 0, a: [0, 1.8, -1], alto: 12, lado: 25, altura: 6, focal: 28 },
    ],
  },
};
