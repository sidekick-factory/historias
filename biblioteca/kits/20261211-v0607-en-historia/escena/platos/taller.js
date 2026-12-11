// taller — el taller del pintor (Ámsterdam, 1937): sala de 8,6 × 12 × 3,4 m, paredes teal, ventanal al canal, caballete con el
// «Vermeer», horno de ladrillo con termómetro, mesa de pigmentos con pan agrietado y rodillo. Luces: dia (ventanal con sol) y noche
// (el horno, una lámpara de techo y un flexo dan el único calor).
// Marcas (x, y, z): caballete [-1.8,0,-2.3], pintor [-0.6,0,-1.0], puerta [0.3,0,-5.8], mesa [2.4,0,-2.6], horno [2.6,0,-4.6],
// delante_horno [1.6,0,-3.6], pan [2.3,0.95,-2.6]; extras: entrada, rodillo, frasco, cubo, tras_mesa, cuadro_grietas.
import '../piezas/cuadro_vermeer.js';
import '../piezas/taller-horno.js';
import '../piezas/taller-pan.js';
import '../piezas/taller-rodillo.js';
import '../piezas/taller-frasco.js';
import '../piezas/taller-tarros.js';
import '../piezas/taller-lienzos.js';
import '../piezas/taller-bocetos.js';
import '../piezas/taller-vigas.js';
import '../piezas/taller-manchas.js';

const MESA_Y = 0.93;
const W = 8.6, D = 12, H = 3.4;

// Cámaras reales de los planos (con los figurantes de la escala en cada una).
const camaras = [
  { nombre: 'cuadro', pos: [-1.1, 1.5, 0.9], mira: [-1.8, 1.45, -2.3], focal: 40, fig: [[-0.55, 0, -1.4], [0.9, 0, -3.2]] },
  { nombre: 'puerta', pos: [0.0, 1.5, 1.8], mira: [0.3, 1.15, -5.8], focal: 28, fig: [[-0.05, 0, -4.6], [0.75, 0, -4.1]] },
  { nombre: 'horno', pos: [-1.3, 1.85, 0.3], mira: [2.5, 0.95, -4.3], focal: 32, fig: [[1.6, 0, -3.6], [0.5, 0, -4.4]] },
  { nombre: 'mesa', pos: [1.55, 1.6, -0.5], mira: [2.55, 0.95, -2.6], focal: 40, fig: [[2.2, 0, -3.6], [0.6, 0, -1.6]] },
];
const actoresDe = (f) => ({
  figurante1: { en: f[0], mira: 'der', pose: 'jarras', expresion: 'neutro' },
  figurante2: { en: f[1], mira: 'izq', pose: 'saludar', expresion: 'contento' },
});

