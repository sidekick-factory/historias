// Plató «trastienda»: el cuarto trasero del edificio viejo de un banco, convertido en taller de estafador (Muncie, Indiana, EE. UU., 1920).
// Ladrillo viejo, tablones, una ventana pequeña con la luz de la tarde, la pila de costales ya rotulados MERCHANTS NATIONAL BANK,
// el caballete con la plantilla, cubos de pintura roja y negra, barriles de rondanas de acero y la mesa de trabajo con el costal abierto.
// Planos 5 (americano al pintor, pila detrás) y 6 (detalle del costal abierto y el cubo, ligera picada). Luz interior_calido.
import '../piezas/trastienda-costal-rotulado.js';
import '../piezas/trastienda-costal-abierto.js';
import '../piezas/trastienda-rondanas.js';
import '../piezas/trastienda-caballete.js';
import '../piezas/trastienda-brocha.js';
import '../piezas/trastienda-lona.js';

const MESA_Y = 0.78;

// La pila de costales rotulados: pirámide contra la pared del fondo (z = -3,3), cada uno con su leve desorden.
const costales = [];
{
  const filas = [[0, [-3.0, -2.2, -1.4, -0.6, 0.2]], [0.5, [-2.6, -1.8, -1.0, -0.2]], [1.0, [-2.2, -1.4, -0.6]], [1.5, [-1.8, -1.0]], [2.0, [-1.4]]];
  const tonos = ['#d9b678', '#cfa863', '#e0c188', '#d4b070'];
  let k = 0;
  for (const [y, xs] of filas) for (const x of xs) {
    const o = { en: [x + ((k * 37) % 7 - 3) * 0.008, y, -3.3 + ((k * 11) % 5) * 0.012], gira: [0, 0, ((k * 53) % 9 - 4) * 0.7], color: tonos[k % 4], semilla: k + 1 };
    if (k === 6) o.id = 'costal_pintado';
    costales.push(['trastienda_costal_rotulado', o]);
    k++;
  }
}

const CAMARAS = [
  // plano 5: americano al pintor con la pila detrás, algo desde la izquierda
  { a: 'pintor', plano: 'americano', apunta: 0.5, lado: -12, altura: 4, focal: 35, desplaza: [-0.05, 0] },
  // plano 6: primer plano al costal abierto y al cubo, ligera picada
  { pos: [0.95, 1.85, 0.05], mira: [1.7, 0.95, -2.0], focal: 38 },
];

