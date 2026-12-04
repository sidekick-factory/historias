// Plató «muelle» · el puerto de madera de Boston (1806).
// El muelle de tablones (y = 0) va de x −9 a 13 y de z −2,3 (borde del mar) a 8. El mar está en y = −0,55. A la izquierda,
// tierra firme de adoquín con el almacén y las casas del puerto; un espigón sale hacia el mar en x ≈ −7,3.
// Los barcos flotan en y = −0,55. Cámara de referencia: general desde z+ ligeramente a la izquierda.
//
// Ids que mueve la historia:
//   barco_sale     barco_hielo (filas 3) en el agua, atrás a la izquierda; se aleja hacia la derecha (planos 2 y 15). Visible.
//   barco_amarrado el bergantín recién comprado (barco, sin carga) atracado en `barco_amarre`. Visible. (plano 5)
//   barco_carga    barco_hielo `filas: 4` atracado en `barco_amarre` (plano 14). OCULTO en reposo: lo enseña el plano
//                  (`piezas.barco_carga.visible = true` y `piezas.barco_amarrado.visible = false`).
//   montana_hielo  la pila grande (n 18, bloques de 0,7 m; cima plana en y ≈ 2,35: marca `cima`), con `montana_fondo` detrás.
//   hielo_suelto   el bloque que pisa el capitán, en `bloque_resbala`.
//   kiosco         el quiosco «PRENSA».
//   contenedor     el cubo de basura con el bloque envuelto en aserrín (partes.monton); `cartel_precio` «$$$» OCULTO en reposo.
//   grua           la grúa de madera (partes.red cuelga con 2 bloques; partes.pescante).
//   multitud, multitud_izq   gente de Boston vitoreando (solo el plano 23: en los demás, `multitudes: []`).
import '../piezas/hielo.js';
import '../piezas/muelle-cubierta.js';
import '../piezas/muelle-amarre.js';
import '../piezas/muelle-almacen.js';
import '../piezas/muelle-grua.js';
import '../piezas/muelle-cubo.js';
import REPARTO from '../reparto.js';

const MAR = -0.55;

const marcas = {
  muelle_pie: [0, 0, 1],
  kiosco: [-3, 0, -1],
  periodista: [-2.1, 0, 0.7],       // delante del quiosco, a su derecha (planos 6, 7, 23)
  tudor: [0.8, 0, 2],
  capitan: [-1.2, 0, 2],
  bolsa: [0.8, 0, 2],
  barco_amarre: [4, 0, -4],
  montana: [0, 0, -0.5],
  cima: [0, 2.35, -0.5],            // la cima plana de la montaña de hielo (Tudor de pie, planos 24)
  trono_basura: [3.5, 0, 1.5],
  bloque_resbala: [-0.4, 0, 3],
  mar_salida: [14, MAR, -12],       // por donde sale el barco (a la derecha)
  horizonte: [0, 2, -60],
};

