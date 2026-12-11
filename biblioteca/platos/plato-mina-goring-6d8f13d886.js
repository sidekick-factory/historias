// mina-goring — la galería de arte de Göring en la mina de sal de Altaussee (Austria, 1945).
// Luz interior_calido (planos 2 y 3) / interior_frio (plano 22). Roca de sal rosada, entibado de madera, cajas y marcos dorados.
import '../piezas/cuadro_vermeer.js';
import '../piezas/mina-lienzo.js';
import '../piezas/mina-pila-cajas.js';
import '../piezas/mina-viga.js';
import '../piezas/mina-sal.js';
import '../piezas/mina-vagoneta.js';
import '../piezas/mina-boca-tunel.js';
import '../piezas/mina-foco.js';
import '../piezas/mina-rieles.js';
import { texSal } from '../piezas/mina-textura.js';

export default {
  luz: { base: 'interior_calido', ambiente: { cielo: [0.36, 0.27, 0.36], suelo: [0.2, 0.14, 0.27] }, grado: { vineta: 0.36 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 8, fondo: 7, alto: 3.8,
    pared: texSal({ metros: 4, semilla: 1 }),
    suelo: { tipo: 'tierra', color: '#b9724a', metros: 2.5 },
    techo: texSal({ metros: 5, semilla: 2, oscuro: 0.7 }),
    zocalo: texSal({ metros: 2, semilla: 3, oscuro: 0.78 }), zocaloAlto: 0.3,
  },
  fondos: [],
  marcas: {
    cuadro: [0, 0, -2.6],
    soldado1: [-1.6, 0, -0.8],
    soldado2: [1.5, 0, -0.4],
    goring: [0.9, 0, -1.0],
    bredius_aqui: [-1.0, 0, -0.9],
  },
  piezas: [
    // --- el cuadro y su rincón de exposición
    ['alfombra', { en: [0, 0.015, -1.4], ancho: 2.3, largo: 3.2, color: '#a5202f', borde: '#e8b33d', motivo: '#6e1220' }],
    ['caballete', { en: [0, 0, -2.6], escala: 1.25, cuadro: true, grietas: false, id: 'cuadro_goring' }],
    ['cartel', { id: 'falso', tipo: 'pared', texto: 'FALSO', ancho: 1.1, altoCartel: 0.42, fondo: '#d41f2b', colorTexto: '#ffffff', en: [0.05, 1.5, -2.14], gira: [0, 0, -14] }],
    ['mina_foco', { en: [-1.35, 0, -1.9], gira: 28, fuerza: 1.6 }],
    ['candelabro', { en: [1.7, 0, -2.9], luz: false }],
    ['candelabro', { en: [-1.75, 0, -3.0], luz: false }],

    // --- paredes de roca: bultos, cristales, madera
    ['roca', { en: [-3.5, 0, -3.1], tam: 2.4, color: '#e8967a', semilla: 3, escala: [1.1, 1.5, 1] }],
    ['roca', { en: [3.55, 0, -3.0], tam: 2.6, color: '#f0a888', semilla: 7, escala: [1.1, 1.4, 1] }],
    ['roca', { en: [-3.8, 0, 0.8], tam: 2.2, color: '#d9825f', semilla: 12, escala: [1, 1.6, 1.2] }],
    ['roca', { en: [3.8, 0, 1.2], tam: 2.0, color: '#ef9f7e', semilla: 5, escala: [1, 1.7, 1.3] }],
    ['roca', { en: [-2.4, 0, -3.3], tam: 1.3, color: '#f2b49a', semilla: 21 }],
    ['mina_cristales', { en: [-2.6, 0, -2.5], alto: 0.9, semilla: 2 }],
    ['mina_cristales', { en: [2.7, 0, -2.2], alto: 0.7, semilla: 5 }],
    ['mina_cristales', { en: [3.3, 0, 0.0], alto: 0.8, semilla: 9 }],
    ['mina_estalactitas', { techo: 3.8, n: 18, zona: [-3.8, -3.4, 3.8, 3], semilla: 4 }],

    // --- entibado de madera
    ['mina_viga', { en: [0, 0, 1.4], ancho: 7.6, alto: 3.5 }],
    ['mina_viga', { en: [0, 0, -3.3], ancho: 4.4, alto: 3.3 }],
    ['mina_boca_tunel', { en: [-2.75, 0, -3.48], ancho: 1.8, alto: 2.5 }],
    ['cartel', { tipo: 'pared', texto: 'ALTAUSSEE', ancho: 1.4, altoCartel: 0.34, fondo: '#2a2f55', colorTexto: '#ffd23f', en: [-2.75, 2.85, -3.44] }],

    // --- luces del techo
    ['lampara', { tipo: 'techo', en: [-1.6, 3.8, -0.5], alto: 0.7, color: '#d9a025', fuerza: 1.3, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.8, 3.8, -1.5], alto: 0.9, color: '#d9a025', fuerza: 1.8, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [0, 3.8, 1.8], alto: 0.6, color: '#d9a025', fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [-2.8, 3.8, -3.0], alto: 1.0, color: '#d9a025', fuerza: 1.2, alcance: 4 }],

    // --- cajas de arte, a los lados
    ['mina_pila_cajas', { en: [-2.7, 0, -1.2], ancho: 1.8, niveles: 3, semilla: 1, id: 'cajas' }],
    ['mina_pila_cajas', { en: [2.65, 0, -1.7], ancho: 1.7, niveles: 2, semilla: 2, gira: -6 }],
    ['mina_pila_cajas', { en: [-3.2, 0, 0.6], ancho: 1.2, niveles: 2, semilla: 4, gira: 90 }],
    ['mina_pila_cajas', { en: [3.2, 0, 0.5], ancho: 1.3, niveles: 3, semilla: 6, gira: -90 }],
    ['mina_pila_cajas', { en: [0.6, 0, -3.1], ancho: 1.2, niveles: 1, semilla: 8, lienzos: false }],
    ['caja', { en: [-1.9, 0, 1.2], tam: [0.7, 0.5, 0.6], color: '#d9a05a', gira: 15 }],
    ['caja', { en: [-1.5, 0, 1.3], tam: [0.5, 0.4, 0.5], color: '#b9733a', gira: -9 }],

    // --- cuadros colgados y apoyados
    ['mina_lienzo', { en: [-3.97, 1.7, -0.6], gira: 90, ancho: 1.0, alto: 0.75, semilla: 2 }],
    ['mina_lienzo', { en: [-3.97, 1.7, 0.7], gira: 90, ancho: 0.6, alto: 0.8, semilla: 3, marco: '#f2c230' }],
    ['mina_lienzo', { en: [3.97, 1.8, -0.8], gira: -90, ancho: 0.9, alto: 1.1, semilla: 5 }],
    ['mina_lienzo', { en: [3.97, 1.65, 0.6], gira: -90, ancho: 1.2, alto: 0.8, semilla: 6, marco: '#f2c230' }],
    ['mina_lienzo', { en: [-1.45, 0.62, -3.3], gira: [-6, 0, 0], ancho: 0.7, alto: 0.95, semilla: 6 }],
    ['mina_lienzo', { en: [-1.5, 2.3, -3.46], ancho: 0.6, alto: 0.45, semilla: 1 }],
    ['mina_lienzo', { en: [1.55, 2.2, -3.46], ancho: 0.7, alto: 0.5, semilla: 4, marco: '#f2c230' }],

    // --- vagoneta, vía, estatua, sacos, escombro de primer término
    ['mina_rieles', { en: [-2.75, 0, -3.4], largo: 1.4, ancho: 0.9 }],
    ['roca', { en: [2.3, 0, 0.9], tam: 0.45, color: '#e8967a', semilla: 32 }],
    ['roca', { en: [-2.1, 0, 0.3], tam: 0.5, color: '#c9705a', semilla: 33 }],
    ['fardo', { en: [-2.5, 0, 1.4], n: 2, escala: 0.8, semilla: 3 }],
    ['camino', { en: [-1.2, 0.012, 2.6], largo: 3, ancho: 0.7, textura: 'tablones', color: '#a9703c' }],
    ['cubo', { en: [-2.3, 0, 0.2], color: '#4a8fd9', agua: null }],
    ['mina_vagoneta', { en: [3.0, 0, 2.2], gira: 86, rail: 3.5 }],
    ['estatua', { en: [-3.0, 0, -0.1], alto: 2.2, color: '#f2ead0', espada: false }],
    ['saco', { en: [1.2, 0, 2.3], escala: 0.9 }],
    ['barril', { en: [-1.4, 0, 2.3], alto: 0.9, color: '#a9703c' }],
  ],
  multitudes: {},
  montar(plato) {
    const f = plato.piezas.falso;
    if (f) f.visible = false;        // reposo oculto: lo muestra el plano 22 (piezas.falso.visible = true)
  },
  banco: {
    centro: [0, 0, -1.5], amplitud: 8,
    figurantes: [[-1.0, 0, -0.9], [0.9, 0, -1.0]],
    camaras: [
      { a: 'cuadro_goring', alto: 6.5, lado: 8, altura: 5, apunta: 0.5, focal: 28 },
      { a: 'figurante2', plano: 'medio', lado: 22, focal: 45 },
      { a: ['figurante1', 'figurante2'], alto: 3.8, lado: -6, altura: 2, balanceo: 5, focal: 32, desplaza: [0, 0.08] },
    ],
  },
};