export default {
  luz: { base: 'interior_calido', sol: { az: 150, el: 26, color: [1.0, 0.72, 0.42], fuerza: 1.15 }, grado: { vineta: 0.26, saturacion: 1.12 } },
  sala: {
    ancho: 7.2, fondo: 7, alto: 3.1,
    pared: { tipo: 'ladrillo', color: '#b4573b', junta: '#6a3a30', metros: 1.7 },
    suelo: { tipo: 'tablones', color: '#9a6a3c', junta: '#3a2418', tablas: 6, metros: 1.8 },
    techo: '#7a4c34',
    zocalo: '#3a2a26', zocaloAlto: 0.28,
    huecos: [{ pared: 'fondo', x: 2.3, y: 1.3, ancho: 1.0, alto: 1.15 }],
    sombra: true,
  },
  marcas: {
    centro: [0, 0, 0.6],
    pintor: [-0.7, 0, -0.4],      // delante de la pila, a la izquierda del caballete, con la plantilla
    pila: [-2.1, 0, -1.2],        // frente a la pila de costales
    mesa: [1.6, 0, -1.0],         // junto a la mesa de trabajo, ante el costal abierto (a su izquierda)
    cubo: [2.25, 0, -1.05],       // a la derecha del costal abierto: el estafador vierte desde aquí mirando a 'izq'
  },
  piezas: [
    // ---- fondo: la pared, la ventana y la pila ----
    ['ventana', { en: [2.3, 1.3, -3.49], ancho: 1.0, alto: 1.15, marco: '#5a3a24' }],
    ...costales,
    ['fardo', { en: [3.0, 0, -3.0], n: 4, color: '#d2b38a', semilla: 3 }],
    ['escalera_mano', { en: [3.35, 0, -3.35], alto: 2.7, ancho: 0.5, color: '#b98a55' }],
    ['reloj_pared', { en: [-0.6, 2.85, -3.49], radio: 0.2, hora: 4.1, anda: false, marco: '#3a2a26' }],
    // ---- pared izquierda: puerta al banco, cajas y estante ----
    ['puerta_interior', { en: [-3.59, 0, 0.4], gira: 90, color: '#5a3a24', marco: '#8a6a44', ancho: 1.0, alto: 2.2 }],
    ['cartel', { tipo: 'pared', texto: 'PRIVADO', ancho: 0.7, altoCartel: 0.2, en: [-3.57, 2.45, 0.4], gira: 90, fondo: '#2a2a30', colorTexto: '#f2c230' }],
    ['caja', { en: [-3.1, 0, -1.9], tam: [0.8, 0.6, 0.7], tipo: 'madera', gira: 8 }],
    ['caja', { en: [-3.12, 0.6, -1.88], tam: [0.6, 0.5, 0.55], tipo: 'madera', gira: -6 }],
    ['caja', { en: [-2.95, 0, -0.9], tam: [0.55, 0.45, 0.5], tipo: 'madera', gira: -14 }],
    ['estante', { en: [-3.59, 1.55, -0.4], gira: 90, ancho: 1.4, lleno: true, semilla: 3 }],
    ['cubo', { en: [-3.2, 0, 1.55], agua: null, color: '#6a7a92' }],
    // ---- barriles de rondanas: uno detrás del caballete y dos en la pared derecha ----
    ['trastienda_rondanas', { en: [0.75, 0, -2.75], n: 50, ancho: 0.33, alto: 0.22, gira: 70 }],
    ['trastienda_rondanas', { en: [3.0, 0, -0.35], id: 'rondanas', n: 52, ancho: 0.33, alto: 0.22 }],
    ['trastienda_rondanas', { en: [3.05, 0, 0.5], n: 44, ancho: 0.32, alto: 0.2, gira: 40 }],
    ['estante', { en: [3.59, 1.7, -1.5], gira: -90, ancho: 1.2, lleno: true, semilla: 5 }],
    // ---- el rincón del pintor ----
    ['trastienda_lona', { en: [-0.1, 0, -0.95], ancho: 2.5, largo: 1.9 }],
    ['trastienda_caballete', { en: [0.15, 0, -1.2], id: 'caballete' }],
    ['cubo', { en: [0.95, 0, -0.85], id: 'cubo_rojo', agua: '#d4242c', color: '#8a96a8', alto: 0.34 }],
    ['cubo', { en: [1.2, 0, -0.62], agua: '#15100d', color: '#8a96a8', alto: 0.34 }],
    ['trastienda_brocha', { en: [0.95, 0.3, -0.85], gira: [0, 0, -22], pintura: '#d4242c' }],
    ['trastienda_brocha', { en: [1.2, 0.3, -0.62], gira: [0, 0, 18], pintura: '#15100d' }],
    ['trastienda_brocha', { en: [0.6, 0.7, -0.95], gira: [-70, 0, 0], pintura: '#15100d' }],
    ['cubo', { en: [-1.85, 0, -0.35], agua: '#15100d', color: '#8a96a8' }],
    ['saco', { en: [-1.1, 0, -2.3], alto: 0.75, tumbado: true, color: '#cfa863' }],
    ['trastienda_costal_rotulado', { en: [-2.3, 0, -2.5], gira: [0, 18, 0], semilla: 12 }],
    ['trastienda_costal_rotulado', { en: [-2.12, 0.5, -2.45], gira: [0, -10, 0], semilla: 13, color: '#cfa863' }],
    // ---- la mesa de trabajo (z = -2,0) ----
    ['mesa', { en: [2.1, 0, -2.0], id: 'mesa', largo: 2.5, ancho: 1.0, color: '#8a5a34' }],
    ['trastienda_costal_abierto', { en: [1.75, MESA_Y, -2.0], gira: [0, -24, 0], id: 'costal_abierto', llenura: 8 }],
    ['cubo', { en: [1.2, MESA_Y, -1.85], id: 'cubo', agua: '#9aa3b2', color: '#8a96a8', alto: 0.34 }],
    ['trastienda_rondanas', { en: [1.2, MESA_Y + 0.25, -1.85], barril: false, n: 30, ancho: 0.15, alto: 0.12 }],
    ['caja', { en: [2.85, MESA_Y, -2.15], tam: [0.4, 0.28, 0.32], tipo: 'madera', gira: 12 }],
    ['caja', { en: [2.4, MESA_Y, -2.25], tam: [0.34, 0.2, 0.3], tipo: 'carton', gira: -10 }],
    ['contrato', { en: [2.3, MESA_Y + 0.01, -1.7], tumbado: true, gira: [0, 20, 0] }],
    ['libros', { en: [2.85, MESA_Y + 0.28, -2.15], n: 3, semilla: 4 }],
    // ---- luces colgantes ----
    ['lampara', { tipo: 'techo', en: [2.0, 3.1, -1.7], alto: 0.75, color: '#c0561e', fuerza: 2.2, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [-2.3, 3.1, -1.3], alto: 0.7, color: '#c0561e', fuerza: 2.0, alcance: 6.5 }],
  ],
  banco: {
    centro: [0.3, 1.0, -1.2],
    amplitud: 6,
    figurantes: [[-0.7, 0, -0.4], [2.25, 0, -1.05]],
    camaras: CAMARAS,
    corto: {
      duracion: CAMARAS.length,
      reparto: {
        pintor: { cuerpo: 'tubo', ropa: { color: '#c9b79a', patron: 'delantal', color2: '#a63d2f' }, sombrero: 'gorra', pelo: 'corto' },
        estafador: { cuerpo: 'tubo', altura: 1.75, ropa: { color: '#8a3fd1', patron: 'traje', color2: '#f2c230', corbata: '#f2c230' }, sombrero: 'sombrero', cejas: 'gruesas' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: i === 0
          ? { pintor: { en: 'pintor', mira: 'der', objeto: 'cubo', pose: 'sostener', expresion: 'serio' }, estafador: { en: 'pila', mira: 'der', expresion: 'pillo', pose: 'brazos_cruzados' } }
          : { estafador: { en: 'cubo', mira: 'izq', objeto: 'cubo', pose: 'sostener', expresion: 'pillo' } },
      })),
    },
  },
};
