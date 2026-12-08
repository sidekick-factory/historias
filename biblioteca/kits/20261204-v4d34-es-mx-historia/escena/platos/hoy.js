// Plató «hoy» · P22 y P23 (luz `amanecer`): el istmo de arena que une Tiro con tierra firme.
// Cima de la arena a y = 0,02; el mar está a y = −0,09. Todo mira a la cámara en +Z.
//   costa (z +44..+14)  ·  istmo (z +14..−40, 24 m de ancho, `id: 'istmo'`)  ·  península de la ciudad (z −40..−80)
//   la ciudad: muralla con puerta en z = −46, torres, casas detrás, estatua del dios del mar y obelisco ante la puerta.
//
// Para P22 (alFotograma): la arena sube sobre los restos de la calzada:
//   piezas.nivel_arena.position.y = 0.55 * suave(tLocal, a, b)     // losa de 11 m en la marca mitad_istmo; los sillares asoman 0,5-1,1 m
//   (los granos que caen: efecto `polvo` en [0, 0.3, -12], o brillos)
// Marcas: inicio_istmo [0,0,8] · mitad_istmo [0,0,-12] · ciudad_hoy [0,0,-45] · tirio_hoy [0,0,-3]
import '../piezas/hoy-arena.js';
import '../piezas/hoy-duna.js';
import '../piezas/hoy-nivel_arena.js';
import '../piezas/hoy-sillares.js';

const CASAS = [
  [-21, -53, '#f6e7c8', '#d0603a'], [-15, -55, '#f2c89a', '#2ba3a0'], [-9, -52, '#fff4e0', '#e0703c'], [-3.5, -56, '#e8b48a', '#c8433a'],
  [3.5, -54, '#f7dcb2', '#2ba3a0'], [9, -52, '#f2c89a', '#d0603a'], [15, -55, '#fff4e0', '#c8433a'], [21, -53, '#e8b48a', '#e0703c'],
  [-18, -62, '#fff4e0', '#e0703c'], [-8, -63, '#f6e7c8', '#c8433a'], [2, -62, '#f2c89a', '#d0603a'], [11, -63, '#f7dcb2', '#2ba3a0'], [19, -61, '#f6e7c8', '#c8433a'],
];