const piezas = [
  // —— el mar y las orillas
  ['mar', { en: [0, MAR, -140], ancho: 500, fondo: 300, color: '#2b86d6' }],
  ['muelle_cubierta', { en: [2, 0, 2.85], ancho: 22, fondo: 10.3, grueso: 1.3, textura: 'tablones', color: '#b98a55', borde: true }],
  ['muelle_cubierta', { en: [-24.5, 0, -9], ancho: 31, fondo: 38, grueso: 1.3, textura: 'adoquin', color: '#aaa3ad', semilla: 5 }],
  ['muelle_cubierta', { en: [0, 0, 24], ancho: 90, fondo: 32, grueso: 1.3, textura: 'adoquin', color: '#aaa3ad', semilla: 6 }],
  ['muelle_cubierta', { en: [-7.3, 0, -9.2], ancho: 2.4, fondo: 14, grueso: 1.3, textura: 'tablones', color: '#a97c4a', semilla: 9 }],   // espigón

  // —— fondo lejano: la otra orilla del puerto (casas y campanario) y barcos fondeados
  ['muelle_cubierta', { en: [0, 0, -78], ancho: 220, fondo: 14, grueso: 1.3, textura: 'adoquin', color: '#9a9ba8', semilla: 8 }],
  ['casa', { fila: { desde: [-70, 0, -75], hasta: [70, 0, -75], n: 9 }, escala: 2.6, ancho: 5, pisos: 3, color: '#f0dcc0', tejado: '#a8483a', semilla: 21 }],
  ['casa', { fila: { desde: [-62, 0, -83], hasta: [64, 0, -83], n: 8 }, escala: 3, ancho: 6, pisos: 4, color: '#c98a6a', tejado: '#4f6a8a', semilla: 31 }],
  ['torre', { en: [18, 0, -80], escala: 2.4, radio: 1.2, alto: 9, cuadrada: true, color: '#f1e6cc', tejado: '#3f6aa8' }],
  ['barco', { en: [-22, MAR, -34], largo: 11, color: '#7a4a2a', vela: '#f1e6cc', color2: '#a8382c', gira: 180, escudos: false }],
  ['barco', { en: [26, MAR, -48], largo: 14, color: '#4a3f58', vela: '#f4ead4', color2: '#d4a537', escudos: false }],
  ['barco', { en: [-48, MAR, -56], largo: 12, color: '#6b4a30', vela: '#efe4c8', color2: '#2a6fb0', gira: 180, escudos: false }],
  ['barco', { en: [48, MAR, -64], largo: 12, color: '#55402e', vela: '#e8ddc4', color2: '#8e3a4a', escudos: false }],

  // —— el barco del hielo que se va, el comprado y el cargado
  ['barco_hielo', { en: [-1.5, MAR, -12], filas: 3, id: 'barco_sale' }],
  ['barco', { en: [4, MAR, -4], largo: 9, color: '#9a6535', vela: '#f6eedb', color2: '#1f8fd0', escudos: false, id: 'barco_amarrado' }],
  ['barco_hielo', { en: [4, MAR, -4], filas: 4, id: 'barco_carga' }],
  ['muelle_bolardo', { en: [0.9, 0, -1.65] }],
  ['muelle_bolardo', { en: [7.4, 0, -1.65] }],
  ['muelle_cabo', { en: [0.9, 0, -1.65], desde: [0, 0.4, 0], hasta: [-0.4, 0.5, -1.15], caida: 0.18 }],
  ['muelle_cabo', { en: [7.4, 0, -1.65], desde: [0, 0.4, 0], hasta: [0.8, 0.5, -1.2], caida: 0.18 }],

  // —— tierra firme: almacén y casas del puerto
  ['muelle_almacen', { en: [-17, 0, -3.5], ancho: 11, fondo: 7, alto: 5.2, color: '#b8573f', tejado: '#475a78' }],
  ['casa', { en: [-12.6, 0, -9], gira: 90, ancho: 5, fondo: 4.4, pisos: 3, color: '#f2e4c6', tejado: '#a8483a', semilla: 2 }],
  ['casa', { en: [-12.8, 0, -15], gira: 90, ancho: 5.5, fondo: 4.4, pisos: 2, color: '#e9c98d', tejado: '#4f6a8a', semilla: 5 }],
  ['casa', { en: [-12.6, 0, -21], gira: 90, ancho: 5, fondo: 4.4, pisos: 3, color: '#cfe3d4', tejado: '#a8483a', semilla: 7 }],
  ['casa', { en: [-24, 0, -11], ancho: 6, fondo: 4.6, pisos: 3, color: '#f4dcc2', tejado: '#4f6a8a', semilla: 11 }],
  ['casa', { en: [-31, 0, -11.5], ancho: 5, fondo: 4.4, pisos: 2, color: '#d9d6f0', tejado: '#a8483a', semilla: 13 }],
  ['casa', { en: [-36, 0, -4], ancho: 5.5, fondo: 4.4, pisos: 3, color: '#f2e4c6', tejado: '#a8483a', semilla: 17 }],
  ['arbol', { en: [-13.5, 0, 5.6], alto: 6.5, color: '#86b83c', semilla: 3 }],
  ['arbol', { en: [-27, 0, 5.5], alto: 7, color: '#6fae3f', semilla: 5 }],
  ['arbusto', { en: [-10.2, 0, 3.6], flores: '#f2d04a' }],

  // —— espigón con su farola y sus barriles
  ['muelle_bolardo', { en: [-7.9, 0, -15.5] }],
  ['muelle_bolardo', { en: [-6.7, 0, -15.5] }],
  ['barril', { en: [-7.6, 0, -13.6] }],
  ['barril', { en: [-6.8, 0, -13.0], alto: 0.9 }],
  ['farola', { en: [-7.3, 0, -15], alto: 4, fuerza: 2.2, alcance: 11 }],
  ['caja', { en: [-7.4, 0, -10.2], tam: 0.7, gira: 12 }],

  // —— el muelle: quiosco, grúa, montaña de hielo, contenedor
  ['kiosco', { en: [-3, 0, -1], color: '#2a6fb0', toldo: '#f2c230', texto: 'PRENSA', id: 'kiosco' }],
  ['pila_hielo', { en: [0, 0, -1.25], n: 15, tam: 0.7, semilla: 4, id: 'montana_fondo' }],
  ['pila_hielo', { en: [0, 0, -0.5], n: 18, tam: 0.7, semilla: 2, id: 'montana_hielo' }],
  ['pila_hielo', { en: [2.5, 0, 3.7], n: 3, tam: 0.6, semilla: 6 }],
  ['hielo', { en: [-0.4, 0, 3], tam: 0.6, gira: 8, id: 'hielo_suelto' }],
  ['muelle_grua', { en: [10.2, 0, -1.4], gira: -28, id: 'grua' }],
  ['muelle_cubo', { en: [3.6, 0, 1.5], gira: -8, id: 'contenedor' }],
  ['cartel_precio', { en: [4.9, 0, 1.9], texto: '$$$', color: '#e8a31f', colorTexto: '#fffbe0', id: 'cartel_precio' }],

  // —— mercancías, carros y cosas del puerto (primeros términos y laterales)
  ['barril', { en: [-6.2, 0, 0.6] }], ['barril', { en: [-5.4, 0, 0.9], alto: 0.95 }], ['barril', { en: [-5.9, 0, -0.2] }],
  ['barril', { en: [-5.8, 1.0, 0.5], alto: 0.9, gira: 30 }],
  ['barril', { en: [-4.9, 0, 4.2], alto: 0.95 }], ['barril', { en: [-4.1, 0, 4.7] }],
  ['caja', { en: [9.6, 0, 3.2], tam: [0.9, 0.8, 0.9], gira: 14 }], ['caja', { en: [10.7, 0, 3.0], tam: 0.8, gira: -8 }],
  ['caja', { en: [10.1, 0.8, 3.1], tam: 0.7, gira: 30 }],
  ['caja', { en: [8.3, 0, 5.4], tam: 0.7, tipo: 'carton' }],
  ['caja', { en: [6.8, 0, 4.9], tam: [0.8, 0.6, 0.8], gira: -20 }], ['saco', { en: [5.9, 0, 5.5], tumbado: true }], ['saco', { en: [5.5, 0, 4.6] }],
  ['barril', { en: [-2.9, 0, 6.2], alto: 0.9 }], ['caja', { en: [-1.2, 0, 5.9], tam: 0.6, tipo: 'carton', gira: 25 }],
  ['hielo', { en: [1.9, 0, 0.9], tam: 0.28, gira: 20 }], ['hielo', { en: [-1.5, 0, 1.1], tam: 0.22, gira: -30 }], ['hielo', { en: [2.3, 0, 2.6], tam: 0.3, gira: 40 }],
  ['muelle_rollo', { en: [3.4, 0, 5.7], gira: 70 }],
  ['fardo', { en: [11.6, 0, 1.0], n: 4, semilla: 3 }],
  ['saco', { en: [8.6, 0, 0.6], tumbado: true }], ['saco', { en: [9.4, 0, 0.1] }],
  ['carro', { en: [-8.4, 0, 3.4], carga: 'barriles' }],
  ['muelle_rollo', { en: [1.9, 0, -1.55], gira: 20 }],
  ['muelle_rollo', { en: [-4.6, 0, 2.2], gira: -20 }],
  ['cartel', { en: [-8.5, 0, 0.6], texto: 'MUELLE 3', tipo: 'poste', alto: 2.1, fondo: '#2a6fb0' }],
  ['farola', { en: [11.8, 0, -0.2], alto: 4.2, fuerza: 2.4, alcance: 12 }],
  ['farola', { en: [-6.6, 0, 3.8], alto: 4.2, fuerza: 2.4, alcance: 12 }],
  ['tronco', { en: [11.5, 0, 6], gira: 90, largo: 1.8 }],
  ['charco', { en: [-1.9, 0.015, 4.4], ancho: 1.6, fondo: 0.9, color: '#6fb3e8' }],
  ['charco', { en: [6.1, 0.015, 0.3], ancho: 1.3, fondo: 0.8, color: '#6fb3e8' }],
  ['banderines', { en: [-7.5, 4.6, 4.1], largo: 17, caida: 0.5, gira: 0 }],
];