export default {
  luz: { base: 'dia', sol: { az: 262, el: 34 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: W, fondo: D, alto: H, sombra: true,
    pared: '#6db4b0', pared_fondo: '#78bcb6',
    suelo: { tipo: 'tablones', color: '#a9743d', metros: 1.8 },
    techo: '#cfdad4', zocalo: '#2f6f78', zocaloAlto: 0.85,
    huecos: [
      { pared: 'fondo', x: -3.0, y: 0.95, ancho: 1.6, alto: 1.9 },
      { pared: 'fondo', x: 0.3, y: 0, ancho: 0.95, alto: 2.05 },
      { pared: 'izq', x: -2.3, y: 0.9, ancho: 1.9, alto: 2.0 },
    ],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 60, alto: 12, base: -2, color: '#c47a5a', color2: '#e8c9a0', bruma: 0.3, semilla: 4 },
    { tipo: 'colinas', distancia: 200, alto: 30, base: -4, color: '#9aa8c4', bruma: 0.5, semilla: 9 },
  ],
  marcas: {
    centro: [0, 0, -2.5],
    caballete: [-1.8, 0, -2.3], pintor: [-0.6, 0, -1.0], puerta: [0.3, 0, -5.8], mesa: [2.4, 0, -2.6],
    horno: [2.6, 0, -4.6], delante_horno: [1.6, 0, -3.6], pan: [2.3, 0.95, -2.6],
    entrada: [0.3, 0, -5.0], tras_mesa: [2.2, 0, -3.5], rodillo: [2.8, 0.95, -2.35], frasco: [3.25, 0.95, -2.4],
    cubo: [3.55, 0.95, -2.6], cuadro_grietas: [3.0, 1.0, -2.85],
  },
  piezas: [
    // --- el caballete con el Vermeer (de frente) y otro vacío al fondo ---
    ['caballete', { en: [-1.8, 0, -2.3], escala: 1.18, id: 'cuadro', cuadro: true }],
    ['caballete', { en: [-3.5, 0, -3.5], gira: 22, escala: 1.05, id: 'caballete_vacio', cuadro: true, vacio: true }],
    ['alfombra', { en: [-1.1, 0.012, -1.6], ancho: 3.0, largo: 3.6, color: '#8a3a4a', borde: '#e8dcc0', motivo: '#c4586a' }],
    ['taller_manchas', { en: [-1.9, 0, -1.9], ancho: 3.4, fondo: 2.6, n: 22, semilla: 5 }],
    ['taburete', { en: [-0.75, 0, -2.45], color: '#b98a55' }],
    ['cubo', { en: [-2.85, 0, -1.7], agua: '#7a3fb0', color: '#c0c6d6' }],
    ['cubo', { en: [-2.5, 0, -1.45], agua: '#e0452e', alto: 0.28, color: '#a8aec2' }],
    // --- fondo: ventanal, puerta, reloj, bocetos ---
    ['ventana', { en: [-3.0, 0.95, -6.125], ancho: 1.6, alto: 1.9, grosor: 0.25, cortinas: '#c4452e' }],
    ['puerta_interior', { en: [0.3, 0, -6.125], ancho: 0.95, alto: 2.05, color: '#b0432e', marco: '#f0e6d0', abierta: 75, id: 'puerta_fondo' }],
    ['reloj_pared', { en: [0.3, 2.75, -5.99], radio: 0.28, anda: false, hora: 10.17, marco: '#2f4a52' }],
    ['taller_bocetos', { en: [-0.95, 1.7, -6.0], n: 6 }],
    ['taller_bocetos', { en: [3.7, 1.95, -6.0], n: 5 }],
    ['planta', { en: [-3.95, 0, -5.5], alto: 1.5, maceta: '#d9573a', color: '#2f9e55' }],
    ['escalera_mano', { en: [3.95, 0, -4.6], alto: 3.0, inclina: 14, color: '#b98a55' }],
    ['taller_lienzos', { en: [-1.15, 0, -5.95], n: 5 }],
    // --- pared izquierda: ventanal con sol, estantería, lienzos, cuadros ---
    ['ventana', { en: [-4.425, 0.9, -2.3], gira: 90, ancho: 1.9, alto: 2.0, grosor: 0.25, cortinas: '#c4452e' }],
    ['estanteria', { en: [-4.1, 0, -4.6], gira: 90, ancho: 1.3, alto: 2.2, fondo: 0.34, semilla: 4 }],
    ['taller_tarros', { en: [-4.05, 2.2, -4.6], gira: 90, n: 7, mortero: false, semilla: 2 }],
    ['taller_lienzos', { en: [-4.28, 0, -0.4], gira: 90, n: 6 }],
    ['cuadro', { en: [-4.28, 1.9, -0.9], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#6e4a2c', semilla: 3 }],
    ['silla', { en: [-3.3, 0, -0.6], gira: 60, color: '#d9573a' }],
    // --- pared derecha ---
    ['estante', { en: [4.3, 1.9, -1.5], gira: -90, ancho: 1.3, lleno: true, semilla: 2 }],
    ['cuadro', { en: [4.28, 1.45, -3.3], gira: -90, ancho: 0.8, alto: 1.0, tipo: 'paisaje', marco: '#c9962f', semilla: 7 }],
    ['caja', { en: [3.8, 0, -0.7], tam: [0.7, 0.55, 0.55], tipo: 'madera' }],
    ['caja', { en: [3.85, 0.55, -0.7], tam: 0.45, tipo: 'carton', gira: 20 }],
    ['maceta', { en: [3.75, 0, 0.4], alto: 1.2, tiesto: '#2f6f78', color: '#4faa3c' }],
    ['libros', { en: [-3.5, 0, 0.8], n: 6, semilla: 4 }],
    // --- horno ---
    ['taller_horno', { en: [2.6, 0, -4.6], id: 'horno', abierta: 100, grados: '100°', techo: H, fuerza: 1.9 }],
    ['barril', { en: [0.95, 0, -5.4], alto: 0.9, radio: 0.34 }],
    ['saco', { en: [1.15, 0, -4.7], alto: 0.75, color: '#d9b98a' }],
    // --- mesa de pigmentos y de amasado ---
    ['mesa', { en: [2.4, 0, -2.6], largo: 2.6, ancho: 0.95, alto: MESA_Y, color: '#a56c3a', id: 'mesa_taller' }],
    ['taller_tarros', { en: [1.65, MESA_Y, -2.9], n: 5, mortero: false, semilla: 0 }],
    ['cubo', { en: [3.55, MESA_Y, -2.6], alto: 0.3, agua: '#1f5fd0', color: '#8f98ae', id: 'cubo' }],
    ['taller_pan', { en: [2.3, 0.95, -2.6], id: 'pan' }],
    ['taller_rodillo', { en: [2.8, 0.95, -2.35], id: 'rodillo' }],
    ['taller_frasco', { en: [3.25, 0.95, -2.4], id: 'frasco' }],
    ['caja', { en: [3.05, MESA_Y, -3.0], tam: [0.5, 0.25, 0.2], tipo: 'madera' }],
    ['cuadro_vermeer', { en: [3.05, 1.2, -2.86], gira: [-8, 0, 0], ancho: 0.5, alto: 0.6, grietas: true, id: 'cuadro_grietas' }],
    ['lampara_flexo', { en: [1.25, MESA_Y, -2.8], color: '#2fa8a0', fuerza: 1.6, alcance: 4 }],
    ['taburete', { en: [1.4, 0, -1.7], color: '#8a4a28' }],
    // --- luz y techo ---
    ['lampara', { en: [-1.4, H - 0.17, -0.9], alto: 0.7, color: '#d9573a', fuerza: 1.9, alcance: 7 }],
    ['banderines', { en: [-3.4, 3.0, -4.0], gira: 0, largo: 4.2, caida: 0.5, colores: ['#d62f3a', '#2a55d6', '#f4efe0', '#2fa866', '#8a3fc0', '#ff7a1c'] }],
    ['taller_vigas', { en: [0, 0, 0], ancho: W, fondo: D, alto: H, n: 6 }],
  ],
  banco: {
    centro: [0.5, 0, -3], amplitud: 12,
    camaras: camaras.map(({ pos, mira, focal }) => ({ pos, mira, focal })),
    corto: {
      planos: camaras.map((c, i) => ({ plato: 'banco', de: i, desenfoque: 0, camara: { pos: c.pos, mira: c.mira, focal: c.focal, empuje: 0 }, actores: actoresDe(c.fig) })),
    },
  },
};
