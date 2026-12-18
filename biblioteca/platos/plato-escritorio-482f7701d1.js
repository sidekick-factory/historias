// escritorio — el taller de copistas (Alejandría, Egipto, 200)
import '../piezas/escritorio-libro.js';
import '../piezas/escritorio-escritura.js';
import '../piezas/escritorio-cartel.js';
import '../piezas/escritorio-sala.js';

// Marcas (x, y, z). Un personaje de 1,7 m mide 1,7: `sabio` y `maestro` están a pie de mesa y de ventana.
const marcas = {
  centro: [0, 1, 0],
  mesa: [0, 0, -1.0],
  libro_a: [-0.68, 0.9, -1.0],          // encima del libro_a (centro de las páginas)
  libro_b: [0.68, 0.9, -1.0],
  sabio: [-1.8, 0, -0.2],               // de pie junto al extremo izquierdo de la mesa
  maestro: [2.2, 0, 0.8],               // con la ventana a su espalda
  puerta: [3.7, 0, 0.8],                // junto a la puerta de la pared derecha (la puerta está en x = 4.5, z = 0.8)
  fulano: [-1.2, 0, 1.3],               // tres en fila, 1,2 m entre uno y otro
  mengano: [0, 0, 1.5],
  zutano: [1.2, 0, 1.3],
  ventana: [2.5, 1.8, -3.5],            // centro del hueco de la ventana
  cartel_mayo: [-2.8, 0.55, -0.3],      // dónde descansa cada cartel (puño del palo, y = 0,55)
  cartel_abril: [-2.2, 0.55, 1.5],
  cartel_enero: [-0.6, 0.55, 0.5],
  cartel_marzo: [2.3, 0.55, 1.5],
};

const camaras = [
  // plano 3: medio de los dos libros / página en blanco
  { a: [0, 0.95, -0.9], alto: 3.8, apunta: 0.5, lado: 0, altura: 22, focal: 35 },
  { a: 'libro_a', plano: 'primer', lado: 0, altura: 42, focal: 35 },
  // plano 4: medio del maestro con la ventana detrás / ráfaga a la ventana
  { a: 'maestro', plano: 'medio', lado: 0, focal: 35 },
  { a: [2.5, 1.8, -3.5], alto: 3.4, lado: 0, focal: 35 },
  // plano 5 y 7: tres personajes en fila
  { a: ['fulano', 'mengano', 'zutano'], plano: 'conjunto', lado: 0, focal: 35 },
  // plano 6: primer plano de las manos del sabio con la pluma y el cartel de mayo
  { a: [-1.55, 1.15, -0.1], alto: 1.6, lado: 0, altura: 8, focal: 40 },
  { a: [-2.5, 1.0, -0.2], alto: 3.0, lado: -10, focal: 35 },
  // generales
  { a: [0, 1.4, -0.5], alto: 7.6, lado: 0, altura: 7, focal: 30 },
  { a: [0, 1.3, -0.6], alto: 6.2, lado: 36, altura: 10, focal: 28 },
];

const reparto = {
  sabio:   { cuerpo: 'tunica', ropa: { color: '#2456c8', cinturon: '#f2c230' }, sombrero: 'turbante', gafas: 'redondas' },
  maestro: { cuerpo: 'tunica', ropa: { color: '#1f9e8f' }, sombrero: 'capucha', barba: 'corta', colorBarba: '#4a3020', cejas: 'gruesas' },
  fulano:  { cuerpo: 'tubo', ropa: { color: '#e5a417' }, sombrero: 'gorra' },
  mengano: { cuerpo: 'tubo', ropa: { color: '#e8631b', patron: 'franjas', color2: '#f6e7b8' }, sombrero: 'gorro' },
  zutano:  { cuerpo: 'tubo', ropa: { color: '#3da34a' }, pelo: 'rizado', colorPelo: '#4a3020' },
};
const actores = {
  sabio: { en: marcas.sabio, mira: 'der', pose: 'pensar', expresion: 'pensativo', objeto: 'pergamino' },
  maestro: { en: marcas.maestro, mira: 'izq', pose: 'senalar', expresion: 'enfado' },
  fulano: { en: marcas.fulano, mira: 'der', pose: 'alto', expresion: 'enfado' },
  mengano: { en: marcas.mengano, mira: 'der', pose: 'alto', expresion: 'risa' },
  zutano: { en: marcas.zutano, mira: 'izq', pose: 'alto', expresion: 'nervioso' },
};

