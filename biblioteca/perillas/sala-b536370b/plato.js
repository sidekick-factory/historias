// La sala-comedor de la casa de un tendero de Evart (Michigan, EE. UU., 2004): papel pintado marrón, mesa larga de comedor, sofá, estantería y ventanas al pueblo; de noche con lámparas y de amanecer con sol rosa.
// Marcas: mesa [-1.1,0,-0.55] (centro de la mesa), tendero [-2.1,0,0.3] y esposa [-0.4,0,0.3] (de pie ante la mesa, el público los ve de frente),
//   pilas [-1.5,0.78,-0.55] (torres de boletos sobre la mesa), billetes [0,0.78,-0.55] (montón de billetes, al otro extremo),
//   montana [2.4,1.9,-0.6] (centro de la cima plana: pies de los personajes), montana_izq [2.0,1.9,-0.6], montana_der [2.8,1.9,-0.6], centro.
// La lupa no es pieza: el objeto `lupa` del kit en la mano del actor. Luz: noche (por defecto) y amanecer (`luz: 'amanecer'` en el plano; para más sol rosa: { base: 'amanecer', sol: { az: 150, el: 10, color: [1, 0.6, 0.55], fuerza: 1.3 } }).
// ids: mesa, pilas (racimo de 7 torres, 0,8 m), billetes (partes.monton: scale.y de 0,05 a 1; 1,2 m en reposo), montana (siempre visible; 1,9 m), techo_lampara, cuadro_familia.
import '../piezas/sala-pila.js';
import '../piezas/sala-billetes.js';
import '../piezas/sala-montana.js';
import '../piezas/sala-vigas.js';

