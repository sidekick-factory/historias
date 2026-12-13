// Redacción de una web de tecnología, San Francisco, de noche (plano 21). Sala de ladrillo y hormigón 12 × 8 m:
// pared del fondo en z = −4 (ladrillo, dos ventanales con la ciudad y, en medio, el monitor `titular` con «BREAKING»).
// El redactor está en [0, 0, −0.2] junto a su mesa (a su derecha); detrás, filas de puestos con pantallas encendidas.
import '../piezas/redaccion-fila.js';
import '../piezas/redaccion-taza.js';
import '../piezas/redaccion-neon.js';
import '../piezas/redaccion-poster.js';
import '../piezas/redaccion-tablero.js';
import '../piezas/redaccion-columna.js';
import '../piezas/redaccion-luz-techo.js';
import '../piezas/redaccion-pufs.js';
import '../piezas/redaccion-cafe.js';

export default {
  luz: { base: 'interior_frio', sol: { az: 35, el: 52 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 12, fondo: 8, alto: 3.8,
    pared: { tipo: 'hormigon', color: '#7c8aa8' },
    pared_fondo: { tipo: 'ladrillo', color: '#8a4f62' },
    suelo: { tipo: 'hormigon', color: '#5e6a88' },
    techo: '#3a4270',
    zocalo: '#2a2f4a', zocaloAlto: 0.12,
    huecos: [
      { pared: 'fondo', x: -2.9, y: 0.9, ancho: 1.7, alto: 2.2 },
      { pared: 'fondo', x: 2.9, y: 0.9, ancho: 1.7, alto: 2.2 },
      { pared: 'izq', x: -1.0, y: 0.9, ancho: 2.4, alto: 2.2 },
      { pared: 'izq', x: 2.4, y: 0.9, ancho: 2.4, alto: 2.2 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 55, alto: 30, base: -2, luces: true, encendidas: 0.5, color: '#2b2f6e', color2: '#43408f' },
    { tipo: 'ciudad', distancia: 110, alto: 55, base: -6, luces: true, encendidas: 0.35, color: '#232866', semilla: 4 },
  ],
  marcas: { writer: [0, 0, -0.2], centro: [0, 0, 0] },
  piezas: [
    // ---- fondo: la pared de ladrillo ----
    ['monitor_pared', { en: [0, 2.0, -3.97], ancho: 2.9, alto: 1.63, pantalla: 'alerta', texto: 'BREAKING', luz: true, colorLuz: '#ff6a7a', fuerza: 2.2, id: 'titular' }],
    ['ventana', { en: [-2.9, 0.9, -4], ancho: 1.7, alto: 2.2, marco: '#2a2f4a' }],
    ['ventana', { en: [2.9, 0.9, -4], ancho: 1.7, alto: 2.2, marco: '#2a2f4a' }],
    ['rascacielos', { en: [-9, 0, -34], encendidas: 0.55, pisos: 30 }],
    ['rascacielos', { en: [6, 0, -40], encendidas: 0.4, pisos: 36, color: '#4a3f9a' }],
    ['rascacielos', { en: [-22, 0, -28], encendidas: 0.6, pisos: 24, color: '#2f6f9a' }],
    ['rascacielos', { en: [20, 0, -30], encendidas: 0.5, pisos: 26 }],
    ['redaccion_neon', { en: [-5.0, 2.7, -3.97], texto: 'THE BYTE', color: '#ff4fa8', luz: true }],
    ['redaccion_poster', { en: [4.85, 1.9, -3.97], texto: 'SHIP\nIT', fondo: '#f2c230', colorTexto: '#1f2a5a' }],
    ['redaccion_poster', { en: [5.55, 1.9, -3.97], texto: '404\nSLEEP', fondo: '#3dd6c4', colorTexto: '#14121c', alto: 0.95 }],
    ['redaccion_tablero', { en: [-4.8, 1.0, -3.97], semilla: 3 }],
    ['cuadro', { en: [-1.5, 1.35, -3.96], ancho: 0.6, alto: 0.5, tipo: 'retrato', semilla: 2 }],
    ['reloj_pared', { en: [1.5, 1.35, -3.96], radio: 0.22 }],
    // ---- puestos de trabajo detrás del redactor ----
    ['redaccion_fila', { en: [-2.7, 0, -3.35], n: 2, semilla: 2 }],
    ['redaccion_fila', { en: [2.7, 0, -3.35], n: 2, semilla: 5 }],
    ['redaccion_fila', { en: [-3.0, 0, -1.6], n: 2, semilla: 7, gira: 0 }],
    ['redaccion_fila', { en: [3.1, 0, -1.4], n: 2, semilla: 11 }],
    ['redaccion_fila', { en: [-3.4, 0, 1.6], n: 2, semilla: 4 }],
    ['redaccion_fila', { en: [3.4, 0, 1.8], n: 2, semilla: 9 }],
    ['redaccion_columna', { en: [-1.9, 0, -2.2] }],
    ['redaccion_columna', { en: [1.9, 0, -2.2], franja: '#3dd6c4' }],
    ['redaccion_columna', { en: [-5.4, 0, -0.5] }],
    ['redaccion_columna', { en: [5.4, 0, -0.5], franja: '#3dd6c4' }],
    // ---- la mesa del redactor, a su derecha, con la pantalla vuelta hacia él ----
    ['escritorio', { en: [0.95, 0, 0.1], gira: -55, id: 'mesa_writer', color: '#e9e2cf', patas: '#2f3340' }],
    ['ordenador', { en: [0.95, 0.75, 0.1], gira: -55, pantalla: 'codigo', acento: '#ffd166', luz: true, colorLuz: '#8fc2ff', fuerza: 1.4, id: 'pc_writer' }],
    ['redaccion_taza', { en: [0.55, 0.75, 0.45], color: '#f6c32c' }],
    ['lampara_flexo', { en: [1.15, 0.75, -0.45], color: '#ff4fa8', luz: false }],
    ['silla_oficina', { en: [1.7, 0, 0.55], gira: -40 }],
    // ---- primer término ----
    ['planta', { en: [-0.95, 0, 0.9], alto: 1.3, semilla: 3 }],
    ['papelera', { en: [0.7, 0, -0.6] }],
    ['redaccion_puf', { en: [-1.6, 0, -0.2], color: '#7b4ccf' }],
    ['alfombra', { en: [0, 0.012, 0], ancho: 3, largo: 2.2, color: '#d6336c', borde: '#ffd84a', motivo: '#8a1f55' }],
    // ---- paredes laterales ----
    ['redaccion_cafe', { en: [5.4, 0, -2.6], gira: -90 }],
    ['maquina_vending', { en: [5.5, 0, 0.3], gira: -90, color: '#3d7fd9', texto: 'SNACKS' }],
    ['redaccion_tablero', { en: [5.97, 1.0, 2.6], gira: -90, semilla: 8 }],
    ['estanteria', { en: [-5.78, 0, 3.2], gira: 90, ancho: 1.6, semilla: 4 }],
    ['ventana', { en: [-5.9, 0.9, -1.0], gira: 90, ancho: 2.4, alto: 2.2, marco: '#2a2f4a' }],
    ['ventana', { en: [-5.9, 0.9, 2.4], gira: 90, ancho: 2.4, alto: 2.2, marco: '#2a2f4a' }],
    ['planta', { en: [-5.0, 0, 1.0], alto: 1.6, semilla: 6 }],
    ['planta', { en: [-4.9, 0, -3.3], semilla: 9 }],
    ['maceta', { en: [4.9, 0, -3.3], tipo: 'cactus', semilla: 2 }],
    ['planta', { en: [5.0, 0, 3.3], alto: 1.5, semilla: 1 }],
    ['impresora', { en: [-4.6, 0.75, -1.65] }],
    // ---- techo ----
    ['redaccion_luz_techo', { en: [-2.5, 3.8, -2.5], largo: 3.2, luz: true }],
    ['redaccion_luz_techo', { en: [2.5, 3.8, -2.5], largo: 3.2 }],
    ['redaccion_luz_techo', { en: [-2.5, 3.8, 0.8], largo: 3.2 }],
    ['redaccion_luz_techo', { en: [2.5, 3.8, 0.8], largo: 3.2 }],
    ['lampara', { en: [0, 3.8, 1.6], tipo: 'techo', luz: false }],
  ],
  banco: {
    centro: [0, 1.2, -1], amplitud: 12,
    figurantes: [[0, 0, -0.2]],
    camaras: [
      { pos: [0.1, 1.45, 2.1], mira: [0, 1.5, -0.2], focal: 28, empuje: 0.045 },
      { pos: [-0.3, 1.2, 2.6], mira: [0.2, 1.6, -0.4], focal: 24, empuje: 0.045 },
      { pos: [0.5, 1.9, 5.5], mira: [0, 1.4, -1.5], focal: 24 },
    ],
  },
};
