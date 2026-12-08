// Plató «arena» · el CORTE del fondo del mar frente a Tiro, de noche (luz `noche`, con color): la explicación de la barra de arena.
// Es un «tanque» visto de frente: la línea del agua en y = 0 y, debajo, el corte lateral del mar (cristal en z = 1,5) con el
// lecho a y = −5,5, la barra de arena sumergida (cresta a −1,3 m) y el agua en calma; arriba, el mar abierto con la isla amurallada a la
// derecha, botes lejanos y las olas que vienen de la derecha. A la izquierda, la tierra firme (la playa) de la que sale la barra.
//
//   barra       arena en capas, de x = −9 (tierra) a x = 5,2 (punta, apunta a la isla). Origen en su base (y = −5,5) y en su eje
//               (z = −2): escalar en y/z la hace crecer hacia arriba y hacia el fondo. Cresta plana a y = −1,3.
//   isla_castillo  isla amurallada en [10, 0, −6] (el castillo sube hasta ~+4,5 m).
//   olas        seis arcos de espuma centrados en la isla; se mueven solos (anima): llegan desde la derecha, se estrechan y rompen
//               contra la orilla; a la izquierda el agua está en calma. partes.arco0..5: escala (x,z) = radio/24, escala y = altura.
//   piedras     6 sillares apilados sobre la cresta en [0, 0.4, −2] (cima a y = 0,49: ahí va el rey) + escombros.
//               EN REPOSO OCULTAS (las saca el plano P20: `piezas.piedras.visible = true`).
//   sillar_final  el último sillar, también oculto en reposo; su sitio (el escalón de la derecha) es [2.05, −0.74, −2]. P20 lo
//               deja caer desde arriba hasta ahí.
//   bajio       franja turquesa translúcida sobre la superficie, encima de la barra: marca desde arriba dónde está la cresta.
//   tierra      playa de la izquierda (x < −9). El fondo del corte (lecho, telón de agua, cristal) no tiene id.
import '../piezas/arena-perfil.js';
import '../piezas/arena-barra.js';
import '../piezas/arena-fondo.js';
import '../piezas/arena-isla.js';
import '../piezas/arena-calzada.js';
import '../piezas/arena-vida.js';

const LECHO = -5.5;

const marcas = {
  agua: [0, 0, 0],
  empalme: [0, 0.4, -2],
  isla_marca: [10, 0, -6],
  rey_arena: [0, 0.5, -2],        // sobre la cima de `piedras`
  cresta: [0, -1.3, -2],          // la cresta de la barra
  punta: [5, -5.4, -2],           // la punta de la barra (donde se acaba)
  orilla: [-11.5, 0, 1],          // donde la playa se mete en el agua
  sillar_final: [2.05, -0.74, -2],
};

const roca = (en, tam, semilla, color = '#9a8fb8') => ['roca', { en, tam, semilla, color }];
const alga = (x, z, alto, semilla, color = '#2fc99a', y = LECHO + 0.04) => ['arena_alga', { en: [x, y, z], alto, semilla, color, n: 4 }];
const coral = (x, z, semilla, color, alto = 0.8, y = LECHO + 0.04) => ['arena_coral', { en: [x, y, z], semilla, color, alto }];

