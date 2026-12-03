// El patio de la chatarrería del comprador (París, 1925), al atardecer. Planos 9 y 10.
// La esposa (verde) a la izquierda, con el patio abierto, la chatarra y la Torre Eiffel lejos detrás; el chatarrero
// (naranja) a la derecha, delante de la caseta azul con su rótulo «CHATARRA».
import '../piezas/torre-eiffel.js';
import '../piezas/chatarreria-monton.js';
import '../piezas/chatarreria-caseta.js';

const ESPOSA = [-0.55, 0, 1.2];
const CHATARRERO = [0.55, 0, 1.2];

export default {
  luz: 'atardecer',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'tierra', color: '#c2905e', piedras: 60 } },
  fondos: [
    { tipo: 'ciudad', distancia: 320, alto: 34, base: -4, color: '#8d6aa8', bruma: 0.55, semilla: 3 },
    { tipo: 'pueblo', distancia: 150, alto: 16, base: -2, color: '#a77a9a', semilla: 5, bruma: 0.35 },
  ],
  marcas: {
    esposa: ESPOSA,
    chatarrero: CHATARRERO,
    caseta: [1.6, 0, -2.4],
    carro: [-3.4, 0, -0.6],
  },
  piezas: [
    // --- lo grande al fondo ---
    ['torre-eiffel', { en: [-16, 0, -95], alto: 27, color: '#a8553a', id: 'torre' }],
    ['valla', { tipo: 'metal', alto: 2.2, largo: 4, color: '#2f5a4c', fila: { desde: [-16, 0, -10.5], hasta: [16, 0, -10.5], n: 9 } }],
    ['arbol', { en: [-9.5, 0, -13], alto: 7, semilla: 3, color: '#4f9a3c' }],
    ['arbol', { en: [11, 0, -13.5], alto: 8, semilla: 6, color: '#58a03e' }],
    ['arbol', { en: [2.5, 0, -16], alto: 6, semilla: 9, color: '#4c9440' }],
    ['farola', { en: [-6.2, 0, -9.6], alto: 4, colorLuz: '#ffc070', fuerza: 2.2, alcance: 10 }],
    ['chatarreria_monton', { en: [-6.5, 0, -7], alto: 3.8, ancho: 7, semilla: 1, id: 'monton_izq' }],
    ['chatarreria_monton', { en: [6.8, 0, -6.2], alto: 4, ancho: 7.5, semilla: 2, id: 'monton_der' }],
    ['chatarreria_monton', { en: [-12.5, 0, -2.5], alto: 3.4, ancho: 6, semilla: 4 }],
    ['chatarreria_monton', { en: [12.5, 0, -1], alto: 3.6, ancho: 6, semilla: 7 }],
    ['chatarreria_monton', { en: [3.2, 0, -7.4], alto: 6.2, ancho: 8.5, semilla: 13, id: 'monton_grande' }],
    ['chatarreria_monton', { en: [-2.4, 0, -4.4], alto: 2.0, ancho: 3.2, semilla: 14, somier: false }],

    // --- la caseta (el objeto de la historia) ---
    ['chatarreria_caseta', { en: [1.6, 0, -2.4], id: 'caseta', xPuerta: 0.85, xVentana: -0.85, xRotulo: -0.85, anchoRotulo: 2.7 }],
    ['balanza', { en: [1.75, 0, -0.35], alto: 1.0, oro: false, color: '#3d4560' }],
    ['barril', { en: [4.3, 0, -0.4], alto: 0.95, color: '#2e8f5a' }],
    ['barril', { en: [4.8, 0, 0.3], alto: 0.95, color: '#a9703c' }],
    ['escalera_mano', { en: [3.75, 0, -0.3], alto: 2.6, inclina: 14 }],
    ['caja', { en: [-0.95, 0, -0.9], tam: 0.7, gira: 12 }],
    ['caja', { en: [-0.9, 0.7, -0.95], tam: 0.55, gira: -8, tipo: 'carton', color: '#d9a25a' }],

    // --- en medio: el carro con chatarra y montones bajos ---
    ['carro', { en: [-3.4, 0, -0.6], gira: 18, color: '#b07a44', id: 'carro' }],
    ['chatarreria_monton', { en: [-3.55, 0.75, -0.55], alto: 0.8, ancho: 2.0, fondo: 1.0, somier: false, cosas: 9, semilla: 8, gira: 18 }],
    ['chatarreria_monton', { en: [-4.8, 0, -3.6], alto: 2.4, ancho: 4, semilla: 3 }],
    ['chatarreria_monton', { en: [5.2, 0, -2.4], alto: 2.2, ancho: 3.2, semilla: 9, somier: false }],
    ['cubo', { en: [-1.7, 0.01, 0.2], agua: null, color: '#e0b52a' }],
    ['yunque', { en: [2.9, 0, 0.3] }],
    ['charco', { en: [-1.9, 0.015, -1.6], ancho: 1.6, fondo: 0.8, color: '#6b8fd6' }],
    ['hierba', { dispersa: { n: 22, zona: [-9, -6, 9, 6], semilla: 4, escala: [0.7, 1.4], libre: [[0, 1.2, 2.2], [1.6, -1.5, 3]] }, color: '#7aa83c' }],

    // --- primer término ---
    ['chatarreria_monton', { en: [-3.8, 0, 3.6], alto: 1.4, ancho: 2.6, somier: false, semilla: 11 }],
    ['chatarreria_monton', { en: [3.9, 0, 3.4], alto: 1.2, ancho: 2.2, somier: false, semilla: 12 }],
    ['saco', { en: [-2.4, 0, 2.4], tumbado: true, color: '#c9ab78' }],
    ['roca', { en: [2.6, 0, 2.2], tam: 0.5, semilla: 3, color: '#9a8f9c' }],
    ['chatarreria_rueda', { en: [-1.15, 0, 2.7], tumbada: true, radio: 0.45, semilla: 2 }],
    ['cubo', { en: [1.2, 0.01, 2.6], agua: null, color: '#9aa4b2' }],
    ['chatarreria_rueda', { en: [1.75, 0, 2.2], radio: 0.4, inclina: 22, madera: '#b06a35', gira: -25 }],
    ['caja', { en: [-1.9, 0, 2.3], tam: [0.6, 0.45, 0.5], gira: 25 }],
    ['roca', { en: [-0.3, 0, 3.3], tam: 0.25, semilla: 5, color: '#8f8496' }],
    ['chatarreria_rueda', { en: [-1.55, 0, -0.2], radio: 0.55, inclina: 16, madera: '#d9a35a' }],
  ],
  banco: {
    centro: [0, 0, 1.2],
    amplitud: 9,
    figurantes: [ESPOSA, CHATARRERO],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'americano', focal: 35 },
      { pos: [0.2, 1.5, 5.4], mira: [0.15, 1.45, 1.2], focal: 30 },
      { a: 'figurante1', plano: 'medio', lado: 8, focal: 40 },
      { a: 'figurante1', plano: 'primer', lado: 10, focal: 50 },
      { a: 'figurante2', plano: 'primer', lado: -10, focal: 50 },
      { pos: [0, 2.2, 9], mira: [0, 1.2, -2], focal: 24 },
    ],
    corto: {
      reparto: {
        figurante1: { cuerpo: 'tunica', ropa: { color: '#2fa866', cinturon: '#1d6b42' }, pelo: 'mono', colorPelo: '#5a2e1a', pestanas: true },
        figurante2: { ancho: 1.12, ropa: { color: '#e0782a', patron: 'peto', color2: '#8a4a1f' }, sombrero: 'boina', bigote: 'grande', colorBarba: '#5a3420' },
      },
    },
  },
};