export default {
  luz: { base: 'amanecer', sol: { az: 150, el: 27, color: [1.0, 0.74, 0.46], fuerza: 1.45 }, ambiente: { cielo: [0.5, 0.46, 0.7], suelo: [0.66, 0.46, 0.36] }, niebla: { color: '#f7c9a2', cerca: 45, lejos: 320 } },
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [{ tipo: 'montanas', distancia: 520, alto: 95, base: -8, color: '#9a6fd0', color2: '#f6dcd0', bruma: 0.5 }],
  marcas: {
    inicio_istmo: [0, 0, 8],
    mitad_istmo: [0, 0, -12],
    ciudad_hoy: [0, 0, -45],
    tirio_hoy: [0, 0, -3],
    puerta_tiro: [0, 0, -45],
    centro: [0, 0, -18],
  },
  piezas: [
    // el mar, a los dos lados y al fondo
    ['mar', { en: [0, -0.12, -250], ancho: 900, fondo: 640, color: '#1a95e0' }],
    // la tierra: costa en primer término, istmo, península de la ciudad
    ['hoy_arena', { en: [0, 0, 44], largo: 30, ancho: 84, talud: 6 }],
    ['hoy_arena', { en: [0, 0, 14], largo: 54, ancho: 24, id: 'istmo' }],
    ['hoy_arena', { en: [0, 0, -40], largo: 42, ancho: 58, talud: 5 }],
    // la arena que sube sobre la calzada vieja
    ['hoy_nivel_arena', { en: [0, 0, -12], id: 'nivel_arena', radio: 5.6, fondo: 0.85 }],
    ['hoy_sillares', { en: [-2.6, 0, -13.2], n: 8, radio: 1.5, alto: 1.1, semilla: 2 }],
    ['hoy_sillares', { en: [2.4, 0, -10.6], n: 7, radio: 1.4, alto: 1.0, semilla: 5 }],
    ['hoy_sillares', { en: [3.2, 0, -14.6], n: 5, radio: 1.1, alto: 0.9, semilla: 8 }],
    ['hoy_sillares', { en: [0.2, 0, -8.6], n: 5, radio: 1.0, alto: 0.8, semilla: 11 }],
    ['hoy_sillares', { en: [-3.6, 0, -24], n: 6, radio: 1.3, alto: 0.9, semilla: 14 }],
    ['hoy_sillares', { en: [2.8, 0, -30], n: 6, radio: 1.3, alto: 0.9, semilla: 17 }],
    ['hoy_sillares', { en: [-4.5, 0, 3.5], n: 5, radio: 1.1, alto: 0.7, semilla: 20 }],
    // dunas que rompen la horizontal
    ['hoy_duna', { en: [-9.6, 0, -1], largo: 7, ancho: 4, alto: 1.3, gira: 12 }],
    ['hoy_duna', { en: [9.8, 0, -17], largo: 8, ancho: 4, alto: 1.4, gira: -10 }],
    ['hoy_duna', { en: [-8.8, 0, -29], largo: 6, ancho: 3.4, alto: 1.1, gira: 8 }],
    ['hoy_duna', { en: [8.8, 0, -34], largo: 6, ancho: 3.4, alto: 1.0, gira: -5 }],
    ['hoy_duna', { en: [-27, 0, 26], largo: 16, ancho: 8, alto: 2.6, gira: 15 }],
    ['hoy_duna', { en: [29, 0, 22], largo: 18, ancho: 9, alto: 2.8, gira: -12 }],
    ['hoy_duna', { en: [-6.5, 0, 17], largo: 7, ancho: 3.5, alto: 0.9, gira: 5 }],
    ['hoy_duna', { en: [7.5, 0, 12], largo: 6, ancho: 3, alto: 0.8, gira: -8 }],
    // palmeras: orillas del istmo, la costa y la ciudad
    ['arbol', { en: [-10, 0, 7], tipo: 'palmera', alto: 8.5, color: '#3fae3f', semilla: 2 }],
    ['arbol', { en: [10.5, 0, 3], tipo: 'palmera', alto: 7.5, color: '#4fbf3a', semilla: 5 }],
    ['arbol', { en: [-10.8, 0, -9], tipo: 'palmera', alto: 7, color: '#3fae3f', semilla: 9 }],
    ['arbol', { en: [10.2, 0, -23], tipo: 'palmera', alto: 8, color: '#4fbf3a', semilla: 4 }],
    ['arbol', { en: [-10, 0, -20], tipo: 'palmera', alto: 6.5, color: '#46b43c', semilla: 12 }],
    ['arbol', { en: [-11, 0, -36], tipo: 'palmera', alto: 7.5, color: '#3fae3f', semilla: 7 }],
    ['arbol', { en: [11, 0, -38], tipo: 'palmera', alto: 8, color: '#4fbf3a', semilla: 14 }],
    ['arbol', { en: [-18, 0, 22], tipo: 'palmera', alto: 10, color: '#3fae3f', semilla: 3 }],
    ['arbol', { en: [17, 0, 25], tipo: 'palmera', alto: 9.5, color: '#4fbf3a', semilla: 6 }],
    ['arbol', { en: [-14, 0, 31], tipo: 'palmera', alto: 8, color: '#46b43c', semilla: 15 }],
    ['arbol', { en: [24, 0, -50], tipo: 'palmera', alto: 8, color: '#4fbf3a', semilla: 10 }],
    ['arbol', { en: [-25, 0, -50], tipo: 'palmera', alto: 8.5, color: '#3fae3f', semilla: 11 }],
    // rocas, matas secas y restos
    ['roca', { dispersa: { n: 7, zona: [-10.5, -36, 10.5, 12], semilla: 3, libre: [[0, -3, 3], [0, -12, 7]], separa: 4, escala: [0.6, 1.3] }, color: '#b09a86' }],
    ['roca', { en: [-14.5, -0.15, -10], tam: 1.8, color: '#8f8a9a', semilla: 4 }],
    ['roca', { en: [15.5, -0.15, -26], tam: 2.2, color: '#8f8a9a', semilla: 9 }],
    ['roca', { en: [-16, -0.15, 3], tam: 1.5, color: '#8f8a9a', semilla: 12 }],
    ['hierba', { dispersa: { n: 14, zona: [-11, -36, 11, 12], semilla: 4, libre: [[0, -3, 3.5], [0, -12, 7]], separa: 2, escala: [0.9, 1.5] }, color: '#c9b550', alto: 0.7 }],
    ['arbusto', { dispersa: { n: 5, zona: [-12, -34, 12, 6], semilla: 8, libre: [[0, -3, 4], [0, -12, 7]], separa: 4 }, color: '#7aa23a', alto: 0.9 }],
    // un barco varado en la arena, y otros en el mar
    ['barco', { en: [-7.4, 0.3, -17], gira: [0, 24, 6], calado: 0.35, id: 'barco_varado' }],
    ['barco', { en: [-36, -0.09, -22], gira: [0, 160, 0], escala: 0.8 }],
    ['barco', { en: [34, -0.09, -34], gira: [0, 12, 0], escala: 0.9, vela: '#fff0d6' }],
    // la ciudad de Tiro: muralla con puerta, torres, casas, templo, estatua del dios del mar
    ['muralla', { en: [0, 0, -46], largo: 20, alto: 6.5, puerta: true, color: '#e9cfa2', escudo: '#7b2d8e', id: 'muralla' }],
    ['puerta', { en: [0, 0, -46], abierta: 85 }],
    ['muralla', { en: [-17.5, 0, -44.6], largo: 15, alto: 6.5, gira: 10, color: '#e9cfa2', escudo: '#7b2d8e' }],
    ['muralla', { en: [17.5, 0, -44.6], largo: 15, alto: 6.5, gira: -10, color: '#e9cfa2', escudo: '#7b2d8e' }],
    ['torre', { en: [-10.6, 0, -46], alto: 10.5, color: '#e9cfa2', tejado: '#c8433a', id: 'torre' }],
    ['torre', { en: [10.6, 0, -46], alto: 10.5, color: '#e9cfa2', tejado: '#c8433a' }],
    ['torre', { en: [-25.5, 0, -42.5], alto: 8.5, color: '#e9cfa2', tejado: '#e0703c' }],
    ['torre', { en: [25.5, 0, -42.5], alto: 8.5, color: '#e9cfa2', tejado: '#e0703c' }],
    ...CASAS.map(([x, z, color, tejado], i) => ['casa', { en: [x, 0, z], pisos: 1 + (i % 3 === 0 ? 1 : 0), color, tejado, semilla: i + 2, gira: (i % 5 - 2) * 3 }]),
    ['templo', { en: [0, 0, -72], ancho: 12, fondo: 12, alto: 6.5, columnas: 6, tejado: '#d96a3a' }],
    ['estatua', { en: [-7.8, 0, -40.5], alto: 5.8, color: '#e9e2d0', id: 'estatua' }],
    ['obelisco', { en: [7.8, 0, -40.5], alto: 6.5, color: '#e0b070' }],
    ['estandarte', { en: [-3.4, 0, -43.5], mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [3.4, 0, -43.5], mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'estrella' }],
  ],
  banco: {
    centro: [0, 1, -12],
    amplitud: 30,
    figurantes: [[0, 0, -3], [2.4, 0, -12]],
    camaras: [
      { a: [0, 0.4, -12], alto: 5.5, lado: 22, altura: 12, focal: 40 },
      { a: [0, 5, -28], alto: 62, lado: 0, altura: 9, focal: 28 },
      { a: 'figurante1', plano: 'medio', lado: -16, focal: 50 },
      { a: [0, 4, -44], alto: 26, lado: 18, altura: 5, focal: 35 },
    ],
  },
};