const piezas = [
  // el mar, el tanque y el fondo
  ['mar', { en: [0, -0.03, 1.5 - 350], ancho: 1400, fondo: 700, color: '#1f86e8' }],
  ['arena_telon', { en: [0, -5.6, -16] }],
  ['arena_lecho', { en: [0, LECHO, 0] }],
  ['arena_cristal', { en: [0, 0, 1.52] }],

  // la barra, la tierra, la isla, las olas y el bajío
  ['arena_barra', { en: [0, LECHO, -2], id: 'barra' }],
  ['arena_tierra', { en: [0, LECHO, 1.0], id: 'tierra' }],
  ['arena_isla', { en: [10, 0, -6], id: 'isla_castillo' }],
  ['arena_olas', { en: [10, 0, -6], id: 'olas' }],
  ['arena_bajio', { en: [0, 0, -2], id: 'bajio' }],

  // la calzada del rey (ocultas en reposo, ver montar)
  ['arena_piedras', { en: [0, 0.4, -2], id: 'piedras' }],
  ['arena_sillar', { en: [2.05, -0.74, -2], id: 'sillar_final' }],

  // botes lejanos
  ['barco', { en: [-14, 0, -30], gira: 6, escala: 1.4, vela: '#8e3fb0', color2: '#b979dc' }],
  ['barco', { en: [29, 0, -23], gira: -8, escala: 1.2, vela: '#f6eedb', color2: '#e0402f' }],
  ['barco', { en: [-3, 0, -52], gira: 4, escala: 1.9, vela: '#f2c230', color2: '#c0392b' }],
  ['barco', { en: [46, 0, -44], gira: -4, escala: 1.7, vela: '#8e3fb0', color2: '#b979dc' }],

  // islotes lejanos y boyas que rompen la línea del horizonte
  roca([-30, -0.8, -20], 3.2, 51, '#8a6ab5'), roca([42, -0.8, -14], 2.6, 52, '#b3507a'), roca([-12, -0.4, -16], 1.4, 53, '#8a6ab5'), roca([22, -0.4, -34], 2.2, 54, '#6f5fb0'),

  // algas, corales y rocas en la rendija de agua de delante de la barra (z de 0,6 a 1,4)
  alga(-8.0, 1.0, 1.6, 1), alga(-5.6, 0.9, 1.2, 2, '#38d68a'), alga(-2.6, 1.1, 1.8, 3), alga(0.8, 0.9, 1.3, 4, '#38d68a'),
  alga(3.2, 1.0, 1.7, 5), alga(5.6, 1.1, 1.4, 6, '#38d68a'),
  coral(-6.9, 1.1, 1, '#ff5d8f'), coral(-3.7, 0.95, 2, '#ff9d2e', 0.7), coral(2.0, 1.1, 3, '#c04bd8'), coral(4.3, 0.9, 4, '#ff5d8f', 0.9),
  roca([-4.4, LECHO, 1.15], 0.5, 31, '#7e6ab5'), roca([1.7, LECHO, 1.1], 0.42, 32, '#b3507a'), roca([-7.7, LECHO, 0.9], 0.4, 33, '#5f8fd6'),
  ['arena_burbujas', { en: [-1.4, LECHO + 0.2, 1.1], alto: 4.0, n: 7, semilla: 2 }],
  ['arena_burbujas', { en: [5.7, LECHO + 0.2, 1.1], alto: 4.0, n: 6, semilla: 5 }],
  // peces en la rendija (z entre 0,7 y 1,3), por encima de la cresta y delante de la cara de la barra
  ['arena_pez', { en: [-4, -0.75, 1.0], amplitud: 3.5, periodo: 11, fase: 0.1, color: '#ff9f2e' }],
  ['arena_pez', { en: [2, -1.0, 1.15], amplitud: 3.0, periodo: 9, fase: 0.55, color: '#ff5d8f', tam: 0.9 }],
  ['arena_pez', { en: [-3, -2.6, 1.05], amplitud: 3.2, periodo: 13, fase: 0.8, color: '#f2e23c', tam: 1.1 }],
  ['arena_pez', { en: [3, -3.7, 0.9], amplitud: 2.4, periodo: 10, fase: 0.3, color: '#4fd0ff', tam: 0.9 }],
  ['arena_pez', { en: [-1, -4.5, 1.2], amplitud: 3.6, periodo: 12, fase: 0.45, color: '#ff9f2e', tam: 0.8 }],
  ['arena_pez', { en: [22, -2.5, -3], amplitud: 3.5, periodo: 12, fase: 0.2, color: '#ff5d8f' }],

  // el fondo a la derecha de la isla (más allá de su orilla)
  alga(18.6, 0.4, 1.8, 11), alga(20.4, -1.0, 1.4, 12, '#38d68a'), alga(24.0, 0.6, 2.0, 13), alga(27.5, -0.4, 1.5, 14, '#38d68a'),
  alga(1.4 + 16.0, 1.1, 1.2, 15),
  coral(19.8, 1.0, 5, '#c04bd8'), coral(23.0, 0.2, 6, '#ff9d2e', 1.0), coral(26.0, 1.0, 7, '#ff5d8f', 0.9), coral(30.5, 0.4, 8, '#c04bd8', 1.1),
  roca([21.5, LECHO, 1.0], 0.7, 41, '#7e6ab5'), roca([28.8, LECHO, 0.6], 0.9, 42, '#b3507a'), roca([32.5, LECHO, 1.0], 0.5, 43, '#5f8fd6'),
  roca([12, LECHO, 0.8], 0.6, 44, '#7e6ab5'), roca([16, LECHO, 1.0], 0.45, 45, '#b3507a'),
  ['arena_burbujas', { en: [22.2, LECHO + 0.2, 1.0], alto: 4.5, n: 7, semilla: 8 }],

  // la playa de la tierra firme (izquierda): palmeras, un bote varado, sacos, una tienda y una hoguera
  ['arbol', { en: [-19, 1.12, -4], tipo: 'palmera', alto: 7, semilla: 2 }],
  ['arbol', { en: [-23.5, 1.15, 0], tipo: 'palmera', alto: 8.5, semilla: 5 }],
  ['arbol', { en: [-27, 1.15, -6], tipo: 'palmera', alto: 6.5, semilla: 7 }],
  ['arbol', { en: [-15.4, 0.55, -9], tipo: 'palmera', alto: 6, semilla: 3 }],
  ['saco', { en: [-17.2, 0.9, -0.5], alto: 0.6, gira: 20 }],
  ['barril', { en: [-18.2, 1.0, -1.6], alto: 0.8, radio: 0.32 }],
  ['tienda', { en: [-21.5, 1.15, -8], color: '#f3e8cf', color2: '#c98f4a' }],
  ['hoguera', { en: [-17.8, 1.1, -5.4], luz: true }],
  roca([-12.8, 0.1, -1.3], 0.8, 21, '#8a7fb0'), roca([-20, 1.1, 1.0], 0.55, 22, '#a99a8a'), roca([-30, 1.1, -1.5], 1.2, 23, '#8a7fb0'),
  ['hierba', { dispersa: { n: 16, zona: [-36, -12, -15, 0.2], semilla: 8, libre: [[-18, -5, 2]], separa: 2, y: 1.1 }, color: '#7fc24a', alto: 0.7 }],
];

