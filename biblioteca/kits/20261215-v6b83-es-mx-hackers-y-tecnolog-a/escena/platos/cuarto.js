// El cuarto de un chaval de 19 años (Los Ángeles, EE. UU., 2005)
// Pared azul eléctrico, tablones, techo bajo, ventana a la izquierda sobre la cama, escritorio con PC y, en la pared del fondo,
// el televisor-contador (tres copias en el mismo sitio: tv_millon visible; tv_200 y tv_400 ocultas, el plano las alterna con
// alFotograma: `piezas.tv_millon.visible = false; piezas.tv_200.visible = true`).
// Marcas: samy [0.4,0,-1.2], cama [-2.1,0,-1.4], mesa, pc_cerca (la pantalla del pc), tv, centro.
// ids: pc, silla, cama, ventana, escritorio, tv_millon, tv_200, tv_400, mesilla, lampara_pie, papelera. Sin naranja grande: es de Samy.
import '../piezas/cuarto-contador.js';
import '../piezas/cuarto-techo.js';
import '../piezas/cuarto-cacharros.js';
import '../piezas/cuarto-ropa.js';
import '../piezas/palabra-javascript.js';

const SAMY = [0.4, 0, -1.2];
const TV = [-0.75, 1.42, -2.49];

// Cámaras de los planos reales (las usa el banco de pruebas; el montador usa las suyas con las mismas marcas)
const camaras = [
  { pos: [0.0, 1.5, 2.5], mira: [-0.35, 1.45, -2.5], focal: 32 },                    // 1: conjunto frontal (pared del fondo, tele, escritorio, Samy)
  { pos: [-0.7, 1.1, -0.2], mira: [-0.7, 1.08, -2.1], focal: 50 },                            // 2/7: detalle de la pantalla del pc
  { a: 'figurante1', plano: 'americano', lado: 15, focal: 40 },                      // 5: americano de Samy tecleando
  { pos: [1.2, 1.4, 2.2], mira: [-2.0, 1.3, -1.8], focal: 28 },                     // 9: el cuarto con la cama y la ventana (probar con --luz amanecer)
  { a: 'figurante1', plano: 'medio', lado: 8, desplaza: [0.2, -0.04], focal: 28 },                          // 10: medio de Samy con el televisor detrás
];

