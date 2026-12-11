// El cuarto de Grant (Tucson, 2019): habitación de adolescente gamer, 6,4 × 5,2 m, tele grande al fondo, escritorio a la
// izquierda, cama a la derecha. Cámaras desde +Z. Luz interior_frio (pantallas y neón).
import '../piezas/habitacion-tele.js';
import '../piezas/habitacion-poster.js';
import '../piezas/habitacion-neon.js';
import '../piezas/habitacion-led.js';
import '../piezas/habitacion-puf.js';
import '../piezas/habitacion-mando.js';
import '../piezas/habitacion-latas.js';
import '../piezas/habitacion-ampliacion.js';

const FZ = -2.6; // cara interior de la pared del fondo
export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 6.4, fondo: 5.2, alto: 2.7,
    pared: '#6b3fd4', pared_der: '#2b52d6', pared_izq: '#7a35c4',
    suelo: '#4b3a9a', techo: '#4a2fb0', zocalo: '#18d0e0', zocaloAlto: 0.1,
    huecos: [{ pared: 'fondo', x: -2.05, y: 1.35, ancho: 1.2, alto: 1.0 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 60, alto: 40, base: -2, luces: true, encendidas: 0.5 }],
  marcas: {
    grant: [-0.5, 0, 0.4], eli: [1.4, 0, 0.6], tele: [0, 0, -2], mesa: [-2, 0, -1.6],
    cama: [2.2, 0, -1.9], reloj: [-0.55, 2.0, -2.58],
  },
  piezas: [
    ['habitacion_ampliacion', { en: [0, 0, 2.6] }],
    // --- pared del fondo ---
    ['ventana', { en: [-2.05, 1.35, FZ], ancho: 1.2, alto: 1.0, cortinas: '#ff3d8b', marco: '#e8e4ff' }],
    ['habitacion_tele', { en: [0, 0, -2.3], id: 'tele' }],
    ['reloj_pared', { en: [-0.55, 2.0, FZ + 0.01], id: 'reloj', anda: true, velocidad: 1, color: '#fff9ea', marco: '#18d0e0' }],
    ['habitacion_neon', { en: [0.7, 1.95, FZ + 0.01], texto: 'PLAY', color: '#ff3df0', ancho: 0.8, alto: 0.32 }],
    ['banderines', { en: [0, 2.56, FZ + 0.03], largo: 6, n: 15, caida: 0.12, colores: ['#ff3d8b', '#3de0ff', '#ffd23f', '#7bff6b', '#ffffff'] }],
    ['habitacion_led', { en: [0, 2.62, FZ + 0.01], largo: 6.4, color: '#ff3dd0' }],
    ['habitacion_poster', { en: [1.65, 1.75, FZ + 0.01], tipo: 'robot' }],
    ['habitacion_poster', { en: [2.6, 1.65, FZ + 0.01], tipo: 'cohete', ancho: 0.6, alto: 0.86 }],
    // escritorio y ordenador
    ['escritorio', { en: [-2.0, 0, -2.2], ancho: 1.5, color: '#e8e4f4', patas: '#2a2a58' }],
    ['ordenador', { en: [-2.1, 0.75, -2.35], pantalla: 'codigo', acento: '#ff5df0', fondo: '#14103a', luz: true, colorLuz: '#a77bff', fuerza: 1.4 }],
    ['telefono', { en: [-1.5, 0.75, -2.0], tumbado: true, alto: 0.34, id: 'movil_mesa', texto: 'CALL', acento: '#5cf2c2', fondo: '#10204a' }],
    ['lampara_flexo', { en: [-2.65, 0.75, -2.3], color: '#ff3d8b', luz: false }],
    ['habitacion_latas', { en: [-1.35, 0.75, -2.35] }],
    ['libros', { en: [-2.7, 0.75, -2.05], n: 3 }],
    ['silla_oficina', { en: [-1.95, 0, -1.2], gira: [0, 200, 0], color: '#e8315b', base: '#1b1b3a' }],
    // cama
    ['cama', { en: [2.2, 0, -1.9], color: '#16bcc4', sabana: '#f4f0ff', madera: '#2a2a58', almohadas: 2 }],
    ['habitacion_latas', { en: [2.95, 0, -0.5], colores: ['#3de0ff', '#ffd23f', '#ff3d8b'] }],
    // estantería y pared derecha
    ['estante', { en: [3.19, 1.5, -0.8], gira: [0, -90, 0], ancho: 1.1, color: '#2a2a58' }],
    ['habitacion_poster', { en: [3.19, 1.85, 0.5], gira: [0, -90, 0], tipo: 'dragon' }],
    ['habitacion_neon', { en: [3.19, 2.2, -1.6], gira: [0, -90, 0], texto: 'LVL UP', color: '#3de0ff', ancho: 0.8, alto: 0.32, luz: false }],
    ['habitacion_led', { en: [3.19, 2.62, 0], gira: [0, -90, 0], largo: 5.2, color: '#3de0ff' }],
    // pared izquierda
    ['habitacion_poster', { en: [-3.19, 1.7, 0.2], gira: [0, 90, 0], tipo: 'onda' }],
    ['habitacion_poster', { en: [-3.19, 1.6, 1.3], gira: [0, 90, 0], tipo: 'cohete', ancho: 0.5, alto: 0.72 }],
    ['habitacion_led', { en: [-3.19, 2.62, 0], gira: [0, 90, 0], largo: 5.2, color: '#ff3dd0' }],
    ['planta', { en: [-2.85, 0, -0.1], alto: 1.2, maceta: '#ffd23f', semilla: 3 }],
    ['lampara', { en: [2.85, 0, 1.4], tipo: 'pie', color: '#ff3d8b', luz: false }],
    // suelo
    ['alfombra', { en: [0.3, 0.015, 0.35], redonda: true, ancho: 3.0, largo: 3.0, color: '#14c1d6', motivo: '#1fd8ee', borde: '#ff3d8b' }],
    ['habitacion_puf', { en: [-2.3, 0, 0.9], color: '#ff9d1e', color2: '#18c8c8' }],
    ['habitacion_puf', { en: [2.3, 0, 2.2], color: '#ff4fa0', color2: '#ffd23f' }],
    ['habitacion_latas', { en: [-0.3, 0.0, 2.4], colores: ['#7bff6b', '#ff3d8b', '#3de0ff'] }],
    ['lampara', { en: [0.6, 2.7, 0.6], tipo: 'techo', alto: 0.5, color: '#ff3d8b', luz: false }],
    ['lampara', { en: [-1.5, 2.7, 1.2], tipo: 'techo', alto: 0.5, color: '#16bcc4', luz: false }],
    ['habitacion_mando', { en: [0.2, 0.025, 1.2], gira: [0, 25, 0] }],
    ['caja', { en: [-1.0, 0, 1.6], tam: [0.45, 0.06, 0.45], tipo: 'carton', gira: [0, 15, 0] }],
    ['habitacion_latas', { en: [0.9, 0.025, 1.7] }],
    ['libros', { en: [2.4, 0, 1.0], n: 4, gira: [0, 40, 0] }],
    ['cubo', { en: [-2.85, 0, 0.9], color: '#6a6a9a', agua: null }],
  ],
  banco: {
    centro: [0, 1.0, -0.5], amplitud: 7,
    figurantes: [[-0.5, 0, 0.4], [1.4, 0, 0.6]],
    camaras: [
      { a: 'figurante1', plano: 'primer', lado: 20, altura: 3, apunta: 0.9, focal: 40 },                   // 1: cara desde la derecha
      { a: 'figurante1', plano: 'americano', lado: 25, altura: 2, focal: 35 },                              // 5: americano de lado
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0, altura: 0, focal: 30 },               // 6: medio de los dos
      { a: 'figurante1', plano: 'primer', lado: -10, altura: 2, apunta: 0.9, focal: 40 },                   // 7: primer frontal
      { pos: [0.3, 1.5, 4.7], mira: [0.3, 1.25, -1.2], focal: 22 },                                          // 9: general
    ],
  },
};
