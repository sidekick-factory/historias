// La joyería de Tiffany (Nueva York, EE. UU., 1871): sala elegante de 7 × 6 m, paredes azul real con zócalo dorado, suelo de damero, lámpara de araña,
// mostrador de caoba con un costal de gemas abierto y una lupa, vitrinas de cristal, cuadros, reloj, ventana con cortinas y cartel «TIFFANY & CO.».
// Tiffany manda tras el mostrador (fondo); los banqueros, delante a izquierda y derecha. Cámaras desde +Z. Luz: interior_calido.
import '../piezas/joyeria-costal.js';
import '../piezas/joyeria-lupa.js';
import '../piezas/joyeria-mostrador.js';
import '../piezas/joyeria-vitrina.js';
import '../piezas/joyeria-arana.js';
import '../piezas/joyeria-aplique.js';
import '../piezas/joyeria-busto.js';
import '../piezas/joyeria-exhibidor.js';
import reparto from '../reparto.js';

const ORO = '#e0b030';
const marcas = {
  mostrador: [0, 0, -1.2], tiffany: [0, 0, -2.0], banqueros: [-2.0, 0, 0.6], banqueros2: [2.0, 0, 0.6],
  vitrina: [-3, 0, -2.5], puerta: [3.2, 0, 2], costal: [0.45, 1.0, -1.42], lupa: [-0.55, 1.0, -1.1], ventana: [-1.8, 0.9, -3.0], centro: [0, 1.0, -1.2],
};

// Cámaras de los planos reales: 6 (medio de Tiffany; ráfaga a primer) y 21 (primer con la lupa).
const camaras = [
  { a: 'tiffany', alto: 2.7, focal: 36, altura: 10, apunta: 0.65, desplaza: [-0.1, 0] },                                       // plano 6
  { a: 'tiffany', plano: 'primer', focal: 50 },                                      // plano 6, ráfaga a su cara
  { a: 'tiffany', alto: 1.7, apunta: 0.8, lado: -8, focal: 45, ex: { tiffany: { pose: 'alto', objeto: 'lupa', mano: 'izq', expresion: 'sospecha' } } },   // plano 21
  { a: ['tiffany', 'banquero', 'banquero2'], plano: 'conjunto', altura: 1, focal: 35 },
  { a: [0, 1.4, -0.6], alto: 6.2, focal: 30, altura: 1, lado: 14 },
];

