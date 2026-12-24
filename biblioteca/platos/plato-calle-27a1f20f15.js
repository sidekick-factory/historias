// Calle de barrio de noche con casas de cartón de decorado (Inglaterra, 2017)
// Una casa-fachada central (id 'casa': puerta que abre, timbre, puntales por detrás) y una fila de 8 fachadas iguales
// detrás (ids casa1..casa8). Farolas con charcos cálidos, acera, carretera, coches aparcados y la ciudad lejana.
// OJO: la casa central y la fila se pisan (la central está 1,6 m por delante de la fila): en el plano de la fila
// hay que esconder la central (`plato.piezas.casa.visible = false` en alFotograma).
import '../piezas/calle-fachada.js';

const piezas = [
  // ---- el suelo de la calle ----
  ['carretera', { en: [0, 0, 7.4], largo: 170, ancho: 6.4, aceras: false, color: '#4a4f78' }],
  ['paso_cebra', { en: [-2.2, 0, 7.4], ancho: 6.2, largo: 3.4, color: '#b4afd8' }],
  ['camino', { en: [0, 0, 3.0], gira: 90, largo: 170, ancho: 2.5, textura: 'adoquin', color: '#c9c4ec' }],
  ['calle_bordillo', { en: [0, 0, 4.18], largo: 170 }],
  ['calle_bordillo', { en: [0, 0, 10.45], largo: 170 }],
  ['camino', { en: [-0.2, 0, 0.2], largo: 3.2, ancho: 1.1, textura: 'adoquin', color: '#e9d9b8' }],
  ['camino', { en: [0, 0, -1.6], gira: 90, largo: 40, ancho: 1.4, textura: 'adoquin', color: '#b9aed8' }],

  // ---- la casa de cartón del centro ----
  ['calle_fachada', { en: [0, 0, -1], id: 'casa', luz: true, utileria: true, ancho: 3.2, alto: 4.5, color: '#ffd36b', puerta: '#d6334c', tejado: '#7a3fc4', numero: '12' }],
  ['arbusto', { en: [-2.0, 0, 0.1], alto: 0.8, color: '#2fa05a', flores: '#ff6a9a', semilla: 2 }],
  ['arbusto', { en: [2.25, 0, 0.1], alto: 0.8, color: '#35b064', flores: '#ffd23f', semilla: 5 }],

  // ---- la fila de fachadas iguales ----
  // (se añaden en el montaje: 8 piezas sueltas con su id y su puerta propia)

  // ---- farolas y charcos de luz ----
  ['farola', { en: [-3.2, 0, 3.7], id: 'farola', fuerza: 3, alcance: 14 }],
  ['calle_charcoluz', { en: [-2.2, 0, 3.1], radio: 2.6 }],
  ['farola', { en: [8.6, 0, 3.7], gira: 180, id: 'farola2', fuerza: 2.4, alcance: 12 }],
  ['calle_charcoluz', { en: [7.5, 0, 3.1], radio: 2.4 }],
  ['farola', { en: [-13.5, 0, 3.7], id: 'farola3', fuerza: 2.2, alcance: 11 }],
  ['farola', { en: [19, 0, 3.7], gira: 180, luz: false }],
  ['farola', { en: [-24, 0, 3.7], luz: false }],

  // ---- mobiliario de la calle ----
  ['buzon', { en: [2.9, 0, 2.15], color: '#d62f2f', texto: 'POST' }],
  ['cabina', { en: [-8.6, 0, 2.2], texto: 'TELEPHONE' }],
  ['banco_calle', { en: [5.6, 0, 2.1] }],
  ['contenedor', { en: [-6.1, 0, 2.15], color: '#2fa866' }],
  ['senal', { en: [11.5, 0, 3.9], tipo: 'aviso' }],
  ['coche', { en: [-7.4, 0, 5.4], color: '#f2b632' }],
  ['coche', { en: [6.4, 0, 5.2], color: '#e23b8a' }],
  ['coche', { en: [3.6, 0, 5.3], color: '#3fc8c0', gira: 180 }],
  ['coche', { en: [14, 0, 5.3], color: '#2e9be0', gira: 180 }],
  ['charco', { en: [2.6, 0.03, 6.7], ancho: 3.2, fondo: 1.6, color: '#5a6ee0', borde: '#2c2f55' }],
  ['charco', { en: [-4.2, 0.03, 8.4], ancho: 2.4, fondo: 1.2, color: '#6a7ee8', borde: '#2c2f55' }],

  // ---- jardines, árboles y setos ----
  ['arbol', { en: [-9.5, 0, 0.8], alto: 6.5, color: '#2fa06a', semilla: 3 }],
  ['arbol', { en: [10.5, 0, 0.6], alto: 7, color: '#3aa85a', semilla: 6 }],
  ['arbol', { en: [-17, 0, 0.9], alto: 6, tipo: 'pino', color: '#2a8a6a', semilla: 2 }],
  ['arbol', { en: [17, 0, 1.1], alto: 6, tipo: 'pino', color: '#2a8a6a', semilla: 4 }],
  ['arbusto', { en: [-7.4, 0, 1.2], flores: '#ff6a9a', semilla: 7 }],
  ['arbusto', { en: [-5.6, 0, 1.3], semilla: 9 }],
  ['arbusto', { en: [3.6, 0, 1.2], flores: '#ffd23f', semilla: 11 }],
  ['arbusto', { en: [5.2, 0, 1.25], semilla: 12 }],
  ['arbusto', { en: [8.0, 0, 1.2], flores: '#b06cff', semilla: 13 }],
  ['flores', { en: [-3.2, 0, 1.4], ancho: 1.4 }],
  ['flores', { en: [2.4, 0, 1.0], ancho: 1.2, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],

  // ---- utilería de decorado, detrás de la casa central ----

  // ---- el barrio detrás ----
  ['arbol', { en: [-12, 0, -9], alto: 7.5, semilla: 8, color: '#2a8f66' }],
  ['arbol', { en: [-3, 0, -10], alto: 6.5, tipo: 'pino', color: '#2a8a6a', semilla: 5 }],
  ['arbol', { en: [7, 0, -9.5], alto: 7.5, semilla: 10, color: '#2fa06a' }],
  ['arbol', { en: [14, 0, -10], alto: 6.5, tipo: 'pino', color: '#2a8a6a', semilla: 1 }],
  ['edificio', { en: [-34, 0, -30], ancho: 15, fondo: 10, pisos: 5, color: '#7a6fd0', encendidas: 0.45, semilla: 2, portal: false }],
  ['edificio', { en: [31, 0, -32], ancho: 14, fondo: 10, pisos: 4, color: '#9a6fcf', encendidas: 0.45, semilla: 6, portal: false }],
  ['edificio', { en: [-14, 0, -44], ancho: 12, fondo: 10, pisos: 3, color: '#5e7bd8', encendidas: 0.5, semilla: 4, portal: false }],
  ['rascacielos', { en: [-62, 0, -105], color: '#4a5fb8', encendidas: 0.55, semilla: 3 }],
  ['rascacielos', { en: [52, 0, -115], color: '#5a49b0', encendidas: 0.5, semilla: 5 }],
  ['rascacielos', { en: [14, 0, -170], color: '#4666c4', encendidas: 0.55, semilla: 7 }],
];

// la fila de 8 fachadas (cada una con su puerta articulada y su timbre): x de −6 a 6, 2,6 m por detrás de la línea de ladrones
const colores = ['#ffe08a', '#ff9d7a', '#8fe3c4', '#a9c8ff'];
for (let i = 0; i < 8; i++) {
  const x = -6 + (i * 12) / 7;
  piezas.push(['calle_fachada', {
    en: [x, 0, -2.6], id: 'casa' + (i + 1), ancho: 1.6, alto: 4.2,
    color: colores[i % 4], puerta: i % 2 ? '#2fb5a8' : '#d6334c', tejado: i % 2 ? '#c8453a' : '#7a3fc4', numero: String(14 + 2 * i), semilla: 2 + i,
  }]);
}

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'hierba', color: '#237a73' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 330, alto: 70, base: -4, luces: true, encendidas: 0.5, color: '#3a3f9a', color2: '#5a4fb8' },
    { tipo: 'colinas', distancia: 200, alto: 30, base: -3, color: '#2a3a8a' },
  ],
  marcas: {
    centro: [0, 0, 0],
    acera: [-4, 0, 3],
    casa: [0, 0, -1],
    timbre: [0.4, 1.3, -0.9],
    ladron_timbre: [0.95, 0, -0.3],
    puerta: [-0.2, 0, -0.55],
    fila_ini: [-6, 0, -2],
    fila_fin: [6, 0, -2],
    escondite: [1.55, 0, -1.6],
    carril_ini: [12, 0, 7.4],
    carril_fin: [-45, 0, 7.4],
    calle_izq: [-14, 0, 3],
    calle_der: [14, 0, 3],
  },
  piezas,
  banco: {
    centro: [0, 1.5, -1],
    amplitud: 11,
    figurantes: [[-4, 0, 3], [0.95, 0, -0.3]],
    camaras: [
      { a: [-1.4, 1.9, -0.5], apunta: 0, alto: 14, lado: -14, altura: 5, focal: 28 },
      { a: [0.3, 1.05, -0.5], apunta: 0, alto: 2.6, lado: 20, altura: 2, focal: 40 },
      { a: [-0.2, 1.15, -0.9], apunta: 0, alto: 2.3, lado: 14, altura: 2, focal: 40 },
      { a: [0, 1.6, -2], apunta: 0, alto: 26, lado: 0, altura: 8, focal: 18 },
      { a: [1.3, 1.0, -1.5], apunta: 0, alto: 3.4, lado: -10, altura: 3, focal: 40 },
    ],
  },
};
