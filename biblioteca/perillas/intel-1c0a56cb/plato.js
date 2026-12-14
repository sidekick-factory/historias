// intel — la sala de dirección de Intel (Santa Clara, EE. UU., 1994): sala de reuniones gris azulada con ventanal, mesa ovalada, monitor de pared "27,000 YEARS", archivador, cola de clientes y cajas de chips.
//
// MARCAS (nombre → [x,y,z]):
//   jefe [0,0,-1.6] · usuario [2.4,0,-1.5] · monitor [0,1.5,-3.4] · archivo [-2.8,0,-3]
//   cola = centro de la fila [-2.35,0,0]; cola_ini [-3.5,0,0] y cola_fin [-1.2,0,0] (los extremos de la multitud `cola`)
//   mesa [0,0.75,-0.85] (tablero) · calculadora [-0.8,0.75,-0.8] · fajos [1.05,0.75,-0.9] · cajas [1.35,0,-2.75] · pc [3.1,0.75,-2.15]
//   reloj [1.8,2.5,-3.39] · cartel_cola [-2.3,3.5,0.1] (punto del techo del que cuelga, sobre la cola) · cartel_intel [0,3.2,-3.39] · ventana [3.4,0.95,-3.4] · puerta [-3.95,0,-3.4] · centro [0,0,-1.5]
//
// IDS (se pueden mover o encuadrar):
//   monitor (monitor_pared "27,000 YEARS") · reloj (reloj_pared, anda rápido: velocidad 5400 = 1,5 h/s)
//   archivo (intel_archivo; partes.cajon: position.z = metros que sale el cajón de arriba, 0 cerrado, 0.4 abierto con carpetas)
//   cajas_chips (intel_pila con cartel "FREE REPLACEMENT") · chip_pila, chip_suelo1, chip_suelo2 (chips de las cajas)
//   calculadora ("$475,000,000"; partes.cuerpo) · fajos (montón sobre la mesa) · pc_usuario (ordenador, pantalla tabla) · escritorio_usuario
//   cartel_cola ("PROVE YOU NEED ONE") · cartel_intel ("INTEL") · mesa · ventana · puerta (partes.hoja)
// MULTITUD: `cola` (fila de 6 clientes con papeles, mira a la derecha): se elige por plano con multitudes: ['cola'] (o [] para ninguna).
// LUZ: de base interior_frio; los planos cambian con `luz` (atardecer, noche, amanecer). Hay ventanal en el fondo a la derecha (x 2.3..4.5).
import '../piezas/chip.js';
import '../piezas/intel-archivo.js';
import '../piezas/intel-pila.js';
import '../piezas/intel-franja.js';
import '../piezas/intel-techo.js';

