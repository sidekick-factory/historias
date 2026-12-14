// valle — el valle del Falerno (Campania, Italia, 217 a. C.)
// Valle verde cerrado por montañas; al fondo (z=-28) la garganta entre dos rocas, tapada por la tropa romana. Luz de día.
import '../piezas/valle-olivo.js';

const rocas = [];
// paredes de la garganta: masas de roca ocre a cada lado de la salida (hueco de unos 7 m en x = -3.5..3.5)
for (const s of [-1, 1]) {
  rocas.push(['roca', { en: [s * 10, 0, -29], escala: [1.2, 2.1, 1.3], tam: 12, color: s < 0 ? '#d49a66' : '#c98458', semilla: s < 0 ? 3 : 7, musgo: true }]);
  rocas.push(['roca', { en: [s * 8, 0, -35], escala: [1.0, 2.4, 1], tam: 11, color: '#b9754d', semilla: 11 + s }]);
  rocas.push(['roca', { en: [s * 19, 0, -27], escala: [1.4, 1.7, 1.4], tam: 12, color: '#c28a60', semilla: 5 + s, musgo: true }]);
  rocas.push(['roca', { en: [s * 28, 0, -21], escala: [1.4, 1.5, 1.5], tam: 12, color: '#cf9a6a', semilla: 9 + s }]);
  rocas.push(['roca', { en: [s * 6.2, 0, -22], escala: [0.7, 0.9, 0.8], tam: 4, color: '#dba877', semilla: 21 + s }]);
  rocas.push(['roca', { en: [s * 5.4, 0, -30.5], escala: [0.8, 1.2, 0.8], tam: 5, color: '#e0b080', semilla: 25 + s }]);
}