export default {
  luz: {
    base: 'noche',
    sol: { az: 28, el: 36, color: [0.74, 0.82, 1.0], fuerza: 1.0 },
    ambiente: { cielo: [0.22, 0.3, 0.66], suelo: [0.2, 0.22, 0.46] },
    niebla: { color: '#2b3784', cerca: 70, lejos: 560 },
  },
  cielo: { nubes: 5 },
  suelo: false,
  fondos: [{ tipo: 'colinas', distancia: 520, alto: 26, base: -2, color: '#2a3a8c' }],
  marcas,
  piezas,
  multitudes: {},
  montar(plato) {
    // en reposo la calzada no existe: la saca P20 (visible = true)
    const banco = typeof document !== 'undefined' && /^Banco/.test(document.title);   // el banco de pruebas las enseña
    if (!banco) for (const id of ['piedras', 'sillar_final']) if (plato.piezas[id]) plato.piezas[id].visible = false;
  },
  banco: {
    centro: [2, -1.5, -2], amplitud: 18,
    figurantes: [marcas.rey_arena, [-17, 1.15, -2.5]],
    camaras: [
      { pos: [7, 3.2, 21], mira: [4, -0.4, -3], focal: 30 },                         // 1 · P14 arriba (empieza en la superficie)
      { pos: [1.5, -2.6, 13], mira: [0.5, -2.6, -2], focal: 30 },                    // 2 · P14 abajo (`a: 'barra'`)
      { pos: [0.5, -1.0, 6.0], mira: [0.5, -1.0, -2], focal: 40 },                   // 3 · P18 la cresta bajo la línea del agua
      { a: 'figurante1', plano: 'americano', lado: 28, altura: 4 },                  // 4 · P20 el rey sobre las piedras
      { pos: [4, 1.8, 24], mira: [14, 1.0, -6], focal: 30 },                         // 5 · P15 la isla y las olas
      { pos: [-7, 0.8, 5], mira: [9, -0.5, -7], focal: 30 },                         // 6 · P19 a lo largo de la barra al castillo
      { pos: [-15, 2.6, 9], mira: [-6, -0.5, -3], focal: 30 },                       // 7 · P19 el principio: la orilla
      { pos: [24, 2.4, 12], mira: [14, 0.2, -6], focal: 30 },                        // 9 · P15 las olas llegando por la derecha
      { pos: [-2.5, 1.2, 10], mira: [0.5, 0.2, -2], focal: 45 },                     // 8 · P20 la pila de piedras desde delante
    ],
  },
};