export default {
  luz: { base: 'interior_calido', grado: { saturacion: 1.28, contraste: 1.1, vineta: 0.26, resplandor: 0.9 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 7, fondo: 6, alto: 3.4, sombra: true,
    pared: { tipo: 'papel', color: '#2441b8', color2: '#2d52d0', rayas: 10, metros: 1.6 },
    suelo: { tipo: 'baldosa', color: '#f6f0e2', color2: '#1b1826', junta: '#8a7040', n: 4, metros: 2 },
    techo: '#f8ebc0', zocalo: '#d9a52e', zocaloAlto: 0.85,
    huecos: [{ pared: 'fondo', x: -1.8, y: 0.9, ancho: 1.3, alto: 1.6 }, { pared: 'der', x: 2.0, y: 0, ancho: 1.1, alto: 2.2 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 28, alto: 15, base: -1, luces: true, encendidas: 0.5, color: '#8a5a9a', color2: '#c98a6a' }],
  marcas,
  piezas: [
    // ---- suelo, techo ----
    ['alfombra', { en: [0, 0.015, 0.6], ancho: 3.6, largo: 2.5, color: '#b0142f', borde: '#e3b33d', motivo: '#6b0f22' }],
    ['caja', { en: [0, 3.26, -2.94], tam: [6.9, 0.14, 0.12], color: ORO }],
    ['caja', { en: [-3.44, 3.26, 0], tam: [0.12, 0.14, 5.9], color: ORO }],
    ['caja', { en: [3.44, 3.26, 0], tam: [0.12, 0.14, 5.9], color: ORO }],
    ['joyeria_arana', { id: 'arana', en: [0, 3.4, -0.1], alto: 0.85 }],

    // ---- pared del fondo (z = −3) ----
    ['ventana', { en: [-1.8, 0.9, -3.0], ancho: 1.3, alto: 1.6, marco: '#d9a52e', cortinas: '#b0142f' }],
    ['cartel', { id: 'cartel', tipo: 'pared', en: [0, 3.0, -2.97], texto: 'TIFFANY & CO.', ancho: 2.4, altoCartel: 0.38, fondo: '#10205e', colorTexto: '#f4c542' }],
    ['joyeria_aplique', { en: [-0.66, 1.95, -3.0], luz: true }],
    ['joyeria_aplique', { en: [0.66, 1.95, -3.0], luz: true }],
    ['reloj_pared', { en: [1.85, 2.45, -2.98], radio: 0.32, marco: '#d9a52e', anda: false, hora: 10.17 }],
    ['cuadro', { en: [-3.0, 2.8, -2.98], ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#f0c040', semilla: 2 }],
    ['cuadro', { en: [2.95, 2.8, -2.98], ancho: 0.9, alto: 0.7, tipo: 'mapa', marco: '#f0c040', semilla: 6 }],
    ['joyeria_vitrina', { id: 'vitrina', en: [-3.0, 0, -2.72], terciopelo: '#1d34a8', semilla: 1, luz: true }],
    ['joyeria_vitrina', { en: [2.95, 0, -2.72], terciopelo: '#7a1d8e', semilla: 4, luz: false }],
    ['mesa_simple', { en: [1.55, 0, -2.72], ancho: 1.1, fondo: 0.4, alto: 0.85, color: '#7e2a16', mantel: '#b0142f' }],
    ['joyeria_busto', { en: [1.25, 0.85, -2.72], alto: 0.5, color: '#2a3fae', gema: '#ff2d55' }],
    ['joyeria_busto', { en: [1.85, 0.85, -2.72], alto: 0.5, color: '#7a1d8e', gema: '#35e58f' }],
    ['joyeria_exhibidor', { en: [-1.8, 0, -2.6], largo: 1.2, fondo: 0.5, terciopelo: '#7a1d8e', semilla: 2 }],

    // ---- paredes laterales ----
    ['cuadro', { en: [-3.48, 2.0, -0.7], gira: 90, ancho: 1.0, alto: 0.8, tipo: 'retrato', marco: '#f0c040', semilla: 8 }],
    ['joyeria_vitrina', { en: [-3.25, 0, 0.9], gira: 90, terciopelo: '#b0142f', semilla: 7, luz: false }],
    ['joyeria_aplique', { en: [-3.5, 1.9, 1.9], gira: 90, luz: false }],
    ['joyeria_aplique', { en: [3.5, 1.9, -0.8], gira: -90, luz: false }],
    ['cuadro', { en: [3.48, 2.1, 0.5], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#f0c040', semilla: 9 }],
    ['puerta_oficina', { en: [3.62, 0, 2.0], gira: -90, ancho: 0.92, alto: 2.05, color: '#7e2a16', marco: '#d9a52e' }],
    ['cuadro', { en: [3.48, 2.75, 2.0], gira: -90, ancho: 0.8, alto: 0.4, tipo: 'abstracto', marco: '#f0c040', semilla: 3 }],

    // ---- el mostrador y lo que hay encima ----
    ['joyeria_mostrador', { id: 'mostrador', en: [0, 0, -1.2], largo: 2.8 }],
    ['joyeria_costal', { id: 'costal', en: [0.45, 1.0, -1.42], escala: 0.85, luz: true }],
    ['joyeria_lupa', { id: 'lupa', en: [-0.55, 1.01, -1.1], gira: 25 }],
    ['lampara', { en: [-1.1, 1.0, -1.4], tipo: 'mesa', color: '#1b3fa0', luz: false }],
    ['joyeria_busto', { en: [1.15, 1.0, -1.35], alto: 0.4, color: '#b0142f', gema: '#7fe9ff' }],
        ['jarron', { en: [-0.95, 1.0, -1.0], alto: 0.32, color: '#b0142f', franja: ORO, flores: true }],

    // ---- sala: lo de en medio y el primer término ----
    ['joyeria_exhibidor', { id: 'exhibidor', en: [2.85, 0, -0.8], gira: -18, terciopelo: '#0e7a4a', semilla: 3 }],
    ['candelabro', { en: [-2.85, 0, -0.7], luz: false }],
    ['candelabro', { en: [2.7, 0, 1.6], luz: false }],
    ['maceta', { en: [-3.05, 0, 2.2], alto: 1.4, color: '#3fb060', tiesto: '#c9683f', tipo: 'hojas' }],
    ['maceta', { en: [3.1, 0, 0.1], alto: 1.2, color: '#3fb060', tiesto: '#d9a52e', tipo: 'hojas', semilla: 3 }],
    ['mesa_simple', { en: [-2.7, 0, 1.9], redonda: true, ancho: 0.8, alto: 0.7, color: '#7e2a16', mantel: '#b0142f' }],
    ['candelabro', { en: [-2.7, 0.7, 1.9], palmatoria: true, luz: false }],
    ['silla', { en: [-2.1, 0, 2.3], gira: 150, color: '#7e2a16', cojin: '#b0142f' }],
  ],

  banco: {
    centro: [0, 1.3, -1.2], amplitud: 8,
    figurantes: [marcas.tiffany, marcas.banqueros, marcas.banqueros2],
    camaras,
    corto: {
      reparto: { tiffany: reparto.tiffany, banquero: reparto.banquero, banquero2: reparto.banquero2 },
      planos: camaras.map((c, i) => {
        const { ex = {}, ...cam } = c;
        return {
          plato: 'banco', de: i, camara: { ...cam, empuje: 0 },
          actores: {
            tiffany: { en: 'tiffany', mira: 'izq', pose: 'jarras', expresion: 'orgulloso', objeto: null, ...(ex.tiffany || {}) },
            banquero: { en: 'banqueros', mira: 'der', pose: 'abajo', expresion: 'sorpresa' },
            banquero2: { en: 'banqueros2', mira: 'izq', pose: 'abajo', expresion: 'sorpresa' },
          },
        };
      }),
    },
  },
};