const multitudes = {
  multitud: {
    tipo: 'grupo', en: [7.3, 0, 3.4], n: 9, zona: [4.2, 3.2], separa: 1.0, accion: 'vitorea', mira: 'izq', variantes: 5, semilla: 4,
    base: { cuerpo: 'tubo', ropa: { color: '#4f7fb5', cinturon: '#5b3a29' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'gorra', 'boina', 'gorro', 'bonete'], colores: ['#4f7fb5', '#b0413e', '#8e7cc3', '#d9c9a0', '#5a6a85', '#c26a8a'] } },
    estado: { expresion: 'contento' },
  },
  multitud_izq: {
    tipo: 'grupo', en: [-6.4, 0, 2.2], n: 5, zona: [2.4, 3.0], separa: 1.0, accion: 'vitorea', mira: 'der', variantes: 5, semilla: 8,
    base: { cuerpo: 'tubo', ropa: { color: '#b0413e', cinturon: '#5b3a29' }, sombrero: 'gorra', variantes: { sombreros: ['sombrero', 'gorra', 'boina', 'bonete'], colores: ['#8e7cc3', '#b0413e', '#4f7fb5', '#c26a8a', '#d9c9a0'] } },
    estado: { expresion: 'contento' },
  },
};

// —— el banco: las cámaras de los planos reales (2, 5, 6, 7, 14, 15, 23, 24)
const T = { tudor: { en: 'tudor', mira: 'der', pose: 'senalar', expresion: 'orgulloso' } };
const CAP = { capitan: { en: 'capitan', mira: 'der', pose: 'cruzados', expresion: 'asco' } };
const PER = { periodista: { en: 'periodista', mira: 'der', pose: 'senalar', expresion: 'risa', objeto: 'pergamino' } };
const BANCO = [
  // 2 · americano de Tudor de espaldas-3/4 saludando al barco
  { camara: { a: 'tudor', plano: 'americano', lado: -20, focal: 40 }, actores: { tudor: { en: 'tudor', mira: 'der', espaldas: true, pose: 'saludar', expresion: 'contento' } } },
  // 2 · general siguiendo el barco que sale
  { camara: { pos: [-10, 2.8, 12], mira: [-1, 2, -4], focal: 24 }, actores: { tudor: { en: 'tudor', mira: 'der', espaldas: true, pose: 'saludar', expresion: 'contento' } } },
  // 5 · medio de capitán y Tudor
  { camara: { a: ['capitan', 'tudor'], plano: 'medio', focal: 35 }, actores: { ...CAP, tudor: { en: 'tudor', mira: 'izq', pose: 'ofrecer', expresion: 'nervioso' } } },
  // 5 · ráfaga a Tudor con el barco detrás
  { camara: { a: 'tudor', plano: 'medio', lado: -50, focal: 35 }, actores: { tudor: { en: 'tudor', mira: 'der', pose: 'ofrecer', expresion: 'contento', objeto: 'bolsa' } } },
  // 6 · primer del periodista frente al quiosco
  { camara: { a: 'periodista', plano: 'primer', focal: 50 }, actores: { ...PER, tudor: { en: 'tudor', mira: 'izq', pose: 'abajo', expresion: 'triste' } } },
  // 7 · americano de los tres
  { camara: { a: ['periodista', 'capitan', 'tudor'], plano: 'americano', focal: 35 }, actores: { ...PER, capitan: { en: [-0.5, 0, 2.9], mira: 'der', pose: 'abajo', expresion: 'dolor' }, tudor: { en: 'tudor', mira: 'izq', pose: 'jarras', expresion: 'enfado' } } },
  // 14 · atardecer: americano de Tudor con la pila
  { luz: 'atardecer', camara: { pos: [3.2, 1.8, 7], mira: [0, 1.4, 0], focal: 30 }, actores: { ...T } , alFotograma: (t, { piezas }) => { piezas.barco_carga.visible = true; piezas.barco_amarrado.visible = false; } },
  // 14 · atardecer: general del barco enorme
  { luz: 'atardecer', camara: { pos: [-3, 3, 13], mira: [4, 2.6, -4], focal: 26 }, actores: { ...T }, alFotograma: (t, { piezas }) => { piezas.barco_carga.visible = true; piezas.barco_amarrado.visible = false; } },
  // 15 · general atardecer (el barco se aleja)
  { luz: 'atardecer', camara: { pos: [-2, 2.6, 12], mira: [5, 2.4, -25], focal: 24 }, actores: {}, alFotograma: (t, { piezas }) => { piezas.barco_sale.position.set(10, MAR, -26); piezas.barco_sale.scale.setScalar(0.7); } },
  // 15 · el mismo plano, ya de noche
  { luz: 'noche', camara: { pos: [-2, 2.6, 12], mira: [5, 2.4, -25], focal: 24 }, actores: {}, alFotograma: (t, { piezas }) => { piezas.barco_sale.position.set(14, MAR, -40); piezas.barco_sale.scale.setScalar(0.45); } },
  // 23 · amanecer: medio de los dos burlones
  { luz: 'amanecer', camara: { a: ['periodista', 'capitan'], plano: 'medio', focal: 35 }, actores: { periodista: { en: 'periodista', mira: 'der', pose: 'abajo', expresion: 'dolor' }, capitan: { en: [-0.8, 0, 1.6], mira: 'der', pose: 'cruzados', expresion: 'dolor' } }, multitudes: ['multitud', 'multitud_izq'] },
  // 23 · ráfaga a Tudor sobre la montaña
  { luz: 'amanecer', camara: { a: 'tudor', plano: 'medio', lado: 8, focal: 40 }, actores: { tudor: { en: 'cima', mira: 'izq', pose: 'celebrar', expresion: 'orgulloso' } }, multitudes: ['multitud', 'multitud_izq'] },
  // 24 · medio de Tudor coronado sobre la pila
  { luz: 'amanecer', camara: { a: 'tudor', plano: 'medio', focal: 38 }, actores: { tudor: { en: 'cima', mira: 'der', pose: 'celebrar', expresion: 'risa' } }, multitudes: [] },
  // 24 · detalle del contenedor
  { luz: 'amanecer', camara: { a: 'contenedor', plano: 'medio', lado: -15, focal: 40 }, actores: {}, multitudes: [], alFotograma: (t, { piezas }) => { piezas.cartel_precio.visible = true; } },
  // 23 · la multitud (comprobación)
  { luz: 'amanecer', camara: { pos: [2, 1.8, 10], mira: [6, 1.4, 3], focal: 30 }, actores: { tudor: { en: 'cima', mira: 'izq', pose: 'celebrar', expresion: 'orgulloso' } }, multitudes: ['multitud', 'multitud_izq'] },
];

