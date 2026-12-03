// Plató «cocina» (plano 16): cocina de casa de los sesenta, cálida, con la botella de aliño GIGANTE en la encimera.
// La botella (id 'botella') se separa con su ayuda: ver piezas/cocina-botella.js
//   alFotograma: (tl, { t, piezas }) => { const b = piezas.botella; b.userData.separa(b, suave(t, T('p155'), T('p155') + 1.4)); }
import '../piezas/cocina-botella.js';
import '../piezas/cocina-mueble.js';
import '../piezas/cocina-nevera.js';
import '../piezas/cocina-fogon.js';
import '../piezas/cocina-alacena.js';
import '../piezas/cocina-azulejos.js';
import '../piezas/cocina-ensaladera.js';

const ZP = -2.5;                 // cara de la pared del fondo
const ENC = 0.92;                // alto de la encimera

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 6, fondo: 5, alto: 3,
    pared: '#f6c93a', suelo: { tipo: 'baldosa', color: '#f6efe2', color2: '#d8433a', junta: '#7a3a3a', n: 4, metros: 1.2 },
    techo: '#fff1cf', zocalo: '#d8433a', zocaloAlto: 0.12,
    huecos: [{ pared: 'fondo', x: 1.75, y: 1.2, ancho: 1.2, alto: 1.0 }, { pared: 'der', x: 0.3, y: 0, ancho: 0.95, alto: 2.05 }],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 70, alto: 14, base: -2, luces: true, encendidas: 0.3 },
    { tipo: 'colinas', distancia: 140, alto: 30, base: -4 },
  ],
  marcas: {
    empleado: [-0.55, 0, -1.4],          // de pie delante de la encimera, a la izquierda de la botella
    botella: [0.35, ENC, -2.2],           // base de la botella, sobre la encimera
  },
  piezas: [
    // --- la botella gigante
    ['cocina-botella', { en: [0.35, ENC, -2.2], id: 'botella' }],
    // --- la pared del fondo: nevera, muebles, cocina de gas, fregadero bajo la ventana
    ['cocina-nevera', { en: [-2.52, 0, -2.13] }],
    ['cocina-mueble', { largo: 0.85, en: [-1.675, 0, -2.19] }],
    ['cocina-fogon', { en: [-0.87, 0, -2.18] }],
    ['cocina-mueble', { largo: 3.47, fregadero: 0.5, en: [1.245, 0, -2.19] }],
    ['cocina-azulejos', { ancho: 3.2, alto: 0.62, en: [-0.5, ENC, ZP] }],
    ['cocina-azulejos', { ancho: 1.88, alto: 0.28, en: [2.04, ENC, ZP] }],
    ['cocina-azulejos', { ancho: 0.6, alto: 0.62, en: [2.68, ENC, ZP] }],
    ['cocina-alacena', { largo: 1.62, alto: 0.72, en: [-1.3, 1.62, ZP] }],
    ['cocina-alacena', { largo: 0.6, alto: 0.72, en: [2.68, 1.62, ZP] }],
    ['cocina-alacena', { largo: 0.8, alto: 0.5, en: [-2.52, 1.9, ZP] }],
    ['ventana', { ancho: 1.2, alto: 1.0, en: [1.75, 1.2, ZP], cortinas: '#e2453b' }],
    ['reloj_pared', { radio: 0.22, hora: 7.4, en: [0.35, 2.42, ZP + 0.01], color: '#fff9ea', marco: '#d8433a' }],
    ['estante', { ancho: 0.9, en: [-0.95, 2.52, ZP + 0.01], lleno: false, color: '#b9783f' }],
    ['jarra', { en: [-1.25, 2.53, -2.38] }],
    ['jarra', { tipo: 'jarra', color: '#3d7fd9', en: [-0.85, 2.53, -2.38] }],
    ['jarron', { alto: 0.3, color: '#ffffff', franja: '#3d7fd9', flores: false, en: [-0.55, 2.53, -2.38] }],
    // --- cosas sobre la encimera
    ['cocina-ensaladera', { en: [1.0, ENC, -2.12] }],
    ['cocina-tostadora', { en: [2.62, ENC, -2.3] }],
    ['jarra', { en: [-1.85, ENC, -2.3], color: '#f2c230' }],
    ['libros', { n: 2, en: [-1.5, ENC, -2.3], semilla: 3 }],
    ['maceta', { alto: 0.35, tiesto: '#d8433a', en: [1.75, 1.22, -2.38] }],
    ['cubo', { alto: 0.3, color: '#3d7fd9', agua: null, en: [-2.65, 1.75, -2.2] }],
    // --- paredes laterales
    ['puerta_interior', { en: [3.0, 0, 0.3], gira: -90, color: '#e2453b' }],
    ['cuadro', { ancho: 0.7, alto: 0.5, tipo: 'paisaje', en: [-2.99, 1.7, -0.3], gira: 90, semilla: 4 }],
    ['estante', { ancho: 1.0, en: [-2.99, 1.45, 0.9], gira: 90, lleno: true, semilla: 2 }],
    ['planta', { alto: 1.0, en: [-2.6, 0, 1.6], maceta: '#3d7fd9' }],
    // --- la mesa de la cocina (primer término, a la derecha)
    ['mesa_simple', { redonda: true, ancho: 1.0, mantel: '#e85a8a', en: [1.8, 0, 0.9] }],
    ['silla', { color: '#d8433a', en: [1.8, 0, 1.75], gira: 180 }],
    ['silla', { color: '#d8433a', en: [1.0, 0, 0.8], gira: 90 }],
    ['jarron', { alto: 0.35, color: '#f2c230', en: [1.8, 0.75, 0.9] }],
    ['alfombra', { ancho: 0.8, largo: 1.2, color: '#3d7fd9', borde: '#f2c230', motivo: '#2456c8', en: [1.75, 0.01, -1.45], gira: 90 }],
    ['cubo', { alto: 0.34, color: '#9aa4b2', agua: null, en: [-2.0, 0, -1.6] }],
    ['papelera', { color: '#d8433a', en: [2.7, 0, -1.6] }],
    // --- la luz
    ['lampara', { tipo: 'techo', alto: 0.7, color: '#e2453b', fuerza: 2.0, alcance: 7, en: [0.9, 3, -0.4] }],
  ],
  banco: {
    centro: [0, 0, -1.6],
    figurantes: [[-0.55, 0, -1.4], [2.3, 0, 0.0]],
    camaras: [
      { a: [-0.1, 0.65, -1.8], alto: 3.2, lado: 0, altura: 6, focal: 35 },             // medio al empleado y la botella
      { a: 'botella', alto: 1.25, apunta: 0.42, lado: 0, altura: 4, focal: 50 },               // detalle de la botella
      { a: 'botella', alto: 1.5, apunta: 0.5, lado: -12, altura: 3, focal: 50 },       // detalle con toda la botella
      { pos: [1.7, 1.65, 2.3], mira: [-0.4, 1.15, -2.0], focal: 24 },                  // general de la cocina
    ],
  },
};