export default {
  luz: 'interior_frio',
  cielo: { nubes: 5 },
  sala: {
    ancho: 10, fondo: 6.8, alto: 3.5,
    pared: { tipo: 'enlucido', color: '#a3adc4' },
    pared_izq: { tipo: 'enlucido', color: '#95a0ba' },
    pared_der: { tipo: 'enlucido', color: '#95a0ba' },
    suelo: { tipo: 'baldosa', color: '#6f7aa0', color2: '#4d5a84', n: 4, metros: 2 },
    techo: '#dfe4ef', zocalo: '#2b3a6e', zocaloAlto: 0.9, sombra: true,
    huecos: [
      { pared: 'fondo', x: 3.4, y: 0.95, ancho: 2.2, alto: 1.9 },
      { pared: 'fondo', x: -3.95, y: 0, ancho: 0.92, alto: 2.05 },
    ],
  },
  suelo: { textura: { tipo: 'hormigon', color: '#6b7390' }, y: -0.02 },
  fondos: [
    { tipo: 'colinas', distancia: 260, alto: 60, base: -4, color: '#3d4f8a', bruma: 0.5 },
    { tipo: 'ciudad', distancia: 120, alto: 34, base: -2, color: '#4a578f', luces: true, encendidas: 0.5 },
  ],
  marcas: {
    jefe: [0, 0, -1.6], usuario: [2.4, 0, -1.5], monitor: [0, 1.5, -3.4], archivo: [-2.8, 0, -3],
    cola: [-2.35, 0, 0], cola_ini: [-3.5, 0, 0], cola_fin: [-1.2, 0, 0],
    mesa: [0, 0.75, -0.85], calculadora: [-0.8, 0.75, -0.8], fajos: [1.05, 0.75, -0.9], cajas: [1.35, 0, -2.75], pc: [3.1, 0.75, -2.15],
    reloj: [1.8, 2.5, -3.39], cartel_cola: [-2.3, 3.5, 0.1], cartel_intel: [0, 3.2, -3.39], ventana: [3.4, 0.95, -3.4], puerta: [-3.95, 0, -3.4],
    centro: [0, 0, -1.5],
  },
  piezas: [
    // --- pared del fondo: ventanal, puerta, monitor, reloj, cartel, archivo
    ['ventana', { en: [3.4, 0.95, -3.525], ancho: 2.2, alto: 1.9, marco: '#e9edf6', id: 'ventana' }],
    ['puerta_oficina', { en: [-3.95, 0, -3.525], color: '#c9503a', marco: '#e9edf6', id: 'puerta' }],
    ['intel_luz', { en: [3.3, 1.7, -2.7], color: '#ffd9a8', fuerza: 1.7, alcance: 7.5 }],
    ['monitor_pared', { en: 'monitor', texto: '27,000 AÑOS', pantalla: 'grafica', acento: '#5cf2c2', luz: true, fuerza: 1.6, id: 'monitor' }],
    ['reloj_pared', { en: 'reloj', radio: 0.4, anda: true, velocidad: 5400, hora: 3, id: 'reloj' }],
    ['cartel', { tipo: 'pared', en: 'cartel_intel', texto: 'INTEL', ancho: 2.2, altoCartel: 0.5, fondo: '#0b5fb5', colorTexto: '#ffffff', id: 'cartel_intel' }],
    ['intel_archivo', { en: [-2.8, 0, -3.1], id: 'archivo' }],
    ['archivador', { en: [-2.2, 0, -3.1], cajones: 3, color: '#a8744a' }],
    ['libros', { en: [-2.2, 1.01, -3.1], n: 4, semilla: 6 }],
    ['cuadro', { en: [-2.15, 2.15, -3.39], ancho: 1.0, alto: 0.75, tipo: 'abstracto', marco: '#2b3a6e', semilla: 4 }],
    ['cuadro', { en: [-3.95, 2.85, -3.39], ancho: 0.8, alto: 0.55, tipo: 'mapa', marco: '#e0693a', semilla: 2 }],
    ['estante', { en: [1.85, 1.2, -3.39], ancho: 0.95, lleno: true, semilla: 3 }],
    ['intel_franja', { en: [0, 0.9, -3.39], largo: 10, alto: 0.07, color: '#d62f2f' }],
    ['intel_franja', { en: [-4.99, 0.9, 0], gira: 90, largo: 6.8, alto: 0.07, color: '#d62f2f' }],
    ['intel_franja', { en: [4.99, 0.9, 0], gira: -90, largo: 6.8, alto: 0.07, color: '#d62f2f' }],
    // --- pared izquierda
    ['maquina_vending', { en: [-4.55, 0, -1.2], gira: 90, texto: 'CAFÉ', color: '#d9663a', luz: false }],
    ['pizarra', { en: [-4.97, 0.9, -2.55], gira: 90, pie: false, ancho: 1.6, alto: 1.0, texto: 'PARTICIPACIÓN DE MERCADO', semilla: 3 }],
    ['cuadro', { en: [-4.97, 2.3, -2.55], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'retrato', marco: '#c9962f', semilla: 5 }],
    ['planta', { en: [-4.5, 0, -3.0], escala: 1.15, semilla: 3 }],
    // --- pared derecha
    ['estanteria', { en: [4.8, 0, -0.9], gira: -90, ancho: 1.4, alto: 2.1, semilla: 5 }],
    ['cuadro', { en: [4.97, 2.1, -2.4], gira: -90, ancho: 1.1, alto: 0.8, tipo: 'paisaje', marco: '#2b3a6e', semilla: 6 }],
    ['lampara', { tipo: 'pie', en: [4.55, 0, -3.0], color: '#e0693a', luz: false }],
    ['planta', { en: [4.5, 0, -0.1], escala: 1.3, semilla: 8 }],
    // --- suelo y mesa
    ['alfombra', { en: [0, 0.012, -0.7], ancho: 5.6, largo: 4.4, color: '#2d3f7a', borde: '#e0693a', motivo: '#233463' }],
    ['mesa_reuniones', { en: [0, 0, -0.85], largo: 2.8, ancho: 1.2, color: '#b98a5a', id: 'mesa' }],
    ['silla_oficina', { en: [-1.95, 0, -0.85], gira: 90, color: '#e0693a' }],
    ['calculadora', { en: 'calculadora', texto: '$475,000,000', color: '#39405a', id: 'calculadora' }],
    ['fajos', { en: 'fajos', n: 8, tam: 0.26, id: 'fajos' }],
    ['libros', { en: [-0.3, 0.75, -0.42], n: 2, semilla: 9 }],
    ['libros', { en: [0.45, 0.75, -0.7], n: 4, semilla: 2 }],
    ['papelera', { en: [-1.5, 0, -2.2], color: '#d9663a' }],
    // --- cola y cartel
    ['intel_colgante', { en: 'cartel_cola', texto: 'DEMUESTRA QUE LO NECESITAS', ancho: 2.0, alto: 0.5, caida: 0.6, fondo: '#d62f2f', colorTexto: '#fff6a8', id: 'cartel_cola' }],
    ['papelera', { en: [-4.0, 0, 0.4], color: '#5d6578', papeles: 5, semilla: 2 }],
    // --- cajas de chips
    ['intel_pila', { en: 'cajas', id: 'cajas_chips' }],
    ['chip', { en: [1.3, 1.32, -2.58], tam: 0.42, id: 'chip_pila' }],
    ['chip', { en: [2.05, 0, -2.3], tam: 0.5, gira: -14, id: 'chip_suelo1' }],
    ['chip', { en: [0.55, 0, -2.55], tam: 0.38, gira: 12, id: 'chip_suelo2' }],
    // --- puesto del usuario
    ['escritorio', { en: [3.1, 0, -2.15], gira: -28, color: '#c79a66', id: 'escritorio_usuario' }],
    ['ordenador', { en: 'pc', gira: -28, pantalla: 'tabla', acento: '#5cf2c2', fondo: '#0f2a4a', luz: true, fuerza: 1.2, id: 'pc_usuario' }],
    ['silla_oficina', { en: [4.15, 0, -1.2], gira: -55, color: '#2b3a6e' }],
    ['impresora', { en: [3.85, 0.75, -2.5], gira: -28 }],
    // --- primer término
    ['planta', { en: [-4.2, 0, 2.0], escala: 1.3, semilla: 11 }],
    ['planta', { en: [4.3, 0, 1.7], escala: 1.4, semilla: 12 }],
    // --- lo que se ve por el ventanal: aparcamiento, árboles y un edificio bajo
    ['coche', { en: [1.6, -0.02, -11], color: '#e0693a' }],
    ['coche', { en: [6.0, -0.02, -13], color: '#f2c230', gira: 8 }],
    ['arbol', { en: [4.0, 0, -17], alto: 7, semilla: 3 }],
    ['arbol', { en: [-1.5, 0, -19], alto: 6, semilla: 7 }],
    ['edificio', { en: [4, 0, -26], ancho: 22, fondo: 8, pisos: 3, color: '#b9c3d6', encendidas: 0.4 }],
    // --- techo
    ['lampara', { tipo: 'techo', en: [-2.5, 3.5, -1.0], alto: 0.7, color: '#e0693a', fuerza: 1.5, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [2.5, 3.5, -1.0], alto: 0.7, color: '#e0693a', fuerza: 1.5, alcance: 7 }],
    ['intel_panel', { fila: { desde: [-3.2, 3.5, -2.4], hasta: [3.2, 3.5, -2.4], n: 3 } }],
    ['intel_panel', { fila: { desde: [-3.2, 3.5, 1.0], hasta: [3.2, 3.5, 1.0], n: 3 } }],
  ],
  multitudes: {
    cola: {
      tipo: 'fila', en: [-3.5, 0, 0], hasta: [-1.2, 0, 0], n: 6, mira: 'der', accion: 'quieto', variantes: 6, semilla: 11,
      base: { ropa: { color: '#e6b23a' }, variantes: { colores: ['#e6b23a', '#2fa3a3', '#c95a8a', '#d9663a', '#a0522d', '#4a6fd6'], pelos: ['corto', 'rizado', 'calvo', 'coleta', 'flequillo', 'largo'] } },
      estado: { objeto: 'pergamino', pose: 'sostener', expresion: 'nervioso' },
    },
  },
  banco: {
    centro: [0, 0, -1.5],
    amplitud: 9,
    figurantes: [[0, 0, -1.6], [2.4, 0, -1.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -12, focal: 35 },                                  // plano 2
      { a: 'figurante2', plano: 'medio', lado: 12, focal: 35 },                                   // plano 8
      { a: [0, 1.2, -2.2], plano: 'general', lado: -8, focal: 30 },                               // plano 9 (monitor, reloj, jefe)
      { a: [-1.2, 1.1, -0.8], plano: 'general', lado: 16, focal: 30 },                            // plano 12 (cola, cartel, jefe)
      { a: 'archivo', plano: 'medio', lado: -12, focal: 35 },                             // plano 19 (archivo)
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 12, focal: 35 },                   // plano 20 (cajas, jefe y usuario)
      { a: 'calculadora', plano: 'detalle', focal: 35 },                                          // plano 21 (calculadora)
      { a: 'figurante1', plano: 'medio', lado: 0, focal: 35 },                                    // plano 21 (jefe)
      { a: [0, 1.4, -2.2], plano: 'conjunto', lado: -8, focal: 30 },                              // plano 23
      { a: [3.4, 1.4, -3.4], plano: 'conjunto', lado: 0, focal: 30 },                             // ventanal y puesto del usuario
      { a: [0, 1.2, -1.5], plano: 'general', lado: 0, focal: 24 },                                // toda la sala
    ],
  },
};
