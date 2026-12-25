// Plató «cerro»: el cerro de los diamantes sembrados, mesa de arenisca rojiza de cima plana en la frontera Wyoming–Colorado (EE. UU.), 1872.
import '../piezas/cerro-mesa.js';
import '../piezas/cerro-hormiguero.js';
import '../piezas/cerro-gemas.js';
import '../piezas/cerro-venda.js';
import reparto from '../reparto.js';

const LIBRE = [[0, 0.6, 5.4], [-4.5, 1.8, 2.6], [-8.5, 2.8, 2.2], [3, 0.4, 3]];   // donde actúan los personajes y el camino

export default {
  luz: { base: 'dia', sol: { az: 52, el: 36 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'tierra', color: '#dc8244', metros: 3.2, piedras: 70 } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -10, color: '#5f7fd0', color2: '#ffffff', picos: 4, semilla: 4, bruma: 0.45 },
    { tipo: 'montanas', distancia: 400, alto: 110, base: -8, color: '#b9605f', nieve: false, picos: 5, semilla: 8, bruma: 0.35 },
    { tipo: 'colinas', distancia: 300, alto: 44, base: -3, color: '#e08a4a', color2: '#c0683a', arboles: false, semilla: 3, bruma: 0.2 },
    { tipo: 'dunas', distancia: 210, alto: 24, base: -2, color: '#f0a65c', semilla: 6, bruma: 0.1 },
  ],
  marcas: {
    centro: [0, 0, 0.5],
    hormiguero: [-0.6, 0, 1.0], cima: [0, 0, -2],
    primos: [0.9, 0, 0.2], primos2: [-0.9, 0, 0.2],
    banqueros: [2.6, 0, 0.6], banqueros2: [3.8, 0, 0.2], banqueros3: [-2.8, 0, 0.5],
    ingeniero: [0, 0, 0.8], ayudante: [-1.2, 0, 0.6], geologo: [1.4, 0, 0.8],
    camino_ini: [-6, 0, 2], camino_fin: [0, 0, 0.5],
  },
  piezas: [
    // --- lo grande al fondo: mesas y peñascos de arenisca
    ['cerro-mesa', { en: [-2, 0, -58], radio: 22, alto: 26, bandas: 9, semilla: 2 }],
    ['cerro-mesa', { en: [-30, 0, -40], radio: 13, alto: 16, bandas: 7, color: '#b84a2e', semilla: 5 }],
    ['cerro-mesa', { en: [26, 0, -36], radio: 15, alto: 19, bandas: 8, color: '#d0663a', semilla: 9 }],
    ['cerro-mesa', { en: [-14, 0, -24], radio: 8, alto: 9, bandas: 6, semilla: 11 }],
    ['cerro-mesa', { en: [13, 0, -22], radio: 7, alto: 8, bandas: 5, color: '#c24e30', semilla: 14 }],
    ['cerro-mesa', { en: [-7, 0, -12.5], radio: 4.2, alto: 4.2, bandas: 4, semilla: 21 }],
    ['cerro-mesa', { en: [6.5, 0, -11.5], radio: 3.6, alto: 3.4, bandas: 4, color: '#d86a3a', semilla: 23 }],
    ['cerro-mesa', { en: [-24, 0, -8], radio: 6, alto: 7, bandas: 5, semilla: 31 }],
    ['cerro-mesa', { en: [24, 0, -6], radio: 6, alto: 6, bandas: 5, color: '#cc5a32', semilla: 33 }],
    // --- lo mediano: rocas facetadas, árboles de enebro, troncos secos
    ['roca', { en: [-5.4, 0, -4.2], tam: 2.4, color: '#c8602f', semilla: 3 }],
    ['roca', { en: [5.2, 0, -4.6], tam: 2.8, color: '#b9552c', semilla: 8 }],
    ['roca', { en: [1.8, 0, -6.2], tam: 2.2, color: '#d0703a', semilla: 12 }],
    ['roca', { en: [-2.2, 0, -7.4], tam: 3.0, color: '#c05a30', semilla: 15 }],
    ['roca', { en: [9, 0, -2.5], tam: 2.0, color: '#d27a42', semilla: 17 }],
    ['roca', { en: [-9.5, 0, -2.2], tam: 2.2, color: '#c0562c', semilla: 19 }],
    ['arbol', { en: [-6.4, 0, -6.5], alto: 4.2, tipo: 'pino', color: '#5c8a34', tronco: '#7a4a2a', semilla: 2 }],
    ['arbol', { en: [7.4, 0, -6], alto: 3.6, tipo: 'pino', color: '#6a9438', tronco: '#7a4a2a', semilla: 4 }],
    ['arbol', { en: [-11, 0, -4], alto: 3.0, tipo: 'pino', color: '#5c8a34', tronco: '#7a4a2a', semilla: 6 }],
    ['arbol', { en: [11.5, 0, -8], alto: 4.6, tipo: 'pino', color: '#4f7f30', tronco: '#7a4a2a', semilla: 7 }],
    ['tronco', { en: [-4.2, 0, -2.6], largo: 2.4, color: '#b98a5a', gira: 8 }],
    ['tronco', { en: [5.4, 0, -1.4], largo: 2.0, color: '#c49a68', gira: -14 }],
    // matorral y hierba seca repartidos, dejando libres el camino y el sitio de los personajes
    ['arbusto', { dispersa: { n: 16, zona: [-14, -9, 14, 3.2], semilla: 5, libre: LIBRE, separa: 1.6, escala: [0.8, 1.5] }, color: '#8ea03a', alto: 1.0 }],
    ['arbusto', { dispersa: { n: 9, zona: [-14, -8, 14, 3.5], semilla: 9, libre: LIBRE, separa: 1.8, escala: [0.7, 1.2] }, color: '#c6a840', alto: 0.9 }],
    ['hierba', { dispersa: { n: 26, zona: [-12, -6, 12, 4], semilla: 7, libre: [[0, 0.6, 2.4], [-4.5, 1.8, 2.2]], separa: 0.9, escala: [0.9, 1.6] }, color: '#d9b04a', alto: 0.55 }],
    // --- lo del cerro: hormigueros (el de la historia lleva id), y las gemas esparcidas
    ['cerro-venda', { en: [0, -50, 0], id: 'venda' }],                 // la venda del ingeniero (plano 10): bajo tierra salvo ahí
    ['cerro-hormiguero', { en: 'hormiguero', id: 'hormiguero' }],
    ['cerro-hormiguero', { en: [-3.5, 0, -0.5], gema: false, hormigas: 2, palo: false, tam: 1.1, semilla: 5 }],
    ['cerro-hormiguero', { en: [2.4, 0, -1.2], gema: false, hormigas: 2, palo: false, tam: 1.2, semilla: 7 }],
    ['cerro-hormiguero', { en: [-1.6, 0, -2.4], gema: false, hormigas: 2, palo: true, tam: 1.0, semilla: 9 }],
    ['cerro-hormiguero', { en: [4.8, 0, -2.0], gema: false, hormigas: 2, palo: false, tam: 1.3, semilla: 11 }],
    ['cerro-hormiguero', { en: [0.6, 0, -3.6], gema: false, hormigas: 2, palo: false, tam: 1.2, semilla: 13 }],
    ['cerro-hormiguero', { en: [-5.2, 0, 0.6], gema: false, hormigas: 2, palo: true, tam: 1.0, semilla: 15 }],
    ['cerro-gemas', { en: [0.2, 0, 1.4], n: 30, zona: [4.2, 2.2], semilla: 1, destellos: 9, tam: 1.4 }],
    ['cerro-gemas', { en: [0, 0, 1.9], n: 24, zona: [2.8, 1.4], semilla: 7, destellos: 6, tam: 1.5 }],
    ['cerro-gemas', { en: [0.2, 0, 0.3], n: 18, zona: [2.6, 1.0], semilla: 8, destellos: 4, tam: 1.4 }],
    ['cerro-gemas', { en: [-2.6, 0, 0.1], n: 18, zona: [3.0, 1.8], semilla: 2, destellos: 5, tam: 1.3 }],
    ['cerro-gemas', { en: [3.2, 0, 0.0], n: 18, zona: [3.2, 1.8], semilla: 3, destellos: 5, tam: 1.3 }],
    ['cerro-gemas', { en: [0, 0, -1.6], n: 22, zona: [6.0, 1.8], semilla: 4, destellos: 7 }],
    ['cerro-gemas', { en: [-1.6, 0, 2.3], n: 14, zona: [4.0, 1.2], semilla: 5, destellos: 5 }],
    ['cerro-gemas', { en: [2.4, 0, 2.2], n: 12, zona: [3.0, 1.2], semilla: 6, destellos: 4 }],
    // --- el camino de tierra que sube desde la izquierda
    ['camino', { en: [-13, 0, 3.7], largo: 10, ancho: 1.7, color: '#ec9f60', gira: 100 }],
    ['camino', { en: [-6.2, 0, 2.0], largo: 8, ancho: 1.9, color: '#ec9f60', gira: 104 }],
    ['camino', { en: [-1.0, 0, 0.8], largo: 4.0, ancho: 1.6, color: '#efa868', gira: 100 }],
    ['roca', { en: [-8.2, 0, 3.4], tam: 0.7, color: '#c8602f', semilla: 22 }],
    ['roca', { en: [-4.4, 0, 2.9], tam: 0.55, color: '#d0703a', semilla: 24 }],
    ['roca', { en: [-6.8, 0, 0.2], tam: 0.9, color: '#b9552c', semilla: 26 }],
    ['roca', { en: [-2.6, 0, 3.4], tam: 0.6, color: '#c8602f', semilla: 28 }],
    ['roca', { en: [-11, 0, 1.9], tam: 1.1, color: '#c05a30', semilla: 30 }],
    // --- primer término
    // --- atrezo de buscadores en primer término
    ['caja', { en: [-3.7, 0, 2.7], tam: 0.7, tipo: 'madera', gira: 20 }],
    ['saco', { en: [-3.0, 0, 3.0], alto: 0.7, gira: 10 }],
    ['saco', { en: [3.9, 0, 2.3], alto: 0.75, gira: -20 }],
    ['saco', { en: [4.5, 0, 2.7], alto: 0.6, tumbado: true, gira: 40 }],
    ['barril', { en: [5.6, 0, 1.4], alto: 0.9, color: '#a9703c' }],
    ['cubo', { en: [-4.6, 0, 1.2], agua: null }],
    ['roca', { en: [-3.8, 0, 5.2], tam: 1.0, color: '#c8602f', semilla: 40 }],
    ['roca', { en: [4.2, 0, 4.6], tam: 0.8, color: '#d0703a', semilla: 41 }],
    ['arbusto', { en: [-5.0, 0, 4.6], alto: 0.9, color: '#9aa83c', semilla: 3 }],
    ['arbusto', { en: [6.4, 0, 2.6], alto: 1.1, color: '#b0a03a', semilla: 5 }],
    ['hierba', { en: [1.6, 0, 3.8], alto: 0.45, color: '#e0b84a', n: 30, ancho: 1.1 }],
    ['hierba', { en: [-2.4, 0, 4.2], alto: 0.5, color: '#d9b04a', n: 30, ancho: 1.1 }],
  ],
  banco: {
    centro: [0.3, 0, 0.5], amplitud: 12,
    figurantes: [[0.9, 0, 0.2], [-0.9, 0, 0.2]],
    camaras: [
      { a: 'hormiguero', plano: 'detalle', apunta: 0.35, lado: 8, altura: 18, focal: 40 },
      { a: [0.5, 1.0, 0.4], alto: 12.5, apunta: 0.5, lado: 6, altura: 4, focal: 35 },
      { a: [-3.2, 0.9, 1.3], alto: 4.6, apunta: 0.5, lado: 32, altura: 5, focal: 35 },
      { a: 'ingeniero', plano: 'medio', apunta: 0.45, lado: 6, altura: 17, focal: 35 },
      { a: [0.2, 0.4, 1.0], plano: 'primer', apunta: 0.5, lado: -10, altura: 14, focal: 35 },
      { a: 'ayudante', plano: 'medio', apunta: 0.55, lado: 12, altura: 4, focal: 35 },
      { a: [0, 2, -2], alto: 22, apunta: 0.5, lado: 22, altura: 10, focal: 30 },
    ],
    corto: {
      reparto,
      planos: [
        { plato: 'banco', de: 0, camara: { a: 'hormiguero', plano: 'detalle', apunta: 0.3, lado: 8, altura: 18, focal: 40, empuje: 0 }, desenfoque: 0, actores: { arnold: { en: 'primos', mira: 'izq', agachado: true, expresion: 'pillo' }, slack: { en: 'primos2', mira: 'der', agachado: true, expresion: 'guino' } } },
        { plato: 'banco', de: 1, camara: { a: [0.5, 1.0, 0.4], alto: 12.5, apunta: 0.5, lado: 6, altura: 4, focal: 35, empuje: 0 }, desenfoque: 0, actores: { arnold: { en: 'primos', mira: 'der', objeto: 'saco' }, slack: { en: 'primos2', mira: 'izq', objeto: 'saco' }, banquero: { en: 'banqueros', mira: 'izq', pose: 'ofrecer' }, banquero2: { en: 'banqueros2', mira: 'izq' }, banquero3: { en: 'banqueros3', mira: 'der' } } },
        { plato: 'banco', de: 2, camara: { a: [-3.2, 0.9, 1.3], alto: 4.6, apunta: 0.5, lado: 32, altura: 5, focal: 35, empuje: 0 }, desenfoque: 0, actores: { ingeniero: { en: [-2.6, 0, 1.3], mira: 'der' }, arnold: { en: [-3.7, 0, 1.6], mira: 'der' }, slack: { en: [-1.6, 0, 1.0], mira: 'der' } } },
        { plato: 'banco', de: 3, camara: { a: 'ingeniero', plano: 'medio', apunta: 0.45, lado: 6, altura: 17, focal: 35, empuje: 0 }, desenfoque: 0, actores: { ingeniero: { en: 'ingeniero', mira: 'der', pose: 'abrir', expresion: 'codicia' } } },
        { plato: 'banco', de: 4, camara: { a: [0.2, 0.4, 1.0], plano: 'primer', apunta: 0.5, lado: -10, altura: 14, focal: 35, empuje: 0 }, desenfoque: 0, actores: { geologo: { en: [0.35, 0, 1.0], mira: 'izq', agachado: true, objeto: 'lupa', expresion: 'sorpresa' } } },
        { plato: 'banco', de: 5, camara: { a: 'ayudante', plano: 'medio', apunta: 0.55, lado: 12, altura: 4, focal: 35, empuje: 0 }, desenfoque: 0, actores: { ayudante: { en: 'ayudante', mira: 'der', pose: 'arriba', expresion: 'grito' }, geologo: { en: 'geologo', mira: 'izq', expresion: 'sorpresa' } } },
        { plato: 'banco', de: 6, camara: { a: [0, 2, -2], alto: 22, apunta: 0.5, lado: 22, altura: 10, focal: 30, empuje: 0 }, desenfoque: 0, actores: { arnold: { en: 'primos', mira: 'der' }, slack: { en: 'primos2', mira: 'izq' } } },
      ],
    },
  },
};