export default {
  luz: { base: 'noche', sol: { az: 205, el: 36, color: [0.5, 0.6, 1.0], fuerza: 0.75 } },
  cielo: { nubes: 0 },
  suelo: false,
  sala: {
    ancho: 9, fondo: 5.6, alto: 4.4,
    pared: { tipo: 'papel', color: '#b8643a', color2: '#9e5230', rayas: 10, metros: 1.5 },
    suelo: { tipo: 'tablones', color: '#8a5530' },
    techo: '#d9b58a',
    zocalo: '#5a3320', zocaloAlto: 0.95,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -3.5, y: 1.0, ancho: 1.5, alto: 1.4 },
      { pared: 'fondo', x: 3.5, y: 1.0, ancho: 1.4, alto: 1.4 },
    ],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 70, alto: 10, base: 0, luces: true, encendidas: 0.35, bruma: 0.3 },
    { tipo: 'colinas', distancia: 180, alto: 40, base: -2, bruma: 0.3 },
  ],
  marcas: {
    centro: [-1.1, 0, -0.5],
    mesa: [-1.1, 0, -0.55],
    tendero: [-2.1, 0, 0.3],
    esposa: [-0.4, 0, 0.3],
    pilas: [-1.5, 0.78, -0.55],
    billetes: [0, 0.78, -0.55],
    montana: [2.4, 1.9, -0.6],
    montana_izq: [2.0, 1.9, -0.6],
    montana_der: [2.8, 1.9, -0.6],
  },
  piezas: [
    // --- alfombra y mesa (la protagonista) ---
    ['alfombra', { en: [-1.1, 0.02, -0.4], ancho: 3.2, largo: 4.6, gira: 90, color: '#a8283a', borde: '#e3b33d', motivo: '#6e1426' }],
    ['mesa', { en: [-1.1, 0, -0.55], largo: 3, ancho: 0.95, mantel: '#243b7a', id: 'mesa' }],
    ['sala_pila', { en: [-1.5, 0.78, -0.55], racimo: 7, alto: 0.8, n: 7, id: 'pilas' }],
    ['sala_billetes', { en: [0, 0.78, -0.55], alto: 1.2, id: 'billetes' }],
    ['lampara_flexo', { en: [-2.4, 0.78, -0.75], gira: 25, fuerza: 1.6, alcance: 4 }],
    ['jarron', { en: [-2.38, 0.78, -0.3], alto: 0.42, color: '#d9892b', franja: '#243b7a' }],
    ['sala_pila', { en: [-0.78, 0.78, -0.25], alto: 0.2, n: 2, tono: 'rosa', semilla: 4 }],
    ['sala_pila', { en: [-2.1, 0.78, -0.35], alto: 0.12, n: 1, tono: 'azul', semilla: 5, gira: 30 }],
    ['calculadora', { en: [0.12, 0.78, -0.2], escala: 0.5, texto: '204.00', gira: -10 }],
    ['lampara', { tipo: 'techo', en: [-1.1, 4.4, -0.55], alto: 1.35, color: '#e0a526', fuerza: 2.2, alcance: 9, id: 'techo_lampara' }],

    // --- sillas de comedor ---
    ['silla', { en: [-2.0, 0, -1.55], color: '#6e3b1d', cojin: '#e0a526' }],
    ['silla', { en: [-0.3, 0, -1.55], color: '#6e3b1d', cojin: '#e0a526', gira: 6 }],
    ['silla', { en: [-3.1, 0, -0.6], color: '#6e3b1d', cojin: '#e0a526', gira: 90 }],

    // --- pared del fondo ---
    ['ventana', { en: [-3.5, 1.0, -2.8], ancho: 1.5, alto: 1.4, cortinas: '#e0a526', cristal: false }],
    ['ventana', { en: [3.5, 1.0, -2.8], ancho: 1.4, alto: 1.4, cortinas: '#e0a526', cristal: false }],
    ['cuadro', { en: [-1.1, 2.75, -2.79], ancho: 1.6, alto: 1.15, tipo: 'retrato', marco: '#e0b03a', semilla: 3, id: 'cuadro_familia' }],
    ['cuadro', { en: [-2.5, 2.7, -2.79], ancho: 0.6, alto: 0.8, tipo: 'paisaje', marco: '#4a2a18', semilla: 7 }],
    ['cuadro', { en: [0.3, 2.7, -2.79], ancho: 0.6, alto: 0.8, tipo: 'retrato', marco: '#4a2a18', semilla: 11 }],
    ['estanteria', { en: [0.85, 0, -2.62], ancho: 1, alto: 2.3, semilla: 2, color: '#7a4624' }],
    ['estanteria', { en: [1.95, 0, -2.62], ancho: 1, alto: 2.3, semilla: 5, color: '#7a4624' }],
    ['reloj_pared', { en: [2.9, 3.2, -2.79], radio: 0.32, hora: 8.4, anda: false, marco: '#4a2a18' }],
    ['sofa', { en: [-3.5, 0, -2.3], ancho: 2, color: '#2f6fb8' }],
    ['mesa_simple', { en: [-4.2, 0, -1.75], ancho: 0.6, fondo: 0.6, alto: 0.6, color: '#6e3b1d', gira: 90 }],
    ['lampara', { tipo: 'mesa', en: [-4.2, 0.6, -1.75], color: '#e0a526', fuerza: 1.4, alcance: 5 }],
    ['lampara', { tipo: 'pie', en: [-2.25, 0, -2.45], color: '#e0a526', fuerza: 1.9, alcance: 7 }],
    ['lampara', { tipo: 'pie', en: [4.2, 0, -2.2], color: '#e0a526', fuerza: 1.6, alcance: 6 }],

    // --- paredes laterales ---
    ['estante', { en: [-4.49, 1.7, -0.2], gira: 90, ancho: 1.2, semilla: 3 }],
    ['estante', { en: [-4.49, 2.3, -0.2], gira: 90, ancho: 1.2, semilla: 4 }],
    ['cuadro', { en: [-4.49, 2.6, 1.1], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#e0b03a', semilla: 9 }],
    ['cuadro', { en: [4.49, 2.3, -0.8], gira: -90, ancho: 0.9, alto: 1.1, tipo: 'retrato', marco: '#e0b03a', semilla: 13 }],
    ['cuadro', { en: [4.49, 2.1, 0.8], gira: -90, ancho: 1.2, alto: 0.8, tipo: 'mapa', marco: '#4a2a18', semilla: 2 }],
    ['maceta', { en: [-4.2, 0, 0.4], alto: 1.3, color: '#2f8a3a', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [4.2, 0, 0.4], alto: 1.2, color: '#2f8a3a', tiesto: '#c9683f', semilla: 5 }],
    ['caja', { en: [-3.6, 0, 1.0], tam: 0.7, tipo: 'carton' }],
    ['caja', { en: [-3.5, 0.7, 0.98], tam: [0.55, 0.45, 0.5], tipo: 'carton', gira: 14 }],
    ['papelera', { en: [3.9, 0, 0.9], color: '#7a3a2a' }],
    ['caja', { en: [1.0, 0, 1.4], tam: 0.55, tipo: 'carton', gira: -8 }],
    ['sala_pila', { en: [1.0, 0.55, 1.4], alto: 0.36, n: 3, tono: 'amarillo', semilla: 6, gira: 12 }],
    ['caja', { en: [-2.9, 0, 1.5], tam: [0.7, 0.4, 0.5], tipo: 'madera', gira: 20 }],

    ['sala_vigas', { en: [0, 0, 0] }],

    // --- montaña de dinero (se ve en el plano final) ---
    ['sala_montana', { en: [2.4, 0, -0.6], id: 'montana' }],
  ],
  banco: {
    centro: [-1.1, 1.0, -0.5],
    amplitud: 6,
    figurantes: [[-2.1, 0, 0.3], [-0.4, 0, 0.3]],
    camaras: [
      { a: [-1.2, 1.1, -0.2], plano: 'conjunto', altura: 8, focal: 35 },
      { a: ['figurante1', 'figurante2'], plano: 'medio', altura: 4, focal: 40 },
      { a: [0, 1.0, -0.55], plano: 'primer', altura: 8, lado: -12, focal: 40 },
      { a: 'figurante1', plano: 'primer', altura: 3, focal: 50 },
      { a: [2.4, 2.3, -0.6], alto: 6.2, altura: -10, focal: 30 },
    ],
  },
};
