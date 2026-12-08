// Plató «guarida»: apartamento del espía en Hannover, de noche (planos 11, 20 y 21 del vídeo de hackers).
// Sala de 7 × 6,8 m (alto 2,75): pared azul-violeta, ventana con la ciudad nocturna, escritorio con el monitor grande de
// frente (pantalla_hess: panel «ACCESS GRANTED · U.S. ARMY»), pared de monitores «U.S. ARMY / NAVY / AIR FORCE», reloj rápido,
// cartel «HANNOVER · GERMANY» y un cable telefónico negro grueso que entra por la puerta de la pared derecha, serpentea por
// el suelo y sube a un módem con pilotos. `pantalla_sdinet` (papeleo) está oculta en reposo, 1 cm por delante de pantalla_hess.
// Adaptado de la biblioteca (plato-guarida-f708edabf6).
import '../piezas/guarida-monitor.js';
import '../piezas/guarida-cable.js';
import '../piezas/guarida-modem.js';
import '../piezas/guarida-pizza.js';
import '../piezas/guarida-extension.js';
import '../piezas/guarida-teclado.js';
import '../piezas/guarida-taza.js';
import '../piezas/guarida-led.js';

const W = 7, D = 6.8, H = 3.3;
const ZF = -D / 2 - 0.125;        // eje del muro del fondo
const XD = W / 2 + 0.125;         // eje del muro derecho
const ZP = 2.9;                   // z de la puerta de la pared derecha

// ruta del cable en el mundo (arranca en el pasillo, pasa por la marca puerta_cable y sube al módem)
const CABLE = [
  [4.3, 0.045, ZP], [3.5, 0.045, ZP], [2.6, 0.045, 3.0], [2.9, 0.045, 2.0], [2.2, 0.045, 1.2], [3.0, 0.045, 0.2],
  [2.45, 0.045, -0.7], [2.55, 0.045, -1.7], [2.2, 0.045, -2.5], [1.8, 0.045, -2.2], [1.6, 0.4, -1.82], [1.57, 0.74, -1.77],
  [1.42, 0.80, -1.74], [1.3, 0.79, -1.74],
];

// las cámaras de los planos reales (11: pantalla en conjunto y espía en medio; 20: pantalla/espía pegados al monitor con
// «SDInet»; 21: reloj en detalle y espía en primer plano). `sdinet: true` solo es para el banco.
const CAMARAS = [
  { a: 'pantalla_hess', plano: 'conjunto', lado: -10 },                          // plano 11
  { a: 'figurante1', plano: 'medio' },                                            // plano 11 (p90)
  { a: 'pantalla_sdinet', plano: 'medio', lado: 8, sdinet: true },                // plano 20
  { a: ['figurante1', 'pantalla_sdinet'], plano: 'medio', lado: 8, sdinet: true },   // plano 20 (con espía)
  { a: 'reloj_guarida', plano: 'detalle' },                                       // plano 21
  { a: 'figurante1', plano: 'primer' },                                           // plano 21 (p162)
  { a: 'pantalla', plano: 'conjunto', lado: -10 },                                // plano 11 tal cual lo pide la tabla (marca)
  { pos: [0.5, 1.4, 4.4], mira: [0.4, 1.3, -1.6], focal: 24 },                    // general
];