export default {
  luz: { base: 'dia', sol: { az: -52, el: 36 } },
  cielo: { nubes: 8 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 46, base: -9, color: '#7c9d92', color2: '#9ab8ad', bruma: 0.5, semilla: 4 },
    { tipo: 'pueblo', distancia: 330, alto: 16, base: -4, color: '#c9a9a0', color2: '#a9b2c9', bruma: 0.4, semilla: 2 },
  ],
  marcas,
  piezas,
  multitudes,
  montar(plato) {
    // en reposo, ocultos: el barco cargado (lo enseña el plano 14) y el cartel «$$$» (plano 24)
    for (const id of ['barco_carga', 'cartel_precio']) { plato.piezas[id].visible = false; plato.reposo(plato.piezas[id], { visible: false }); }
  },
  banco: {
    centro: [1, 1.5, -1], amplitud: 22,
    figurantes: [marcas.tudor, marcas.capitan],
    camaras: BANCO.map((b) => b.camara),
    corto: {
      reparto: REPARTO,
      planos: BANCO.map((b, i) => ({ plato: 'banco', de: i, luz: b.luz, camara: { ...b.camara, empuje: 0 }, actores: b.actores, multitudes: b.multitudes ?? [], desenfoque: 0, radioSombra: 40, alFotograma: b.alFotograma })),
    },
  },
};
