// Supermercado de los años 60, de día: ventanales altos, fluorescentes, góndolas de latas, máquinas, quiosco y,
// a la izquierda, la oficina-ventanilla del gerente. El micrófono (id: 'micro') está junto al tabique de la oficina,
// al alcance del gerente (por la ventana) y de un niño desde el pasillo; el altavoz (id: 'altavoz') cuelga del techo
// sobre él. Mira a +Z; sala de 13 × 9 m, alto 4,4 m, sin techo (para que la cámara pueda picar).
import '../piezas/tienda-altavoz.js';
import '../piezas/tienda-micro.js';
import '../piezas/tienda-gondola.js';
import '../piezas/tienda-carro.js';
import '../piezas/tienda-pila.js';
import '../piezas/tienda-fluor.js';
import '../piezas/tienda-viga.js';
import '../piezas/tienda-ventanilla.js';

const ALTO = 4.4;

export default {
  luz: { base: 'dia', sol: { az: 64, el: 44 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 13, fondo: 9, alto: ALTO, sombra: true,
    pared: '#ffd666', pared_izq: '#ff9a76', pared_der: '#7fd6c8',
    suelo: { tipo: 'baldosa', color: '#fff1cf', color2: '#35b3d6', junta: '#2a8fb0', n: 4, metros: 2 },
    zocalo: '#e23b3b', zocaloAlto: 0.22,
    huecos: [
      { pared: 'fondo', x: 1.9, y: 2.55, ancho: 2.0, alto: 1.5 }, { pared: 'fondo', x: 4.9, y: 2.55, ancho: 2.0, alto: 1.5 },
      { pared: 'fondo', x: -2.0, y: 1.3, ancho: 1.7, alto: 1.4 },
      { pared: 'der', x: -1.2, y: 2.3, ancho: 2.2, alto: 1.7 }, { pared: 'der', x: 2.0, y: 2.3, ancho: 2.2, alto: 1.7 },
      { pared: 'izq', x: 1.0, y: 2.6, ancho: 2.2, alto: 1.4 }, { pared: 'izq', x: 3.4, y: 2.6, ancho: 1.8, alto: 1.4 },
    ],
  },
  suelo: { textura: '#a9b6cf', y: -0.05 },
  fondos: [{ tipo: 'ciudad', distancia: 90, alto: 24, base: 0 }, { tipo: 'colinas', distancia: 220, alto: 40, base: -2 }],
  marcas: {
    centro: [0, 0, 0], gerente: [-3, 0, -1.8], cliente: [1.2, 0, -1], compradores: [-1, 0, 0.5],
    micro: [0.6, 0, -1.1], altavoz: [0.4, 3.55, -1.35],
  },
  piezas: [
    // --- estructura del techo y luz
    ['tienda_viga', { fila: { desde: [0, ALTO - 0.17, -3.4], hasta: [0, ALTO - 0.17, 0.6], n: 3 } }],
    ['tienda_fluor', { fila: { desde: [-3.9, ALTO - 0.17, -3.4], hasta: [-3.9, ALTO - 0.17, 2.4], n: 4 } }],
    ['tienda_fluor', { fila: { desde: [3.9, ALTO - 0.17, -3.4], hasta: [3.9, ALTO - 0.17, 2.4], n: 4 } }],
    ['banderines', { en: [0, 3.85, -3.2], largo: 12.6, n: 22, caida: 0.4 }],
    ['tienda_altavoz', { en: [0.4, ALTO - 0.17, -1.4], id: 'altavoz' }],
    // --- la oficina del gerente (izquierda)
    ['tienda_ventanilla', { en: [-3.5, 0, -1.3], id: 'ventanilla' }],
    ['alfombra', { en: [-3.5, 0.015, -3.0], ancho: 4.6, largo: 2.6, color: '#c0392b', borde: '#f2b632', motivo: '#8e2a20' }],
    ['escritorio', { en: [-5.1, 0, -3.1], gira: 180, color: '#e0a35a' }],
    ['silla_oficina', { en: [-5.1, 0, -3.9], color: '#e23b3b' }],
    ['telefono', { en: [-5.4, 0.75, -3.1], tumbado: true, color: '#1f2230' }],
    ['lampara_flexo', { en: [-4.7, 0.75, -3.1], color: '#2fa866' }],
    ['archivador', { en: [-1.3, 0, -4.15], color: '#7fa6d6' }],
    ['planta', { en: [-0.95, 0, -2.0], maceta: '#e23b3b' }],
    ['ventana', { en: [-2.0, 1.3, -4.5], ancho: 1.7, alto: 1.4, marco: '#fff6dc', cortinas: '#f2b632' }],
    ['reloj_pared', { en: [-4.5, 2.7, -4.49], color: '#fff9ea', marco: '#e23b3b' }],
    ['cuadro', { en: [-5.9, 2.0, -4.49], tipo: 'paisaje', marco: '#e23b3b' }],
    // --- megafonía
    ['tienda_micro', { en: [0.6, 0, -1.1], id: 'micro' }],
    // --- pared del fondo: góndolas
    ['tienda_gondola', { en: [1.9, 0, -4.2], rotulo: 'SOUP', semilla: 3, rotuloColor: '#ff9f1c' }],
    ['tienda_gondola', { en: [3.35, 0, -4.2], rotulo: 'CEREAL', semilla: 5, rotuloColor: '#e23b3b' }],
    ['tienda_gondola', { en: [4.8, 0, -4.2], rotulo: 'CANS', semilla: 8, rotuloColor: '#2e7fd9' }],
    ['ventana', { en: [1.9, 2.55, -4.5], ancho: 2.0, alto: 1.5, marco: '#fff6dc' }],
    ['ventana', { en: [4.9, 2.55, -4.5], ancho: 2.0, alto: 1.5, marco: '#fff6dc' }],
    // --- pared derecha
    ['maquina_vending', { en: [6.05, 0, -3.5], gira: -90, color: '#e23b3b', texto: 'SODA', semilla: 2 }],
    ['maquina_vending', { en: [6.05, 0, -2.3], gira: -90, color: '#2e7fd9', texto: 'SNACKS', semilla: 5 }],
    ['kiosco', { en: [5.5, 0, 0.9], gira: -90, color: '#ff7a2f', toldo: '#ffd23f', texto: 'FRUIT' }],
    // --- pared izquierda
    ['tienda_gondola', { en: [-6.25, 0, 0.3], gira: 90, rotulo: 'PASTA', semilla: 11, rotuloColor: '#8e44ad' }],
    ['tienda_gondola', { en: [-6.25, 0, 1.8], gira: 90, rotulo: 'DRINKS', semilla: 14, rotuloColor: '#22b8cf' }],
    ['tienda_gondola', { en: [-6.25, 0, 3.3], gira: 90, rotulo: 'CANDY', semilla: 17, rotuloColor: '#d6336c' }],
    // --- primer término
    ['tienda_gondola', { en: [-2.6, 0, 3.9], alto: 1.0, baldas: 3, rotulo: 'COOKIES', semilla: 21, rotuloColor: '#2fa866' }],
    ['tienda_gondola', { en: [-1.15, 0, 3.9], alto: 1.0, baldas: 3, rotulo: 'OIL', semilla: 23, rotuloColor: '#f2b632' }],
    ['tienda_gondola', { en: [0.3, 0, 3.9], alto: 1.0, baldas: 3, rotulo: 'COFFEE', semilla: 25, rotuloColor: '#8a5a33' }],
    ['tienda_pila', { en: [-0.8, 0, 2.0], texto: '3 for 1', color: '#2e7fd9', color2: '#ffd23f', filas: 4 }],
    ['tienda_carro', { en: [-3.6, 0, 2.2], gira: 25, semilla: 2 }],
    ['tienda_carro', { en: [3.0, 0, 2.6], gira: -18, semilla: 4 }],
    ['tienda_pila', { en: [4.4, 0, 1.7], texto: 'SALE', color: '#e23b3b', color2: '#f2b632' }],
    ['caja', { en: [5.7, 0, 2.7], tipo: 'carton', tam: [0.9, 0.7, 0.7], gira: 12 }],
    ['caja', { en: [5.6, 0.7, 2.7], tipo: 'carton', tam: [0.7, 0.5, 0.6], gira: -8 }],
    ['caja', { en: [-5.6, 0, 3.7], tipo: 'madera', tam: 0.8, gira: -15 }],
    ['cartel_precio', { en: [3.3, 0, 0.5], texto: '-30%', color: '#e83f3f' }],
    ['cartel_precio', { en: [-4.9, 0, 0.6], texto: '2 for 1', color: '#2e7fd9', colorTexto: '#fff6a8' }],
    ['planta', { en: [-5.8, 0, -0.35], maceta: '#ff7a2f', alto: 1.3 }],
    ['planta', { en: [6.0, 0, 3.8], maceta: '#2e7fd9', alto: 1.5, semilla: 3 }],
  ],
  multitudes: {
    compradores: {
      tipo: 'grupo', en: 'compradores', n: 5, zona: [2.0, 1.2], separa: 0.8, accion: 'quieto', mira: 'mezcla', semilla: 7,
      base: { ropa: { color: '#ff7ab6' }, pelo: 'rizado', variantes: { colores: ['#ff7ab6', '#ffb347', '#b08cff', '#f2f2f2', '#ffd23f', '#9bd36a'] } },
      estado: { objeto: 'bolsa', pose: 'sostener', expresion: 'contento' },
    },
    // MARCHA-INICIO
    compradores_marcha: {
      tipo: 'grupo', en: 'compradores', n: 5, zona: [2.0, 1.2], separa: 0.8, accion: 'marcha', mira: 'der', semilla: 9,
      base: { ropa: { color: '#ffb347' }, pelo: 'corto', variantes: { colores: ['#ff7ab6', '#ffb347', '#b08cff', '#f2f2f2', '#ffd23f', '#9bd36a'] } },
      estado: { objeto: 'bolsa', pose: 'sostener', expresion: 'contento' },
      mueve: { vel: [0.0, 0, 0], desde: 0 },
    },
    // MARCHA-FIN
  },
  banco: {
    centro: [0, 1.5, -0.5], amplitud: 11,
    figurantes: [[-3, 0, -1.8], [1.2, 0, -1]],
    camaras: [
      { pos: [1.5, 6.4, 8.6], mira: [-1.2, 1.1, -1.6], focal: 28 },
      { a: 'micro', plano: 'medio', lado: -12, altura: 4, focal: 45 },
      { pos: [-0.8, 2.4, 3.2], mira: [0.4, 2.3, -1.4], focal: 28 },
      { a: 'gerente', plano: 'medio', lado: 8, altura: 10, focal: 40 },
      { pos: [1.0, 5.2, 9.5], mira: [0.5, 1.3, -1.0], focal: 22 },
      { a: ['gerente', 'cliente'], plano: 'conjunto', altura: 32, lado: 6, focal: 30 },
    ],
  },
};