export default {
  luz: { base: 'dia', grado: { saturacion: 1.2 } },
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 150, base: -8, color: '#6f7fd0', bruma: 0.25 },
    { tipo: 'colinas', distancia: 150, alto: 28, base: -2, color: '#3f9a3c' },
  ],
  marcas: { aniba: [-1, 0, 3], salida: [0, 0, -28], fila_guardia: [0, 0, -26], centro: [0, 0, -8] },
  piezas: [
    // anillo de montañas que cierra el valle (anchas y bajas, no pirámides)
    ['montana', { en: [0, 0, -120], escala: [3.4, 1.3, 2], color: '#6f7fc8', semilla: 2 }],
    ['montana', { en: [-90, 0, -90], escala: [3, 1.3, 2], color: '#7a6fc0', semilla: 4 }],
    ['montana', { en: [92, 0, -95], escala: [3, 1.4, 2], color: '#6a86cf', semilla: 6 }],
    ['montana', { en: [-125, 0, -10], escala: [2, 1.3, 3], color: '#7a7fcf', semilla: 8 }],
    ['montana', { en: [128, 0, -12], escala: [2, 1.3, 3], color: '#6f78c4', semilla: 10 }],
    ['montana', { en: [-110, 0, 70], escala: [3, 1.2, 2], color: '#7a7fcf', semilla: 12 }],
    ['montana', { en: [115, 0, 75], escala: [3, 1.2, 2], color: '#6f86cf', semilla: 14 }],
    ['montana', { en: [0, 0, 130], escala: [4, 1.2, 2], color: '#7a6fc0', semilla: 16 }],
    ['montana', { en: [-46, 0, -52], escala: [1.8, 1.3, 1.3], color: '#7a6fc0', semilla: 20 }],
    ['montana', { en: [48, 0, -55], escala: [1.8, 1.4, 1.3], color: '#6a86cf', semilla: 22 }],
    // lomas verdes que cierran los lados del valle
    ['colina', { en: [-34, 0, -8], radio: 22, alto: 11, color: '#4a9b3a' }],
    ['colina', { en: [36, 0, -10], radio: 22, alto: 12, color: '#52a83c' }],
    ['colina', { en: [-32, 0, 14], radio: 18, alto: 8, color: '#58ae3e' }],
    ['colina', { en: [34, 0, 16], radio: 18, alto: 8, color: '#4a9b3a' }],
    ['colina', { en: [-38, 0, -34], radio: 20, alto: 13, color: '#3f8f40' }],
    ['colina', { en: [40, 0, -36], radio: 20, alto: 14, color: '#3f8f40' }],
    // pasillo de roca de la salida
    ...rocas,
    // más allá de la garganta: se ve que sigue, pero tapado por la tropa
    ['montana', { en: [0, 0, -70], escala: [1.6, 0.7, 1], color: '#8a78c8', semilla: 3 }],
    // camino de tierra que va de Aníbal a la salida
    ['camino', { en: [-0.5, 0.02, -27], largo: 28, ancho: 2.6, textura: 'tierra' }],
    // trigales a ambos lados del camino
    ['trigal', { en: [-9, 0, -4], ancho: 9, fondo: 6, semilla: 1 }],
    ['trigal', { en: [-9.5, 0, -11], ancho: 9, fondo: 6, semilla: 2 }],
    ['trigal', { en: [-8, 0, -18], ancho: 8, fondo: 5, semilla: 3, color: '#f0c43a' }],
    ['trigal', { en: [9, 0, -7], ancho: 9, fondo: 6, semilla: 4, color: '#f0c43a' }],
    ['trigal', { en: [9.5, 0, -14], ancho: 9, fondo: 6, semilla: 5 }],
    ['trigal', { en: [-14, 0, 4], ancho: 8, fondo: 5, semilla: 6 }],
    ['trigal', { en: [13, 0, 3], ancho: 8, fondo: 5, semilla: 7, color: '#f0c43a' }],
    ['valla', { en: [-14.5, 0, -1], largo: 8, tipo: 'madera' }],
    ['valla', { en: [6, 0, 0.5], largo: 8, tipo: 'madera' }],
    // olivos y cipreses
    ['valle_olivo', { en: [-5.5, 0, -2], semilla: 2 }],
    ['valle_olivo', { en: [5.8, 0, -5.5], semilla: 3, alto: 4 }],
    ['valle_olivo', { en: [-5, 0, -13], semilla: 4, alto: 3.8 }],
    ['valle_olivo', { en: [5, 0, -17], semilla: 5 }],
    ['valle_olivo', { en: [-17, 0, 0], semilla: 6, alto: 4.4 }],
    ['valle_olivo', { en: [17, 0, -2], semilla: 7, alto: 4.2 }],
    ['valle_olivo', { en: [-5.8, 0, 7], semilla: 8, alto: 3.2 }],
    ['valle_olivo', { en: [6.2, 0, 8], semilla: 9, alto: 3.4 }],
    ['valle_cipres', { en: [-7.5, 0, -8], alto: 7 }],
    ['valle_cipres', { en: [7.8, 0, -10], alto: 6.5 }],
    ['valle_cipres', { en: [-3.5, 0, -19.5], alto: 5.5 }],
    ['valle_cipres', { en: [4, 0, -21], alto: 6 }],
    ['valle_cipres', { en: [-16, 0, -10], alto: 8 }],
    ['valle_cipres', { en: [18, 0, -12], alto: 8 }],
    ['arbol', { dispersa: { n: 14, zona: [-30, -24, 30, 14], semilla: 5, libre: [[-1, 3, 3], [0, -10, 4], [0, -22, 6]], separa: 5, escala: [0.9, 1.5] } }],
    // primer término: matas, flores, arbustos
    ['arbusto', { en: [-6.5, 0, 11], flores: '#ffd23f' }],
    ['arbusto', { en: [6.8, 0, 11.5], flores: '#ff5d73', escala: 1.3 }],
    ['flores', { en: [-3.5, 0, 9] }],
    ['flores', { en: [4, 0, 10], colores: ['#ff5d73', '#ffffff', '#ffd23f'] }],
    ['flores', { en: [-4, 0, 5], colores: ['#b06cff', '#ffffff'] }],
    ['flores', { en: [3.2, 0, 4.5] }],
    ['hierba', { dispersa: { n: 34, zona: [-9, -2, 9, 12], semilla: 3, libre: [[-1, 3, 1.2]], separa: 1.1 } }],
    ['valle_olivo', { en: [-4.2, 0, 12.5], semilla: 12, alto: 3.6 }],
    ['arbusto', { en: [3.5, 0, 12.5], flores: '#ff8a3d', escala: 1.1 }],
    ['flores', { en: [-1.2, 0, 8.5], colores: ['#ffd23f', '#ffffff', '#ff5d73'] }],
    ['flores', { en: [1.6, 0, 7], colores: ['#b06cff', '#ffd23f'] }],
    ['flores', { en: [-3, 0, 2.2], colores: ['#ff5d73', '#ffffff'] }],
    ['flores', { en: [1.8, 0, 1.2], colores: ['#ffd23f', '#ffffff'] }],
    ['arbusto', { en: [-3.8, 0, 3.8], escala: 0.9 }],
    ['roca', { en: [-8, 0, 6], tam: 1.3, semilla: 31, musgo: true }],
    ['roca', { en: [8.5, 0, 6.5], tam: 1.0, semilla: 32 }],
    // los estandartes de la tropa, a la vista sobre el tapón de soldados
    ['estandarte', { en: [-3.5, 0, -28.6], mastil: true, color: '#d6281c', color2: '#f2c230', emblema: 'estrella', escala: 1.8, id: 'estandarte_i' }],
    ['estandarte', { en: [0, 0, -28.6], mastil: true, color: '#d6281c', color2: '#f2c230', emblema: 'corona', escala: 2.1, id: 'estandarte_c' }],
    ['estandarte', { en: [3.5, 0, -28.6], mastil: true, color: '#d6281c', color2: '#f2c230', emblema: 'estrella', escala: 1.8, id: 'estandarte_d' }],
  ],
  multitudes: {
    guardia: {
      tipo: 'formacion', en: 'fila_guardia', filas: 4, columnas: 12, separa: [0.5, 0.75], accion: 'quieto', variantes: 4, semilla: 7,
      base: { ropa: { color: '#d6281c', cinturon: '#5b3a29', patron: 'liso' }, sombrero: 'yelmo', variantes: { sombreros: ['yelmo'], colores: ['#d6281c', '#e03a26', '#c4221a'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, -8], amplitud: 30,
    figurantes: [[-1, 0, 3], [1.4, 0, 4.5]],
    camaras: [
      { pos: [0.5, 3.0, 14], mira: [-0.5, 1.2, -8], focal: 24 },                                   // general (plano 2)
      { pos: [-2.2, 1.0, 6.4], mira: [0, 2.6, -26], focal: 36 },                                   // baja hacia la salida (plano 3)
      { a: [-1, 0, 3], plano: 'americano', lado: -14, altura: 3, focal: 38 },                       // americano sobre Aníbal
    ],
  },
};