export default {
  luz: 'interior_frio',
  cielo: { nubes: 4 },
  sala: {
    ancho: 6.4, fondo: 5, alto: 2.6,
    pared: '#2f46c8', pared_izq: '#2b40b8', pared_der: '#3550d0',
    suelo: { tipo: 'tablones', color: '#8c6a52' },
    zocalo: '#e8e3f7', zocaloAlto: 0.14, sombra: true,
    huecos: [{ pared: 'izq', x: -1.4, y: 1.05, ancho: 1.4, alto: 1.25 }],
  },
  fondos: [
    { tipo: 'colinas', distancia: 220, alto: 36, base: -2, color: '#5a5aa8', color2: '#7a6ec0' },
    { tipo: 'ciudad', distancia: 120, alto: 22, base: -1, bruma: 0.45, luces: true, encendidas: 0.5 },
  ],
  marcas: {
    centro: [0, 0, 0],
    samy: SAMY,
    cama: [-2.1, 0, -1.4],
    mesa: [-0.45, 0, -2.1],
    pc_cerca: [-0.7, 1.08, -2.1],     // centro de la pantalla del pc
    pc_frente: [-0.7, 1.1, -0.2],     // dónde poner la cámara para el detalle de la pantalla (mira a pc_cerca)
    tv: [TV[0], TV[1] + 0.49, TV[2]],
  },
  piezas: [
    ['cuarto_techo', { en: [0, 0, 0] }],

    // --- pared del fondo: el televisor-contador (tres copias en el mismo sitio) ---
    ['cuarto_contador', { en: TV, id: 'tv_millon', numero: '1,000,000', rotulo: 'SOLICITUDES DE AMISTAD', acento: '#ffe14a' }],
    ['cuarto_contador', { en: TV, id: 'tv_200', numero: '200', rotulo: 'SOLICITUDES', acento: '#5cf2c2' }],
    ['cuarto_contador', { en: TV, id: 'tv_400', numero: '400', rotulo: 'SOLICITUDES', acento: '#ffe14a' }],
    ['cuarto_poster', { en: [-2.2, 1.6, -2.49], titulo: 'MODO NOCTURNO', c1: '#2a0f5e', c2: '#d7268a', c3: '#ffd23f' }],
    ['cuadro', { en: [1.35, 1.5, -2.49], ancho: 0.95, alto: 0.7, tipo: 'abstracto', marco: '#ffffff', semilla: 6 }],
    ['estante', { en: [1.0, 2.0, -2.49], ancho: 1.2, lleno: true, semilla: 3 }],
    ['cuarto_poster', { en: [2.15, 1.45, -2.49], titulo: 'SKATE', c1: '#0f4f5e', c2: '#1fbf8a', c3: '#ffffff' }],
    ['estanteria', { en: [2.7, 0, -2.3], ancho: 0.9, alto: 1.9, semilla: 4 }],

    // --- el escritorio de Samy ---
    ['escritorio', { en: [-0.45, 0, -2.1], ancho: 1.5, color: '#6d5b86', patas: '#23232c', id: 'escritorio' }],
    ['ordenador', { en: [-0.7, 0.75, -2.15], pantalla: 'texto', texto: 'javascript', acento: '#5cf2c2', fondo: '#07122e', luz: true, fuerza: 1.5, id: 'pc' }],
    ['cuarto_altavoz', { en: [-1.14, 0.75, -2.28] }],
    ['cuarto_altavoz', { en: [0.06, 0.75, -2.3] }],
    ['cuarto_latas', { en: [-1.2, 0.75, -1.93], n: 5 }],
    ['lampara_flexo', { en: [0.2, 0.75, -1.95], color: '#3fb6a8', luz: false, gira: -20 }],
    ['libros', { en: [-0.3, 0.75, -2.35], n: 4, semilla: 3, escala: 0.8 }],
    ['silla_oficina', { en: [-0.95, 0, -1.45], gira: 55, color: '#2a2e48', base: '#14141c', id: 'silla' }],
    ['papelera', { en: [0.7, 0, -2.2], color: '#2a8f6f', papeles: 5, semilla: 2, escala: 1.15, id: 'papelera' }],
    ['regleta', { en: [-0.9, 0.012, -2.4], largo: 0.4 }],
    ['cuarto_cable', { en: [-0.5, 0, -2.4], desde: [0, 0, 0], hasta: [1.5, 0, 0.9], comba: 0.35 }],
    ['cuarto_cable', { en: [-0.95, 0, -2.38], desde: [0, 0, 0], hasta: [-1.0, 0, 0.5], comba: -0.2, color: '#d9d4c4' }],
    ['lampara', { tipo: 'pie', en: [1.85, 0, -2.2], color: '#8a3fd1', luz: true, fuerza: 0.9, alcance: 5, colorLuz: '#ffc9a0', id: 'lampara_pie' }],

    // --- el rincón de la cama, la ventana y el exterior ---
    ['cama', { en: [-2.15, 0, -1.4], ancho: 1.4, largo: 1.9, color: '#a8202e', sabana: '#2a2f6a', madera: '#3b2b4a', almohadas: 2, id: 'cama' }],
    ['cuarto_mesilla', { en: [-2.88, 0, -0.45], hora: '6:40', id: 'mesilla' }],
    ['ventana', { en: [-3.2, 1.05, -1.4], gira: 90, ancho: 1.4, alto: 1.25, marco: '#f3efe6', cortinas: '#7b2d8e', id: 'ventana' }],
    ['cuarto_luz_ventana', { en: [-2.6, 1.6, -1.4], fuerza: 1.7, alcance: 6.5, color: '#ffb676' }],
    ['cuarto_poster', { en: [-3.18, 1.5, 0.9], gira: 90, titulo: 'FIN DEL JUEGO', c1: '#5e0f2a', c2: '#e0262a', c3: '#ffd23f' }],
    ['cuarto_poster', { en: [-3.18, 1.55, 1.75], gira: 90, ancho: 0.5, titulo: 'FUERTE', c1: '#0f2a5e', c2: '#3fb6a8', c3: '#ff7eb6' }],
    ['arbol', { en: [-6.5, 0, -2.8], tipo: 'palmera', alto: 6.5, semilla: 3 }],
    ['arbol', { en: [-8.5, 0, 1.2], tipo: 'palmera', alto: 5.5, semilla: 5 }],
    ['edificio', { en: [-17, 0, -1.4], gira: 90, ancho: 12, fondo: 8, pisos: 5, encendidas: 0.45, color: '#d9a8c8', semilla: 3 }],

    // --- suelo: alfombras, ropa tirada y trastos ---
    ['alfombra', { en: [0.2, 0.015, -0.6], ancho: 3.0, largo: 2.6, color: '#5a2f9a', borde: '#f2e6ff', motivo: '#3c1f78' }],
    ['alfombra', { en: [-1.8, 0.02, 0.05], ancho: 1.6, largo: 1.6, redonda: true, color: '#1f9d8a', borde: '#ffffff', motivo: '#157a6b' }],
    ['cuarto_ropa', { en: [-1.45, 0.02, 0.35] }],
    ['cuarto_pizza', { en: [-2.3, 0.02, 0.2], gira: 25 }],
    ['cuarto_zapatillas', { en: [1.35, 0.015, -1.45], gira: 15 }],
    ['cuarto_zapatillas', { en: [-2.4, 0.02, -0.15], gira: -30, color: '#2f2f3a', suela: '#f3f1ea', cordones: '#f3f1ea' }],
    ['caja', { en: [2.6, 0, -0.95], tam: [0.75, 0.55, 0.6], tipo: 'carton', color: '#a89c8c' }],
    ['caja', { en: [2.62, 0.55, -0.95], tam: [0.6, 0.45, 0.5], tipo: 'carton', color: '#b3a7c4', gira: 12 }],
    ['cuarto_ropa', { en: [2.15, 0.02, -0.2], vaqueros: '#1f2a52', camiseta: '#3fb6a8', calcetin: '#e9e6f2' }],
    ['libros', { en: [1.85, 0, -1.65], n: 6, semilla: 5 }],
    ['maceta', { en: [2.95, 0, 0.7], alto: 0.9, tipo: 'cactus', tiesto: '#e8e3f7' }],
    ['banderines', { en: [-2.35, 2.52, -2.3], largo: 1.9, n: 8, caida: 0.3 }],
    ['lampara', { tipo: 'techo', en: [1.5, 2.6, -0.3], alto: 0.45, color: '#3fb6a8', luz: false }],
  ],
  montar(plato) {
    for (const id of ['tv_200', 'tv_400']) { plato.piezas[id].visible = false; plato.reposo(plato.piezas[id], { visible: false }); }
  },
  banco: {
    centro: [0, 1.2, -1.2],
    amplitud: 6,
    figurantes: [SAMY, [2.9, 0, 1.4]],
    camaras,
    corto: {
      reparto: {
        figurante1: { cuerpo: 'tubo', altura: 1.72, ropa: { color: '#ff7a1a' }, sombrero: 'gorra', pelo: 'corto', colorPelo: '#15121a' },
        figurante2: { cuerpo: 'tubo', ropa: { color: '#d1495b' } },
      },
      planos: camaras.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 },
        actores: {
          figurante1: { en: SAMY, mira: 'izq', pose: 'teclear', expresion: 'pillo' },
          figurante2: { en: [2.9, 0, 1.4], mira: 'izq', pose: 'jarras', expresion: 'neutro', visible: false },
        },
      })),
    },
  },
};
