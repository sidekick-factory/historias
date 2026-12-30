// Plató londres: el despacho lujoso de un estafador en Londres, Reino Unido, 1925, de noche: papel burdeos con friso de nogal y filetes dorados, alfombra roja, sillón dorado ante un escritorio con lámpara verde, sobres, candelabro y licorera; ventana con la ciudad nocturna, chimenea encendida, cofre de oro y el retrato del «coronel Drake» con bigotes enormes.
import '../piezas/sobres.js';
import '../piezas/londres-retrato.js';
import '../piezas/londres-friso.js';
import '../piezas/londres-chimenea.js';
import '../piezas/londres-arana.js';
import '../piezas/londres-puerta.js';
import '../piezas/londres-bandeja.js';
import '../piezas/londres-sillon.js';

const ORO = '#e0a923';

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 28, el: 50, color: [1.0, 0.8, 0.55], fuerza: 0.62 },
    ambiente: { cielo: [0.5, 0.34, 0.42], suelo: [0.34, 0.2, 0.3] },
    cielo: { arriba: '#0b0f3a', medio: '#1d2a7a', horizonte: '#5a4aa8', disco: '#fff6d0', tamDisco: 1.6, halo: 0.25, estrellas: 0.9 },
    niebla: { color: '#2a2a6a', cerca: 30, lejos: 260 },
    fondo: { tinte: '#8a96e0', bruma: 0.3 },
    grado: { exposicion: 1.0, saturacion: 1.22, contraste: 1.1, vineta: 0.22, resplandor: 0.9 },
  },
  cielo: { nubes: 0 },
  suelo: false,
  fondos: [
    { tipo: 'ciudad', distancia: 38, alto: 16, base: -1, luces: true, encendidas: 1.0, color: '#2b3a9a', color2: '#5a46b4', semilla: 4 },
    { tipo: 'ciudad', distancia: 75, alto: 26, base: -2, luces: true, encendidas: 0.8, color: '#3a46a6', color2: '#7a52c0', semilla: 9 },
  ],
  sala: {
    ancho: 7, fondo: 7, alto: 3.4,
    pared: { tipo: 'papel', color: '#701329', color2: '#82193a', rayas: 10, metros: 1.4 },
    suelo: { tipo: 'tablones', color: '#7a4220' },
    techo: '#a79cb8',
    huecos: [{ pared: 'fondo', x: -1.9, y: 1.0, ancho: 1.6, alto: 1.9 }],
    sombra: true,
  },
  marcas: {
    oscar: [0, 0, -1.2],
    escritorio: [0, 0, -2.4],
    coronel: [2.1, 1.7, -3.4],
    puerta: [-2.6, 0, 0],
    centro: [0, 0, -1.5],
  },
  piezas: [
    // --- paredes ---
    ['londres_friso', { en: [0, 0, -3.49], ancho: 7, alto: 3.4, huecos: [[-2.75, -1.05], [-0.45, 0.85], [1.45, 2.75]] }],
    ['londres_friso', { en: [-3.49, 0, 0], gira: 90, ancho: 7, alto: 3.4, huecos: [[-0.85, 0.85]] }],
    ['londres_friso', { en: [3.49, 0, 0], gira: -90, ancho: 7, alto: 3.4, huecos: [[-2.0, 0.0]] }],
    // ventana con la ciudad de noche y cortinas
    ['ventana', { en: [-1.9, 1.0, -3.49], ancho: 1.6, alto: 1.9, marco: '#f3e6c8', cortinas: '#12806a', cruz: true }],
    // retrato del coronel (en la marca `coronel`) y demás cuadros
    ['londres_retrato', { en: [2.1, 1.75, -3.49], id: 'cuadro_coronel' }],
    ['cuadro', { en: [0.2, 2.55, -3.48], ancho: 1.1, alto: 0.55, tipo: 'paisaje', marco: ORO, semilla: 9 }],
    ['cuadro', { en: [3.1, 2.4, -3.48], ancho: 0.34, alto: 0.46, tipo: 'retrato', marco: ORO, semilla: 7 }],
    ['cuadro', { en: [-3.2, 2.45, -3.48], ancho: 0.34, alto: 0.46, tipo: 'retrato', marco: ORO, semilla: 12 }],
    ['cuadro', { en: [-3.48, 2.0, -1.5], gira: 90, ancho: 1.3, alto: 0.9, tipo: 'paisaje', marco: ORO, semilla: 3 }],
    ['cuadro', { en: [-3.48, 2.0, 1.7], gira: 90, ancho: 0.8, alto: 1.0, tipo: 'retrato', marco: ORO, semilla: 5 }],
    ['cuadro', { en: [3.47, 2.35, -1.0], gira: -90, ancho: 1.1, alto: 0.75, tipo: 'paisaje', marco: ORO, semilla: 14 }],
    // puerta del despacho (marca `puerta` delante)
    ['londres_puerta', { en: [-3.4, 0, 0], gira: 90 }],
    ['planta', { en: [-3.0, 0, -3.0], alto: 1.5, semilla: 3 }],
    ['planta', { en: [3.0, 0, 2.6], alto: 1.4, semilla: 6 }],
    // chimenea encendida en la pared derecha
    ['londres_chimenea', { en: [3.4, 0, -1.0], gira: -90 }],
    ['candelabro', { en: [3.05, 0, 0.9], escala: 1.0 }],
    ['estanteria', { en: [3.32, 0, 2.0], gira: -90, ancho: 1.2, alto: 2.5, fondo: 0.34, color: '#4a2214', semilla: 5 }],
    // lado izquierdo: sofá, estantería y lingotes bajo la ventana
    ['sofa', { en: [-3.0, 0, -1.7], gira: 90, ancho: 2.0, color: '#0f7a62', cojines: 2, patas: ORO }],
    ['estanteria', { en: [-3.32, 0, -3.0], gira: 90, ancho: 0.9, alto: 2.5, fondo: 0.34, color: '#4a2214', semilla: 8 }],
    ['lingotes', { en: [-1.9, 0, -3.1], n: 10, tam: 0.42 }],
    ['saco_dinero', { en: [-1.1, 0, -3.1], alto: 0.7, abierto: true }],
    ['candelabro', { en: [-2.95, 0, 1.0] }],
    // suelo
    ['alfombra', { en: [0, 0.02, -0.8], ancho: 4.4, largo: 5.4, color: '#6a1424', borde: ORO, motivo: '#42081a' }],
    ['alfombra', { en: [0, 0.035, -1.3], redonda: true, ancho: 2.1, largo: 2.1, color: '#0f6b57', borde: ORO, motivo: '#0a4a3c' }],
    ['sobres', { en: [-0.95, 0.03, -0.55], n: 4, tam: 0.9, gira: 20 }],
    ['sobres', { en: [0.9, 0.03, -0.4], n: 3, tam: 0.8, gira: -30 }],
    // techo
    ['londres_arana', { en: [0, 3.4, -1.0], alto: 0.9, radio: 0.55, id: 'arana' }],
    // --- el escritorio de Oscar y el sillón dorado ---
    ['escritorio', { en: [0, 0, -2.5], ancho: 2.5, fondo: 0.9, alto: 0.75, color: '#4a2214', patas: ORO, id: 'escritorio' }],
    ['londres_sillon', { en: [0, 0, -1.55], id: 'sillon' }],
    // lo que hay sobre el escritorio (tablero a 0,75)
    ['lampara', { tipo: 'mesa', en: [-1.0, 0.75, -2.7], color: '#17995c', fuerza: 1.5, alcance: 4 }],
    ['candelabro', { palmatoria: true, en: [1.0, 0.75, -2.7], fuerza: 0.9, alcance: 3 }],
    ['londres_bandeja', { en: [0.65, 0.75, -2.35], escala: 0.95 }],
    ['sobres', { en: [-0.65, 0.75, -2.3], n: 9, tam: 1.0, gira: 15, id: 'sobres_a' }],
    ['sobres', { en: [-0.95, 0.75, -2.05], n: 5, tam: 0.9, gira: -25, id: 'sobres_b' }],
    ['sobres', { en: [0.2, 0.75, -2.75], n: 7, tam: 0.9, gira: 8, id: 'sobres_c' }],
    ['fajos', { en: [0.95, 0.75, -2.05], n: 8, tam: 0.3, color: '#6dbf6a' }],
    ['monedas', { en: [0.4, 0.75, -2.15], tipo: 'monton', n: 18, radio: 0.05 }],
    ['libros', { en: [-0.3, 0.75, -2.7], n: 4, apilados: true, semilla: 4 }],
    // botín y mobiliario de relleno
    ['cofre_tesoro', { en: [2.4, 0, -2.85], gira: -15, abierto: true, angulo: 70, id: 'cofre_oro' }],
    ['saco_dinero', { en: [1.65, 0, -3.1], alto: 0.75, abierto: true, gira: 10 }],
    ['saco_dinero', { en: [2.95, 0, -2.0], alto: 0.65, abierto: true, gira: -20 }],
    ['maletin', { en: [1.7, 0, -2.5], abierto: true, lleno: true, gira: 160 }],
    ['papelera', { en: [-1.5, 0, -2.45] }],
    ['silla', { en: [-1.6, 0, 0.3], gira: 25, color: ORO, cojin: '#9a1230' }],
    ['silla', { en: [1.7, 0, 0.0], gira: -25, color: ORO, cojin: '#9a1230' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.0, -1.8], amplitud: 7,
    figurantes: [[0, 0, -1.2], [-2.6, 0, 0]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 14 },                                   // plano 8: medio suave desde un lado
      { pos: [-1.5, 1.9, 0.9], mira: [0, 1.15, -2.3], focal: 30 },              // plano 8, p80: ráfaga atrás, mira el escritorio
      { a: ['figurante1', 'cuadro_coronel'], plano: 'conjunto', lado: -8 },            // plano 10: Oscar y el cuadro
      { a: 'cuadro_coronel', plano: 'primer' },                                         // plano 10: ráfaga al retrato
    ],
  },
};