export default {
  luz: {
    base: 'dia',
    sol: { az: 152, el: 40, color: [1.0, 0.9, 0.7], fuerza: 1.7 },
    ambiente: { cielo: [0.66, 0.58, 0.62], suelo: [0.52, 0.4, 0.38] },
    tarjeta: { dir: 0.4, amb: 1.9 },
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.2 },
  },
  cielo: { nubes: 3 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.6, sombra: true,
    pared: { tipo: 'enlucido', color: '#efc88a' },
    suelo: { tipo: 'tablones', color: '#a9703c' },
    techo: { tipo: 'tablones', color: '#8a5a33' },
    zocalo: '#a8402a', zocaloAlto: 0.75,
    huecos: [
      { pared: 'fondo', x: 2.5, y: 0.9, ancho: 2.0, alto: 1.8 },
      { pared: 'der', x: 0.8, y: 0, ancho: 1.0, alto: 2.2 },
    ],
  },
  suelo: { textura: { tipo: 'tierra', color: '#e8c27a' }, y: -0.05 },
  fondos: [
    { tipo: 'dunas', distancia: 170, alto: 30, base: -3, color: '#e9b866', repite: 2, semilla: 3 },
  ],
  marcas,
  piezas: [
    // ---- al fondo, fuera de la ventana ----
    ['piramide', { en: [-4, -0.05, -115], base: 34, alto: 20, color: '#e8c27a' }],
    ['obelisco', { id: 'obelisco', en: [3.6, -0.05, -6.5], escala: 0.4 }],
    ['escritorio_faraon', { id: 'faraon', en: [1.5, -0.05, -6.8], alto: 3.2, escala: 0.9 }],
    ['arbol', { en: [0.2, -0.05, -5.5], tipo: 'palmera', alto: 3.8, semilla: 2 }],
    ['arbol', { en: [5.8, -0.05, -9], tipo: 'palmera', alto: 4.6, semilla: 5 }],
    ['roca', { en: [2.6, -0.05, -5.0], tam: 0.5, color: '#c9a068', semilla: 3 }],

    // ---- pared del fondo ----
    ['ventana', { en: [2.5, 0.9, -3.625], ancho: 2.0, alto: 1.8, marco: '#f6ead0', cortinas: '#b3202c', grosor: 0.25 }],
    ['escritorio_casillero', { en: [-0.3, 0, -3.5], ancho: 2.4, alto: 2.5 }],
    ['estanteria', { en: [-3.9, 0, -3.34], ancho: 1.3, alto: 2.6, baldas: 5, semilla: 3 }],
    ['estanteria', { en: [-2.6, 0, -3.34], ancho: 1.3, alto: 2.6, baldas: 5, semilla: 7 }],
    ['estanteria', { en: [4.05, 0, -3.34], ancho: 0.85, alto: 2.6, baldas: 5, semilla: 11 }],
    ['escritorio_friso', { en: [0, 3.0, -3.5], largo: 9, alto: 0.42 }],
    ['candelabro', { en: [1.15, 0, -3.1], luz: false }],
    ['maceta', { en: [-1.5, 0, -3.1], tipo: 'hojas', alto: 1.0, semilla: 2 }],

    // ---- pared izquierda (mira a +X) ----
    ['estanteria', { en: [-4.34, 0, -2.2], gira: 90, ancho: 1.4, alto: 2.4, baldas: 5, semilla: 5 }],
    ['estanteria', { en: [-4.34, 0, -0.7], gira: 90, ancho: 1.4, alto: 2.4, baldas: 5, semilla: 9 }],
    ['cuadro', { en: [-4.48, 1.9, 1.2], gira: 90, tipo: 'mapa', ancho: 1.3, alto: 1.0, semilla: 2 }],
    ['escritorio_friso', { en: [-4.5, 3.0, 0], gira: 90, largo: 7, alto: 0.42 }],
    ['escritorio_pupitre', { en: [-3.5, 0, 0.1], gira: 24, semilla: 4 }],
    ['taburete', { en: [-3.3, 0, 0.9], gira: 20 }],
    ['jarra', { en: [-4.1, 0, 2.3], tipo: 'anfora' }],

    // ---- pared derecha (mira a -X) ----
    ['puerta_interior', { id: 'puerta', en: [4.625, 0, 0.8], gira: -90, ancho: 0.96, alto: 2.15, color: '#6b3a22', marco: '#f0e0b8' }],
    ['estanteria', { en: [4.34, 0, -2.0], gira: -90, ancho: 1.4, alto: 2.4, baldas: 5, semilla: 13 }],
    ['estanteria', { en: [4.34, 0, 2.3], gira: -90, ancho: 1.0, alto: 2.2, baldas: 4, semilla: 17 }],
    ['tapiz', { en: [4.46, 2.55, 0.8], gira: -90, ancho: 1.0, alto: 0.7, color: '#1f6fd0', color2: '#e3a82a', emblema: 'sol' }],
    ['escritorio_friso', { en: [4.5, 3.0, 0], gira: -90, largo: 7, alto: 0.42 }],
    ['atril', { en: [3.7, 0, -1.2], gira: -20 }],
    ['escritorio_rollos', { en: [3.75, 0, -0.3], n: 6, semilla: 4 }],

    // ---- centro: la mesa ----
    ['alfombra', { en: [0, 0, -0.5], ancho: 4.6, largo: 3.4, color: '#b3202c', borde: '#e3a82a', motivo: '#1f6fd0' }],
    ['mesa', { id: 'mesa_taller', en: [0, 0, -1.0], largo: 3.4, ancho: 1.0, color: '#a9703c' }],
    ['escritorio_libro', { id: 'libro_a', en: [-0.68, 0.78, -1.0], ancho: 1.3, fondo: 0.86, color: '#7a2a1c', fecha: true, semilla: 1 }],
    ['escritorio_libro', { id: 'libro_b', en: [0.68, 0.78, -1.0], ancho: 1.3, fondo: 0.86, color: '#1b4f9a', fecha: false, semilla: 9, hoja: 0 }],
    ['escritorio_tintero', { id: 'tintero', en: [-1.5, 0.78, -1.25] }],
    ['escritorio_pluma', { id: 'pluma', en: [-1.45, 0.8, -0.65], gira: [0, 0, 0], largo: 0.5 }],
    ['libros', { en: [1.45, 0.78, -1.15], n: 5, apilados: true, semilla: 3 }],
    ['escritorio_rollos', { en: [1.48, 0.78, -0.65], n: 3, largo: 0.5, semilla: 8 }],
    ['candelabro', { en: [-1.35, 0.78, -0.95], palmatoria: true, luz: true, fuerza: 0.8, alcance: 3 }],
    ['jarra', { en: [0.0, 0.78, -1.5], tipo: 'jarra', color: '#c0392b' }],

    // ---- en la sala ----
    ['taburete', { en: [1.4, 0, -0.1], gira: 15 }],
    ['taburete', { en: [-0.9, 0, -0.1], gira: -10 }],
    ['lampara', { en: [-1.6, 3.6, -0.5], tipo: 'techo', alto: 0.9, color: '#d9a21b', luz: false }],
    ['lampara', { en: [1.6, 3.6, -0.5], tipo: 'techo', alto: 0.9, color: '#d9a21b', luz: false }],
    ['escritorio_vigas', { en: [0, 3.6, 0], ancho: 9, fondo: 7, n: 5 }],
    ['libros', { en: [-2.7, 0, 2.4], apilados: true, n: 6, semilla: 5 }],
    ['saco', { en: [3.3, 0, 2.6], alto: 0.7, parche: true }],

    // ---- los carteles (cada uno una pieza con id; los planos los mueven con alFotograma) ----
    ['escritorio_cartel', { id: 'cartel_mayo', en: marcas.cartel_mayo, gira: 10, texto: 'MAY 20', colorTexto: '#c0392b', borde: '#7a2a1c' }],
    ['escritorio_cartel', { id: 'cartel_abril', en: marcas.cartel_abril, gira: -8, texto: 'APRIL', colorTexto: '#1f4fb0', borde: '#1f4fb0' }],
    ['escritorio_cartel', { id: 'cartel_enero', en: marcas.cartel_enero, gira: 6, texto: 'JANUARY', colorTexto: '#1d7a43', borde: '#1d7a43' }],
    ['escritorio_cartel', { id: 'cartel_marzo', en: marcas.cartel_marzo, gira: -12, texto: 'MARCH', colorTexto: '#b5560f', borde: '#b5560f' }],
  ],
  banco: {
    centro: [0, 1, 0], amplitud: 8,
    figurantes: [marcas.sabio, marcas.maestro],
    camaras,
    corto: {
      reparto,
      planos: camaras.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores, desenfoque: 0 })),
    },
  },
};