export default {
  luz: {
    base: 'noche',
    sol: { az: 150, el: 30, fuerza: 0.8, color: [0.55, 0.62, 1.0] },        // luna por la ventana
    ambiente: { cielo: [0.22, 0.22, 0.52], suelo: [0.2, 0.15, 0.36] },
    tarjeta: { dir: 0.6, amb: 2.8 },
    puntuales: 1.15,
    grado: { exposicion: 1.12, saturacion: 1.3, contraste: 1.12, vineta: 0.26, resplandor: 1.0 },
  },
  cielo: { nubes: 2 },
  sala: {
    ancho: W, fondo: D, alto: H,
    pared: { tipo: 'papel', color: '#4b3d9c', color2: '#5d49bd', rayas: 10, metros: 1.8 },
    suelo: { tipo: 'tablones', color: '#8a6a9a' },
    techo: { tipo: 'baldosa', color: '#3b3f94', color2: '#2d3175', junta: '#1b1e52', metros: 1.2 },
    zocalo: '#8d5fd1', zocaloAlto: 0.16,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -2.6, y: 1.0, ancho: 1.4, alto: 1.3 },
      { pared: 'der', x: ZP, y: 0, ancho: 0.95, alto: 2.1 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 36, base: -16, color: '#3f4fb0', luces: true, encendidas: 0.5, semilla: 4 },
    { tipo: 'ciudad', distancia: 55, alto: 18, base: -10, color: '#5a3f9c', luces: true, encendidas: 0.55, semilla: 2 },
  ],
  marcas: {
    centro: [0.3, 0, -1.2],
    escritorio: [-0.6, 0, -1.6],
    pantalla: [0.2, 1.26, -1.86],   // centro real de la pantalla grande
    kgb: [2.0, 0, -0.8],
    puerta_cable: [2.6, 0, 3.0],
    modem: [1.05, 0.75, -1.75],
    reloj: [-1.15, 2.05, -3.385],
    cartel: [0.5, 2.5, -3.385],
  },
  montar(plato) {
    const p = plato.piezas.pantalla_sdinet;
    p.visible = false;
    plato.reposo(p, { visible: false });
  },
  piezas: [
    // ---- lo de fuera, visto por la ventana ----
    ['rascacielos', { en: [-9, -20, -40], pisos: 20, encendidas: 0.6, color: '#4a5ec0', semilla: 3 }],
    ['edificio', { en: [-2, -9, -26], ancho: 10, fondo: 8, pisos: 7, encendidas: 0.55, color: '#7a5fc0', semilla: 5 }],
    ['rascacielos', { en: [8, -20, -44], pisos: 24, encendidas: 0.55, color: '#5a46b0', semilla: 6 }],
    ['edificio', { en: [-12, -9, -22], ancho: 9, fondo: 7, pisos: 6, encendidas: 0.6, color: '#8a4fb0', semilla: 8 }],

    // ---- paredes y huecos ----
    ['ventana', { en: [-2.6, 1.0, ZF], ancho: 1.4, alto: 1.3, cortinas: '#e0457b', marco: '#d8d3ff' }],
    ['puerta_interior', { id: 'puerta_guarida', en: [XD, 0, ZP], gira: -90, ancho: 0.95, color: '#d9873d', marco: '#e8d9ff', abierta: 150 }],
    ['caja', { en: [XD + 0.7, 0, ZP], tam: [1.2, 2.3, 1.6], tipo: 'madera', color: '#4a2f8a' }],      // el pasillo detrás de la puerta
    ['reloj_pared', { id: 'reloj_guarida', en: [-1.15, 2.05, -3.385], anda: true, velocidad: 2000, hora: 3.2, radio: 0.28, marco: '#ffd23f' }],
    ['cartel', { id: 'cartel_hannover', tipo: 'pared', en: [0.5, 2.5, -3.385], texto: 'HANNOVER · GERMANY', ancho: 2.1, altoCartel: 0.38, fondo: '#e0284f', colorTexto: '#ffffff', dosCaras: false }],
    ['cuadro', { en: [-3.46, 1.75, -1.0], gira: 90, tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: '#ffd23f' }],
    ['cuadro', { en: [-3.46, 1.9, 0.9], gira: 90, tipo: 'abstracto', ancho: 0.7, alto: 0.9, semilla: 4, marco: '#ff7ad9' }],

    // ---- la pared de monitores (fondo) ----
    ['monitor_pared', { en: [-0.05, 1.62, -3.385], ancho: 1.12, alto: 0.62, pantalla: 'texto', texto: 'U.S. ARMY', acento: '#8dffb8', fondo: '#04180f', luz: true, colorLuz: '#7fffc0', fuerza: 1.4 }],
    ['monitor_pared', { en: [1.2, 1.62, -3.385], ancho: 1.12, alto: 0.62, pantalla: 'texto', texto: 'NAVY', acento: '#8fd0ff', fondo: '#061836', luz: true, colorLuz: '#7fa8ff', fuerza: 1.6 }],
    ['monitor_pared', { en: [2.45, 1.62, -3.385], ancho: 1.12, alto: 0.62, pantalla: 'texto', texto: 'AIR FORCE', acento: '#ffd166', fondo: '#2a1148' }],
    ['monitor_pared', { en: [2.15, 0.9, -3.385], ancho: 0.8, alto: 0.5, pantalla: 'grafica', texto: 'TRACE', acento: '#ff7ad9', fondo: '#1a0b38' }],
    ['monitor_pared', { en: [3.12, 1.05, -2.4], gira: -90, ancho: 0.9, alto: 0.55, pantalla: 'codigo', acento: '#ffd166', fondo: '#0c1638', semilla: 3 }],
    ['rack', { en: [-1.9, 0, -3.0], alto: 2.0, luz: false, semilla: 3, color2: '#ff7ad9' }],
    ['rack', { en: [-1.25, 0, -3.0], alto: 1.5, unidades: 6, semilla: 5 }],
    ['rack', { en: [3.15, 0, -1.15], gira: -90, alto: 1.9, colorLuz: '#ffd23f', semilla: 7 }],

    // ---- el escritorio del espía ----
    ['escritorio', { en: [0.45, 0, -1.6], ancho: 2.0, fondo: 0.85, color: '#9a5a3c', patas: '#2f3150' }],
    ['guarida_teclado', { en: [-0.3, 0.75, -1.58] }],
    ['guarida_monitor', { id: 'pantalla_hess', en: [0.2, 0.75, -1.88], ancho: 0.95, ejercito: 'U.S. ARMY', sub: 'ACCESS GRANTED', variante: 'acceso' }],
    // papeleo «SDInet»: mismo tamaño y sitio, 1 cm por delante de pantalla_hess; oculta en reposo (la saca el plano 20)
    ['guarida_monitor', { id: 'pantalla_sdinet', en: [0.2, 0.75, -1.87], ancho: 0.95, variante: 'sdinet', solo: true, luz: false }],
    ['guarida_modem', { id: 'modem', en: [1.05, 0.75, -1.75] }],
    ['guarida_cable', { id: 'cable_telefono', en: [0, 0, 0], puntos: CABLE, radio: 0.045, cintas: 7, color: '#15151c' }],
    ['guarida_taza', { en: [0.98, 0.75, -1.38] }],
    ['guarida_taza', { en: [-0.3, 0.75, -1.9], cafe: '#2a1810', color: '#ff7ad9' }],
    ['guarida_taza', { en: [1.4, 0.75, -1.3], color: '#7fd0ff' }],
    ['lampara_flexo', { en: [1.35, 0.75, -1.95], gira: -20, color: '#ffd23f', colorLuz: '#ffb0ff', fuerza: 1.5, alcance: 3.5 }],
    ['silla_oficina', { en: [-1.6, 0, -0.5], gira: 215, color: '#e0457b' }],

    // ---- sofá, lámpara de pie, pizza ----
    ['sofa', { en: [-2.85, 0, 1.0], gira: 90, ancho: 2.0, color: '#2fb6a3', cojines: 2 }],
    ['lampara', { tipo: 'pie', en: [-3.0, 0, -2.45], color: '#ff7ad9', colorLuz: '#ff7ad9', fuerza: 2.2, alcance: 6 }],
    ['mesa_simple', { en: [-1.5, 0, 1.2], ancho: 0.9, fondo: 0.7, alto: 0.45, color: '#d9873d', redonda: true }],
    ['guarida_pizza', { en: [-1.5, 0.45, 1.2], trozos: 4 }],
    ['guarida_taza', { en: [-1.25, 0.45, 1.4], color: '#ffd23f' }],
    ['guarida_pizza', { en: [-0.5, 0.01, -0.1], abierta: true, trozos: 3, gira: 25 }],
    ['guarida_pizza', { en: [-1.0, 0.01, 0.0], abierta: false, gira: -10 }],
    ['guarida_pizza', { en: [-1.0, 0.06, 0.0], abierta: false, gira: 20 }],
    ['guarida_taza', { en: [-0.2, 0.01, 0.4], cafe: '#2a1810' }],

    // ---- suelo y primer término ----
    ['alfombra', { en: [0.2, 0.012, 0.1], ancho: 2.8, largo: 2.6, gira: 0, color: '#7f66d8', borde: '#ffd23f', motivo: '#d6334e' }],
    ['guarida_extension', { z0: 3.4, z1: 8, alto: H, pared: { tipo: 'papel', color: '#4b3d9c', color2: '#5d49bd', rayas: 10, metros: 1.8 }, techo: { tipo: 'baldosa', color: '#3b3f94', color2: '#2d3175', junta: '#1b1e52', metros: 1.2 } }],
    ['estanteria', { en: [-3.33, 0, -2.0], gira: 90, ancho: 1.2, alto: 2.0, semilla: 6 }],
    ['planta', { en: [-3.0, 0, 2.7], alto: 1.3, semilla: 3 }],
    ['guarida_pizza', { en: [-2.1, 0.01, 2.2], abierta: true, trozos: 5, gira: -30 }],
    ['guarida_taza', { en: [-1.6, 0.01, 2.6], color: '#ff7ad9' }],
    ['guarida_taza', { en: [0.8, 0.012, 1.4], cafe: '#2a1810' }],
    ['caja', { en: [3.0, 0, -2.7], tam: [0.6, 0.45, 0.55], tipo: 'carton', gira: 15 }],
    ['caja', { en: [3.0, 0.45, -2.7], tam: [0.45, 0.35, 0.4], tipo: 'carton', gira: -10 }],
    ['maceta', { en: [-3.1, 0, -0.4], alto: 1.2, semilla: 2 }],
    ['papelera', { en: [-2.6, 0, -1.6], semilla: 5, papeles: 5, color: '#e0457b' }],
    ['regleta', { en: [0.9, 0.012, -0.7], gira: 10 }],
    ['libros', { en: [-3.0, 0, -1.0], n: 5, semilla: 4 }],
    ['saco', { en: [-2.3, 0, 2.9], alto: 0.55, color: '#8a6fe0', parche: false }],
    ['lampara', { tipo: 'techo', en: [-2.0, H, 0.2], alto: 0.5, color: '#ff7ad9', colorLuz: '#ffd0f5', fuerza: 1.2, alcance: 5 }],
    ['guarida_led', { en: [0, 3.05, -3.385], largo: 7, color: '#ff4fd8' }],
    // ---- arriba: lo que se ve sobre la pared de monitores en los planos abiertos ----
    ['caja', { en: [0, H - 0.3, -1.1], tam: [7, 0.3, 0.35], tipo: 'madera', color: '#2f2a7a' }],
    ['caja', { en: [0, H - 0.3, 1.6], tam: [7, 0.3, 0.35], tipo: 'madera', color: '#2f2a7a' }],
    ['lampara', { tipo: 'techo', en: [1.6, H - 0.3, -1.1], alto: 0.55, color: '#ffd23f', colorLuz: '#ffd9a0', fuerza: 1.0, alcance: 4, luz: false }],
    ['estante', { en: [-2.5, 2.95, -3.385], ancho: 1.3, lleno: true, semilla: 3 }],
    ['estante', { en: [2.55, 2.95, -3.385], ancho: 1.3, lleno: true, semilla: 5 }],
    ['camara_seguridad', { en: [3.3, 3.0, -3.385], gira: 35, color: '#eef0f4' }],
    ['cuadro', { en: [-0.95, 2.95, -3.385], tipo: 'abstracto', ancho: 0.7, alto: 0.5, semilla: 8, marco: '#ff7ad9' }],
  ],
  banco: {
    centro: [0.3, 1.0, -1.2],
    amplitud: 7,
    figurantes: [[-0.6, 0, -1.6]],
    camaras: CAMARAS,
    corto: {
      reparto: {
        figurante1: { cuerpo: 'tubo', altura: 1.7, ropa: { color: '#23233a', cinturon: '#ff2d55' }, sombrero: 'capucha', colorSombrero: '#23233a', colorSombrero2: '#15152a', gafas: 'sol', bigote: 'fino' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: { figurante1: { en: [-0.6, 0, -1.6], mira: 'der', pose: 'teclear', expresion: 'pillo' } },
        alFotograma: c.sdinet ? (t, { piezas }) => { piezas.pantalla_sdinet.visible = true; } : undefined,
      })),
    },
  },
};
