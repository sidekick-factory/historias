// Plató «taqueria»: puesto de tacos al pastor con una fila larguísima, en una calle de barrio de la Ciudad de México (México, 2020), al atardecer.
import '../piezas/taqueria-fachada.js';
import '../piezas/taqueria-puesto.js';
import '../piezas/taqueria-poste.js';
import '../piezas/taqueria-menudo.js';

const PX = -2.8, PZ = -1.9;          // centro del mostrador
const ZF = -0.85;                    // línea de la fila
const COLORES = ['#17b2a0', '#f6c32c', '#ff5d9e', '#2f6fe0', '#43b04a', '#f6f1e3', '#e8453c', '#ff8a1a'];
const gente = (semilla) => ({
  ropa: { color: '#e8453c', patron: 'liso' }, pelo: 'corto', colorPelo: '#2a1a12',
  variantes: { colores: COLORES, sombreros: ['gorra', null, null, 'sombrero', null], pelos: ['corto', 'largo', 'rizado', 'coleta', 'flequillo'] },
});

export default {
  luz: { base: 'atardecer', sol: { az: 68, el: 12, fuerza: 1.9 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hormigon', color: '#6a6280' } },
  fondos: [
    { tipo: 'montanas', distancia: 760, alto: 200, base: -25, color: '#9a78d0', bruma: 0.55 },
    { tipo: 'ciudad', distancia: 330, alto: 70, base: 0, luces: true, encendidas: 0.35, bruma: 0.3 },
  ],
  marcas: {
    puesto: [PX, 0, PZ],
    taquero: [PX - 0.25, 0, PZ - 0.85],
    comal: [PX + 0.45, 1.2, PZ - 0.05],
    fila_inicio: [-2.6, 0, ZF],
    fila_fin: [9.6, 0, -9.2],
    transeunte: [2.2, 0, 1.0],
    centro: [2.5, 0, -0.5],
  },
  piezas: [
    // calle, acera, callejón
    ['carretera', { en: [0, 0, 5.8], largo: 90, ancho: 7.4, aceras: false }],
    ['camino', { en: [0, 0, -1.25], gira: 90, largo: 90, ancho: 6.3, textura: 'hormigon', color: '#f0d2a8' }],
    ['camino', { en: [10.2, 0, -12.4], largo: 16.2, ancho: 4.4, textura: 'adoquin', color: '#b88e66' }],
    ['taqueria_bordillo', { en: [0, 0, 2.0], largo: 90 }],

    // casas del lado del puesto (fondo grande a ambos lados del callejón para que no se vea el borde)
    ['taqueria_fachada', { en: [-25, 0, -4.4], ancho: 6.5, pisos: 2, color: '#ff8a1a', zocalo: '#2a5fd0', local: 'puerta', semilla: 11 }],
    ['taqueria_fachada', { en: [-19, 0, -4.4], ancho: 6.5, pisos: 2, color: '#ee5d8a', zocalo: '#fff4de', local: 'cortina', rotulo: 'FARMACIA', colorRotulo: '#1f9d55', semilla: 2 }],
    ['taqueria_fachada', { en: [-12.75, 0, -4.4], ancho: 6, pisos: 1, color: '#2fb5c4', zocalo: '#fff4de', local: 'puerta', semilla: 3 }],
    ['taqueria_fachada', { en: [-7.25, 0, -4.4], ancho: 6.5, pisos: 2, color: '#f4b73b', zocalo: '#d9261c', local: 'cortina', abierta: true, rotulo: 'ABARROTES', colorRotulo: '#2a5fd0', semilla: 4, luces: true }],
    ['taqueria_fachada', { id: 'casa_puesto', en: [-0.5, 0, -4.4], ancho: 7, pisos: 2, color: '#fdeed2', zocalo: '#2a5fd0', color2: '#e0262b', local: 'puerta', semilla: 5, luces: true }],
    ['taqueria_fachada', { en: [5.5, 0, -4.4], ancho: 5, fondo: 16, pisos: 2, color: '#f0603c', zocalo: '#fff4de', local: 'cortina', rotulo: 'TLAPALERÍA', colorRotulo: '#2a5fd0', semilla: 6 }],
    ['taqueria_fachada', { en: [15.7, 0, -4.4], ancho: 6.6, fondo: 16, pisos: 3, color: '#3cc2a0', zocalo: '#d9261c', local: 'puerta', semilla: 7, luces: true }],
    ['taqueria_fachada', { en: [22.2, 0, -4.4], ancho: 6.4, pisos: 2, color: '#3b6fdc', zocalo: '#fff4de', local: 'cortina', rotulo: 'PAPELERÍA', colorRotulo: '#e0262b', semilla: 8 }],
    ['taqueria_fachada', { en: [29, 0, -4.4], ancho: 7, pisos: 2, color: '#ffd23f', zocalo: '#2a5fd0', local: 'puerta', semilla: 9 }],
    ['taqueria_fachada', { en: [10.2, 0, -20.4], ancho: 12, pisos: 3, color: '#f0508c', zocalo: '#fff4de', local: 'puerta', semilla: 10, luces: true }],

    // el puesto
    ['taqueria_puesto', { id: 'puesto', en: [PX, 0, PZ] }],
    ['taqueria_letrero', { id: 'cartel_tacos', en: [PX, 2.5, PZ - 0.45], texto: 'TACOS', soporte: 0.06 }],
    ['taqueria_tanque', { en: [PX + 2.2, 0, PZ - 1.1] }],
    ['taqueria_tanque', { en: [PX + 2.62, 0, PZ - 1.35], color: '#e8c030' }],
    ['taqueria_garrafon', { en: [PX - 2.0, 0, PZ - 1.1] }],
    ['taqueria_cajon', { en: [PX - 2.45, 0, PZ - 1.5] }],
    ['taqueria_cajon', { en: [PX - 2.45, 0.3, PZ - 1.5], color: '#2fae3c' }],
    ['caja', { en: [PX - 1.7, 0, PZ - 1.8], tam: 0.7, tipo: 'carton' }],
    ['taqueria_banquito', { en: [-7.0, 0, -0.1], color: '#e0262b' }],
    ['taqueria_banquito', { en: [-6.2, 0, -1.0], color: '#f6c32c' }],
    ['taqueria_banquito', { en: [-5.9, 0, 0.8], color: '#3d7fd9' }],
    ['mesa_simple', { en: [-6.6, 0, 0.4], ancho: 0.8, fondo: 0.8, redonda: true, color: '#e03a2f', mantel: '#fff4de' }],
    ['contenedor', { en: [-9.3, 0, -3.6] }],
    ['maceta', { en: [-10.3, 0, -3.8], alto: 1.2 }],
    ['maceta', { en: [3.6, 0, -3.9], alto: 1.0, tipo: 'cactus' }],
    ['enredadera', { en: [-14.0, 0, -4.38], ancho: 2.4, alto: 3.2 }],

    // postes, cables y papel picado
    ['taqueria_poste', { en: [-11, 0, 1.6], cables: [[14.8, 0, 0], [1.2, -3.4, -5.9]], semilla: 1 }],
    ['taqueria_poste', { en: [3.8, 0, 1.6], cables: [[10.4, 0, 0], [-2, -3.2, -5.9], [3.4, -3.6, -5.9]], semilla: 2 }],
    ['taqueria_poste', { en: [14.2, 0, 1.6], cables: [[-2.4, -3.4, -5.9]], transformador: false, semilla: 3 }],
    ['banderines', { en: [-3.6, 5.5, 1.62], largo: 14.4, n: 30, caida: 0.9, colores: ['#ff3d8b', '#ffd23f', '#19c2b8', '#ff7a1a', '#3fbf4a', '#2f6fe0', '#ffffff'] }],
    ['banderines', { en: [9.0, 5.3, 1.62], largo: 9.8, n: 22, caida: 0.8, colores: ['#ffd23f', '#ff3d8b', '#3fbf4a', '#ff7a1a', '#19c2b8', '#e0262b'] }],
    ['banderines', { en: [-2.8, 4.0, -1.0], largo: 3.6, n: 9, caida: 0.2, colores: ['#139a4a', '#fff4de', '#e0262b'] }],
    ['farola', { en: [1.0, 0, -3.95], luz: true }],
    ['farola', { en: [6.6, 0, -3.95], luz: true }],

    // árboles y verde
    ['arbol', { en: [-14.5, 0, 1.6], alto: 7, color: '#a368e0', tronco: '#6b4a3a', semilla: 3 }],
    ['arbol', { en: [11.4, 0, 1.6], alto: 6.5, color: '#b27be8', tronco: '#6b4a3a', semilla: 5 }],
    ['arbol', { en: [20.5, 0, 1.6], alto: 5.5, color: '#4faa3c', semilla: 8 }],

    // un coche aparcado en la calle y la raya de cruce
    ['charco', { en: [-3.8, 0.02, 0.9], ancho: 1.3, fondo: 0.7, color: '#8fb0f0', borde: '#c9a07a' }],
    ['charco', { en: [3.2, 0.02, 1.2], ancho: 1.0, fondo: 0.6, color: '#8fb0f0', borde: '#c9a07a' }],
    ['coche', { en: [-12.5, 0, 3.6], color: '#ffc21a', techo: 'taxi' }],
    ['coche', { en: [16, 0, 3.7], color: '#2fb5c4' }],
  ],
  multitudes: {
    fila: { id: 'fila', tipo: 'fila', en: [-2.6, 0, ZF], hasta: [4.9, 0, ZF + 0.1], n: 8, mira: 'izq', accion: 'quieto', variantes: 8, semilla: 4, desorden: 0.1, base: gente(), estado: { pose: 'abajo', expresion: 'contento' } },
    fila_vuelta: { id: 'fila_vuelta', tipo: 'fila', en: [6.1, 0, ZF], hasta: [9.6, 0, -9.2], n: 7, mira: 'mezcla', accion: 'quieto', variantes: 8, semilla: 9, desorden: 0.1, base: gente(), estado: { pose: 'abajo', expresion: 'contento' } },
    gente: { id: 'gente', tipo: 'grupo', en: [-9.6, 0, -1.6], zona: [3.2, 2.6], n: 5, mira: 'mezcla', accion: 'quieto', variantes: 6, semilla: 12, base: gente(), estado: { pose: 'abajo', expresion: 'contento' } },
  },
  banco: {
    centro: [2.5, 1.2, -1],
    amplitud: 16,
    figurantes: [[-3.05, 0, -2.75], [2.2, 0, 1.0]],
    camaras: [
      { pos: [-10.2, 1.5, 3.9], mira: [1.6, 1.9, -1.0], focal: 21 },
      { a: 'figurante2', plano: 'primer', lado: 55, altura: -2, focal: 50 },
      { a: 'puesto', plano: 'conjunto', lado: -14, altura: 4, focal: 35 },
      { pos: [-1.5, 1.4, 7.5], mira: [4.0, 1.6, -2.0], focal: 24 },
    ],
  },
};
