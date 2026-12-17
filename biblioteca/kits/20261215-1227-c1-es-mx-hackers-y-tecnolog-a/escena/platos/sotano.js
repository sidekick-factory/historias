// sotano — el sótano del club de aficionados (Hamburgo, Alemania Occidental, 1984)
import '../piezas/sotano-rele.js';
import '../piezas/sotano-cables.js';
import '../piezas/sotano-manta.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  suelo: false,
  fondos: [{ tipo: 'colinas', distancia: 160, alto: 18, base: -2 }],
  sala: {
    ancho: 7, fondo: 6, alto: 3,
    pared: { tipo: 'ladrillo', color: '#3f4fb0' },
    suelo: { tipo: 'hormigon', color: '#8d86a6' },
    techo: '#262a63', zocalo: '#e0b84a', zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: 0.3, y: 1.8, ancho: 1.3, alto: 0.7 }],
    sombra: true,
  },
  marcas: {
    mesa: [0, 0, -1.6], melena: [-0.9, 0, -0.5], gafas: [0.9, 0, -0.5], sofa: [-2.2, 0, -2],
    reloj: [2.2, 1.8, -2.95], precio: [1.15, 0.76, -1.75], olivetti: [0, 0.75, -1.6], rele: [0.46, 0.75, -1.66],
    calculadora: [-1.25, 0.76, -1.85], ventana: [0.3, 1.8, -3],
  },
  piezas: [
    ['ventana', { en: [0.3, 1.8, -3], ancho: 1.3, alto: 0.7, marco: '#7a8296', cruz: false, id: 'ventana' }],
    ['alfombra', { en: [0, 0.015, -0.9], escala: 1.0, gira: 0 }],
    ['sotano_cables', { en: [0, 0, -2.96], ancho: 6.4, techo: 3 }],
    ['lampara', { tipo: 'techo', en: [-0.75, 3, -2.0], alto: 0.7, color: '#d94a38', fuerza: 1.6, alcance: 7 }],
    // mesa del portátil
    ['mesa_simple', { en: [0, 0, -1.6], ancho: 3.0, fondo: 0.9, color: '#9a6a3c', id: 'mesa' }],
    ['portatil', { en: [0, 0.75, -1.6], escala: 1.7, texto: 'HASPA', pantalla: 'texto', acento: '#bfffd0', fondo: '#10204a', luz: true, fuerza: 1.1, color: '#8f97aa', id: 'olivetti' }],
    ['sotano_rele', { en: [0.46, 0.75, -1.66], id: 'rele' }],
    ['lampara_flexo', { en: [-0.7, 0.75, -1.9], gira: 14, color: '#f2c230' }],
    ['calculadora', { en: [-1.25, 0.75, -1.85], texto: '13.504', escala: 0.8, gira: 12, id: 'calculadora' }],
    ['cartel_precio', { en: [1.15, 0.75, -1.75], texto: '9,97 DM', gira: -8, id: 'precio' }],
    ['regleta', { en: [0.75, 0.75, -1.95] }],
    ['libros', { en: [-1.35, 0.75, -1.45], n: 5, semilla: 3 }],
    ['libros', { en: [1.3, 0.75, -1.3], n: 3, semilla: 8 }],
    // sofá y pared de la izquierda
    ['sofa', { en: [-2.2, 0, -2.3], color: '#a8453a', cojines: 3 }],
    ['sotano_manta', { en: [-2.2, 0.43, -2.3] }],
    ['cartel', { tipo: 'pared', en: [-2.2, 2.0, -2.99], texto: 'CLUB DEL CAOS', ancho: 2.1, altoCartel: 0.5, fondo: '#d6b11f', colorTexto: '#1a1a22' }],
    ['cuadro', { en: [-3.0, 1.5, -2.99], tipo: 'abstracto' }],
    ['estante', { en: [-3.49, 1.5, -0.9], gira: 90, ancho: 1.4, lleno: true, semilla: 2 }],
    ['estante', { en: [-3.49, 2.05, -0.9], gira: 90, ancho: 1.4, lleno: true, semilla: 5 }],
    ['cubo', { en: [-3.1, 0, -0.4] }],
    // pared de la derecha y fondo
    ['reloj_pared', { en: [2.2, 1.8, -2.99], radio: 0.34, hora: 3.5, anda: true, velocidad: 400, id: 'reloj' }],
    ['estanteria', { en: [3.0, 0, -2.78], ancho: 0.95, alto: 2.3, semilla: 4 }],
    ['pizarra', { en: [3.49, 0.75, -1.3], gira: -90, pie: false, ancho: 1.7, alto: 1.1, semilla: 6 }],
    ['caja', { en: [2.6, 0, -2.35] }],
    ['caja', { en: [2.65, 0.5, -2.35], escala: 0.8 }],
    ['caja', { en: [-0.4, 0, -2.65], escala: 0.9 }],
    ['planta', { en: [3.05, 0, -0.3] }],
  ],
  banco: {
    centro: [0, 1.1, -1.3], amplitud: 7,
    figurantes: [[-0.9, 0, -0.5], [0.9, 0, -0.5]],
    camaras: [
      { a: [0, 1.25, -0.9], alto: 3.2, focal: 28 },             // 1: medio de los dos
      { a: [-0.6, 1.0, -1.0], alto: 2.6, apunta: 0.5, focal: 35 },             // 9/10: medio, empuje
      { a: 'rele', alto: 0.8, lado: -25, altura: 12, focal: 40 },           // 10, 24: detalle del relé
      { a: 'olivetti', alto: 1.0, apunta: 0.7, focal: 40 },                 // 11: la pantalla
      { a: 'precio', alto: 1.9, lado: 10, apunta: 0.5, focal: 40 },         // 12: cartel de precio
      { a: 'reloj', alto: 1.6, focal: 40 },                                 // 13: reloj
      { a: 'sofa', alto: 2.2, lado: 8, apunta: 0.4, focal: 35 },            // 13: durmientes
      { a: [0, 1.3, -1.3], alto: 3.8, focal: 28 },             // 19: medio general
    ],
  },
};
