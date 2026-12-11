// Piso de alquiler del estafador (Vilnius, 2013): salón-estudio pequeño y desordenado, de noche.
// Sala 7 × 6 m (x ±3,5; fondo z = −3; techo 2,8). Ventana al fondo (x 0) con vista a los tejados; puerta en la pared izquierda.
// Escritorio de lado a la izquierda (frente hacia −X), sofá a la derecha, mesita y alfombra en medio.
import '../piezas/oficina-factura.js';
import '../piezas/sello_goma.js';
import '../piezas/piso_pila.js';
import '../piezas/piso_bolas.js';
import '../piezas/piso_radiador.js';
import '../piezas/piso_bandera.js';
import '../piezas/piso_buzon.js';
import '../piezas/piso_pasillo.js';
import '../piezas/piso_latas.js';
import '../piezas/piso_cables.js';
import '../piezas/piso_techo.js';
import '../piezas/piso_tendedero.js';

const T = 0.75; // tablero del escritorio
export default {
  luz: { base: 'interior_frio', sol: { az: 168, el: 34, fuerza: 0.75 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'adoquin', color: '#232a66' }, y: -9 },
  sala: {
    ancho: 7, fondo: 6, alto: 2.8, sombra: true,
    pared: '#5468d4', pared_izq: '#a23a8c', pared_der: '#2f9d9a',
    suelo: { tipo: 'tablones', color: '#8a5a3a' },
    zocalo: '#f2ead8', zocaloAlto: 0.12,
    huecos: [
      { pared: 'fondo', x: 0, y: 1.0, ancho: 1.8, alto: 1.4 },
      { pared: 'izq', x: 0, y: 0, ancho: 0.95, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 60, alto: 26, base: -9, luces: true, encendidas: 0.45, bruma: 0.3, semilla: 3 },
    { tipo: 'ciudad', distancia: 130, alto: 45, base: -12, luces: true, encendidas: 0.5, bruma: 0.45, semilla: 8 },
  ],
  marcas: {
    escritorio: [-1.5, 0, -2], silla: [-1.5, 0, -1], sofa: [2, 0, -2], buddy: [2, 0, -1],
    puerta: [-3, 0, 0], ventana: [0, 1, -3], schemer: [-1.5, 0, -1],
    // extras útiles
    pc: [-1.05, T, -1.6], mesa_papeles: [-1.85, T, -2.3], mesita: [0.3, 0.42, -1.9], pila: [-2.7, 0, -2.6], reloj: [1.35, 2.1, -2.99],
  },
  piezas: [
    // ---- tejados fuera de la ventana (vista a la ciudad)
    ['casa', { en: [-5, -8, -15], pisos: 2, ancho: 6, fondo: 6, color: '#f2d9a8', tejado: '#c0402f', luces: true, semilla: 2 }],
    ['casa', { en: [4, -8.5, -17], pisos: 2, ancho: 6, fondo: 6, color: '#e8b7c4', tejado: '#8a3fa6', luces: true, semilla: 4 }],
    ['casa', { en: [-0.5, -9, -26], pisos: 3, ancho: 7, fondo: 6, color: '#cfe0b5', tejado: '#d96a2b', luces: true, semilla: 6 }],
    ['casa', { en: [10, -8, -24], pisos: 2, ancho: 6, fondo: 6, color: '#f2d9a8', tejado: '#b53a46', semilla: 9 }],
    ['casa', { en: [-11, -8, -22], pisos: 2, ancho: 6, fondo: 6, color: '#bcd6ee', tejado: '#c0402f', semilla: 12 }],
    ['antena', { en: [-4, -4.5, -13], escala: 0.8 }],
    ['edificio', { en: [-16, -10, -40], ancho: 12, fondo: 10, pisos: 7, color: '#c9b9d8', encendidas: 0.5, semilla: 3 }],
    ['edificio', { en: [16, -10, -44], ancho: 12, fondo: 10, pisos: 9, color: '#a9c4e0', encendidas: 0.55, semilla: 5 }],

    // ---- pared del fondo
    ['ventana', { en: [0, 1.0, -3], ancho: 1.8, alto: 1.4, id: 'ventana', cortinas: '#1f9a8e', marco: '#f6f0e0' }],
    ['piso_radiador', { en: [0, 0, -2.99], ancho: 1.4 }],
    ['reloj_pared', { en: [1.35, 2.1, -2.99], radio: 0.28, id: 'reloj', anda: true, velocidad: 1500, color: '#fff9ea', marco: '#e5575a' }],
    ['cuadro', { en: [-1.45, 1.95, -2.99], tipo: 'mapa', ancho: 1.0, alto: 0.75, id: 'mapa', marco: '#3a3d4a' }],
    ['piso_bandera', { en: [2.45, 1.9, -2.99], ancho: 0.8 }],
    ['cuadro', { en: [3.1, 1.75, -2.99], tipo: 'abstracto', ancho: 0.5, alto: 0.7, marco: '#f2c230', semilla: 4 }],
    ['estante', { en: [-2.75, 1.55, -2.99], ancho: 1.1, semilla: 5, color: '#e5ddc8' }],
    ['piso_techo', {}],
    ['piso_tendedero', { en: [0, 2.45, -1.2], largo: 6.6, caida: 0.12 }],
    ['lampara', { tipo: 'techo', en: [0.2, 2.8, -0.6], color: '#e5575a', luz: false, alto: 0.55 }],

    // ---- escritorio de lado y todo lo que lleva
    ['escritorio', { en: [-1.5, 0, -2], gira: -90, ancho: 1.8, fondo: 1.2, color: '#8a4b2a', patas: '#2c2e3a', id: 'escritorio' }],
    ['portatil', { en: [-1.05, T, -1.6], gira: 8, id: 'portatil', pantalla: 'texto', texto: 'ENVIAR', acento: '#5cf2c2', fondo: '#10204a', luz: true, fuerza: 1.5, color: '#d6dbe6' }],
    ['oficina_factura', { en: [-1.85, T + 0.005, -2.55], tumbado: true, ancho: 0.4, gira: 8, id: 'contrato_mesa' }],
    ['sello_goma', { en: [-1.55, T, -2.8], escala: 0.85, id: 'sello1', texto: 'PAGADO', tinta: '#d62f2f' }],
    ['sello_goma', { en: [-1.55, T, -2.52], escala: 0.85, id: 'sello2', texto: 'APROBADO', tinta: '#2a57c9', madera: '#2f7d5b' }],
    ['sello_goma', { en: [-1.55, T, -2.24], escala: 0.85, id: 'sello3', texto: 'URGENTE', tinta: '#7b2d8e', madera: '#d9a441' }],
    ['piso_pila', { en: [-1.85, T, -1.45], alto: 0.2, ancho: 0.26, id: 'pila_mesa', semilla: 5 }],
    ['lampara_flexo', { en: [-0.98, T, -2.8], color: '#f2c230', luz: true, fuerza: 0.4, alcance: 1.8, colorLuz: '#ffc277' }],
    ['piso_latas', { en: [-1.4, T, -1.95], pizza: false, semilla: 2, escala: 0.7 }],
    ['silla_oficina', { en: [-2.6, 0, -1.85], gira: 78, color: '#e5575a' }],
    ['piso_pila', { en: [-2.7, 0, -2.6], alto: 0.9, ancho: 0.46, id: 'pila', semilla: 1 }],
    ['piso_buzon', { en: [-0.5, 0, -2.6], gira: 8 }],
    ['papelera', { en: [-2.5, 0, -0.55], color: '#3d7fd9', papeles: 5 }],
    ['piso_bolas', { en: [-2.5, 0.01, -0.55], n: 8, radio: 0.55, semilla: 3 }],
    ['regleta', { en: [-2.1, 0.01, -2.85] }],
    ['piso_cables', { en: [-0.9, 0, -1.2], gira: 25 }],

    // ---- sofá, mesita y alfombra
    ['alfombra', { en: [0.25, 0.012, -1.3], ancho: 3.2, largo: 2.5, color: '#9e2b3d', borde: '#f2c230', motivo: '#4a1424' }],
    ['sofa', { en: [2, 0, -2], ancho: 2.2, color: '#c8407f', cojines: 3, patas: '#2c2e3a', id: 'sofa' }],
    ['mesa_simple', { en: [0.3, 0, -1.9], ancho: 1.1, fondo: 0.6, alto: 0.42, color: '#f2c230', id: 'mesita' }],
    ['piso_latas', { en: [0.25, 0.42, -1.9], pizza: true, semilla: 3 }],
    ['oficina_factura', { en: [0.65, 0.425, -1.75], tumbado: true, ancho: 0.3, gira: -25 }],
    ['lampara', { tipo: 'pie', en: [3.05, 0, -2.65], color: '#e5575a', luz: true, fuerza: 2.0, alcance: 6, colorLuz: '#ffb36b' }],
    ['maceta', { en: [3.0, 0, -0.55], semilla: 4, alto: 1.2 }],

    // ---- estanterías y paredes laterales
    ['estanteria', { en: [3.3, 0, 0.5], gira: -90, ancho: 1.2, alto: 2.1, semilla: 3, color: '#e5ddc8' }],
    ['router', { en: [3.28, 1.05, 0.5], gira: -90 }],
    ['estanteria', { en: [-3.3, 0, 1.9], gira: 90, ancho: 1.1, alto: 2.0, semilla: 7, color: '#b98a55' }],
    ['pizarra', { en: [-3.49, 1.0, -1.15], gira: 90, pie: false, ancho: 1.1, alto: 0.8, texto: 'POR HACER', marco: '#3a3d4a' }],
    ['estante', { en: [3.49, 1.75, -1.6], gira: -90, ancho: 1.0, semilla: 2, color: '#e5ddc8' }],

    // ---- puerta (se abre) y rellano
    ['puerta_interior', { en: [-3.49, 0, 0], gira: 90, id: 'puerta', color: '#f2ead8', marco: '#5b3a29' }],
    ['piso_pasillo', { en: [-3.5, 0, 0], gira: 90 }],

    // ---- contratos desparramados (facturas falsas)
    ['oficina_factura', { tumbado: false, en: [-0.5, 0, -1.55], gira: -25, ancho: 0.45 }],
    ['oficina_factura', { tumbado: false, en: [-0.1, 0, -1.4], gira: 18, ancho: 0.45 }],
    ['oficina_factura', { tumbado: false, en: [2.95, 0, -1.2], gira: -40, ancho: 0.45 }],
    ['oficina_factura', { tumbado: false, en: [0.9, 0, -0.5], gira: 30 }],
    ['oficina_factura', { tumbado: false, en: [-3.05, 0, -0.15], gira: 70, ancho: 0.4 }],
    ['oficina_factura', { tumbado: false, en: [-3.25, 0, -1.25], gira: 80 }],
    ['oficina_factura', { en: [0.8, 0.015, 0.4], tumbado: true, ancho: 0.4, gira: 40 }],
    ['oficina_factura', { en: [-1.0, 0.015, 0.5], tumbado: true, ancho: 0.4, gira: -30 }],
    ['oficina_factura', { en: [1.7, 0.015, 0.9], tumbado: true, ancho: 0.4, gira: 10 }],

    // ---- primer término
    ['caja', { en: [3.0, 0, 1.1], tam: [0.8, 0.5, 0.6], tipo: 'carton', gira: -15 }],
    ['caja', { en: [2.85, 0.5, 1.1], tam: [0.6, 0.4, 0.5], tipo: 'carton', gira: 12 }],
    ['planta', { en: [-3.0, 0, 0.9], semilla: 2, alto: 1.2 }],
    ['saco', { en: [-2.3, 0, 1.9], tumbado: true, color: '#8f9bd0', alto: 0.7 }],
    ['libros', { en: [-0.2, 0.01, 1.2], n: 6, semilla: 4 }],
    ['caja', { en: [-1.7, 0, 1.6], tam: [0.7, 0.45, 0.55], tipo: 'carton', gira: 22 }],
    ['caja', { en: [-1.6, 0.45, 1.55], tam: [0.5, 0.35, 0.4], tipo: 'carton', gira: -8 }],
    ['piso_latas', { en: [1.2, 0.0, 1.3], pizza: true, semilla: 6, gira: 30 }],
    ['piso_cables', { en: [0.4, 0, 0.9], gira: -10 }],
    ['maceta', { en: [2.0, 0, 1.9], semilla: 9, tipo: 'cactus', alto: 0.9 }],
    ['taburete', { en: [2.3, 0, 0.3], color: '#e5575a' }],
    ['oficina_factura', { en: [-2.1, 0.015, 1.1], tumbado: true, ancho: 0.4, gira: 70 }],
    ['oficina_factura', { en: [2.5, 0.015, 0.2], tumbado: true, ancho: 0.4, gira: -20 }],
    ['oficina_factura', { en: [0.0, 0.015, 1.7], tumbado: true, ancho: 0.4, gira: 55 }],
  ],
  banco: {
    centro: [0, 1, -1.5], amplitud: 7,
    figurantes: [[-1.5, 0, -1], [2, 0, -1]],
    camaras: [
      { a: [-1.4, 1.1, -1.4], plano: 'medio', altura: -6, lado: 14, focal: 35 },
      { a: 'contrato_mesa', plano: 'detalle', lado: 12, altura: 40 },
      { pos: [-0.7, 1.5, 4.8], mira: [0.3, 1.1, -1.2], focal: 30 },
      { a: 'portatil', plano: 'detalle', lado: -8, altura: 12 },
      { a: [-1.2, 1.3, -2.2], plano: 'conjunto', altura: 6 },
      { pos: [1.8, 1.2, 4.2], mira: [-0.3, 1.0, -1.0], focal: 32 },
      { pos: [2.4, 1.3, 3.6], mira: [-1.8, 1.0, -0.5], focal: 30 },
    ],
  },
};
