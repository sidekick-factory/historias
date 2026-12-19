// estudio — estudio de TV de una lotería (Pittsburgh, EE. UU., 1980). NUEVO.
//
// Paredes azul eléctrico con zócalo claro, suelo de baldosas claras, cortina roja tras la máquina de sorteo, la pancarta
// «LOTERÍA DE PENSILVANIA», focos de estudio y público. Luz `interior_calido`; el plano 25 lo usa con `amanecer`.
//
// MARCAS (nombres exactos)
//   presentador [-1.8, 0, -1.0]    maquina  [0, 0, -3.0]     tramoyista [2.4, 0, -1.6]
//   entrada     [4.5, 0, 1.5]      premio   [5.4, 1.6, -1.0] (el cartel de la pared derecha)    publico [0, 0, 4.5]
//   (también: boca0, boca1, boca2 = boca de cada tubo del sorteo; bombo0..2 = centro de cada bombo, en el mundo)
//
// IDS Y PARTES
//   maquina  (estudio_sorteo_maquina, en la marca; 3,9 m de ancho, ~3 m de alto, frente z = -2,35)
//       partes b<d>_<n>   d = bombo 0 izq / 1 centro / 2 der, n = 0..9: pelota de radio 0,13 con el pivote en su centro.
//                         Por defecto giran solas (anima); alFotograma las pisa:  piezas.maquina.userData.partes.b1_4.position.set(...)
//                         (posición en coordenadas de la máquina: mundo = marca maquina + posición).
//       partes jaula0..2  costillas que giran solas; tapa0..2 trampilla dorada del frente (rotation.y negativa la abre).
//       userData.sitios = { bombo:[[x,y,z]×3], boca:[[x,y,z]×3], base:[...], tubo:[...], radioBombo 0.52, radioInterior 0.375, radioBola 0.13, frente }
//                         (coordenadas locales de la máquina; el bombo i está en x = -1.2, 0, 1.2, y = 1.62; la boca en y = 2.98).
//       opciones: pintadas (azules con goteos salvo la 4 y la 6), quieto, vacia, asoman:[n0,n1,n2], luz.
//       Las pelotas ocultas/visibles se cambian con .visible.
//   letrero  (pancarta «LOTERÍA DE PENSILVANIA», detrás de la máquina, 7 m de ancho, banda a y 3,5–4,4)
//   premio   (cartel de pared «$3.500.000», amarillo sobre rojo, 3,6 x 1,6 m, en la pared derecha, mira a -X)
//   tarima   (tarima de la esquina izquierda, 0,5 m de alto, con sofá)
//   cortina  (cortina roja del fondo)       camara_tv1, camara_tv2 (cámaras de TV; partes.piloto)
//   puerta   (puerta de la pared derecha por donde entra el tramoyista, junto a la marca entrada)
//
// Luces puntuales: 4 focos de pie + 2 de la máquina = 6.
import '../piezas/pelota.js';
import '../piezas/estudio-sorteo_maquina.js';
import '../piezas/estudio-equipo.js';

const MAQ = [0, 0, -3.0];
const X = [-1.2, 0, 1.2];
const YC = 1.62, BOCA_Y = 2.98;
const sumar = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'baldosa', color: '#f4efe0', color2: '#c3d9ee', junta: '#8f98bd', n: 4, metros: 1.6 }, y: -0.03 },
  sala: {
    ancho: 11, fondo: 12, alto: 5.4,
    pared: '#2d3fb0', suelo: { tipo: 'baldosa', color: '#f4efe0', color2: '#c3d9ee', junta: '#8f98bd', n: 4, metros: 1.6 }, techo: '#1a2266',
    zocalo: '#f1eee0', zocaloAlto: 0.3,
    huecos: [{ pared: 'der', x: 1.5, y: 0, ancho: 1.1, alto: 2.2 }],
  },
  fondos: [],
  marcas: {
    presentador: [-1.8, 0, -1.0],
    maquina: MAQ,
    tramoyista: [2.4, 0, -1.6],
    entrada: [4.5, 0, 1.5],
    premio: [5.4, 1.6, -1.0],
    publico: [0, 0, 4.5],
    bombo0: sumar(MAQ, [X[0], YC, 0]), bombo1: sumar(MAQ, [X[1], YC, 0]), bombo2: sumar(MAQ, [X[2], YC, 0]),
    boca0: sumar(MAQ, [X[0], BOCA_Y, 0]), boca1: sumar(MAQ, [X[1], BOCA_Y, 0]), boca2: sumar(MAQ, [X[2], BOCA_Y, 0]),
  },
  piezas: [
    // --- fondo: cortina roja, pancarta, aros de los 80 ---
    ['cortina', { en: [0, 0, -5.9], ancho: 6.4, alto: 3.4, color: '#c8202c', id: 'cortina' }],
    ['pancarta', { en: [0, 0, -5.2], ancho: 7.2, alto: 4.5, texto: 'LOTERÍA DE PENSILVANIA', fondo: '#ffd23f', colorTexto: '#1b2a8c', id: 'letrero' }],
    ['estudio_aros', { en: [-4.4, 3.3, -5.96], radio: 0.95 }],
    ['estudio_aros', { en: [4.4, 3.3, -5.96], radio: 0.95, colores: ['#3ad0ff', '#ffffff', '#ff3d7f', '#ffd23f', '#3ad0ff'] }],
    ['cartel', { tipo: 'pared', en: [-4.4, 1.7, -5.95], texto: '¡EN VIVO!', ancho: 1.7, altoCartel: 0.6, fondo: '#d9232d', colorTexto: '#fff6dc' }],
    ['cartel', { tipo: 'pared', en: [4.4, 1.7, -5.95], texto: 'SORTEO', ancho: 1.7, altoCartel: 0.6, fondo: '#f2c230', colorTexto: '#1b2a8c' }],

    // --- la máquina ---
    ['estudio_sorteo_maquina', { en: 'maquina', id: 'maquina' }],

    // --- pared derecha: el cartel del premio, la puerta ---
    ['cartel', { tipo: 'pared', en: [5.49, 2.7, -1.0], gira: -90, texto: '$3.500.000', ancho: 3.6, altoCartel: 1.6, fondo: '#d9232d', colorTexto: '#ffe23a', id: 'premio' }],
    ['puerta_oficina', { en: [5.5, 0, 1.5], gira: -90, color: '#ffd23f', marco: '#f1eee0', cristal: false, id: 'puerta' }],
    ['cartel', { tipo: 'pared', en: [5.49, 2.55, 1.5], gira: -90, texto: 'SALIDA', ancho: 0.9, altoCartel: 0.26, fondo: '#2fa866', colorTexto: '#ffffff' }],
    ['estudio_aros', { en: [5.48, 2.2, 4.0], gira: -90, radio: 0.7, colores: ['#ffd23f', '#ff3d7f', '#ffffff', '#3ad0ff'] }],

    ['caja', { en: [5.47, 3.85, 0], tam: [0.06, 0.14, 11.8], color: '#ffd23f', centro: false }],
    ['caja', { en: [-5.47, 3.85, 0], tam: [0.06, 0.14, 11.8], color: '#ffd23f' }],
    ['estudio_aros', { en: [5.48, 4.5, -3.6], gira: -90, radio: 0.5, colores: ['#ff3d7f', '#ffffff', '#ffd23f'] }],
    ['estudio_aros', { en: [5.48, 4.5, 1.6], gira: -90, radio: 0.5, colores: ['#3ad0ff', '#ffffff', '#ff3d7f'] }],
    // --- pared izquierda ---
    ['estudio_aros', { en: [-5.48, 2.6, -1.0], gira: 90, radio: 0.8 }],
    ['cartel', { tipo: 'pared', en: [-5.49, 1.4, -1.0], gira: 90, texto: 'GRABANDO', ancho: 1.5, altoCartel: 0.4, fondo: '#14151b', colorTexto: '#ff4d4d' }],
    ['cuadro', { en: [-5.47, 2.4, 2.4], gira: 90, ancho: 1.4, alto: 1.0, tipo: 'abstracto', semilla: 5 }],
    ['cuadro', { en: [-5.47, 2.4, 4.3], gira: 90, ancho: 1.0, alto: 1.0, tipo: 'abstracto', semilla: 8 }],

    // --- tarima de la esquina izquierda con sofá de invitados ---
    ['tarima', { en: [-4.0, 0, -3.8], ancho: 2.6, fondo: 2.2, alto: 0.5, faldon: '#c8202c', color: '#d9b070', id: 'tarima' }],
    ['sofa', { en: [-4.2, 0.5, -4.2], ancho: 1.9, color: '#ff7a2f', cojines: 2 }],
    ['planta', { en: [-5.0, 0.5, -3.0], alto: 1.3, semilla: 3 }],
    ['mesa_simple', { en: [-3.1, 0.5, -3.3], ancho: 0.7, fondo: 0.7, alto: 0.5, redonda: true, color: '#f1eee0' }],
    ['jarron', { en: [-3.1, 1.0, -3.3], alto: 0.4, color: '#d9232d' }],

    // --- el lado derecho: monitor, utilería y planta ---
    ['mesa_simple', { en: [4.5, 0, -3.6], ancho: 1.2, fondo: 0.7, color: '#b98a55' }],
    ['televisor', { en: [4.5, 0.75, -3.6], ancho: 1.0, pantalla: 'texto', texto: 'EN VIVO', acento: '#ff6b6b', pie: true }],
    ['caja', { en: [4.2, 0, -4.7], tam: [1.0, 0.8, 0.8], tipo: 'madera' }],
    ['caja', { en: [5.0, 0, -4.8], tam: [0.8, 1.2, 0.8], tipo: 'madera', color: '#6a9edb' }],
    ['caja', { en: [4.5, 0.8, -4.7], tam: 0.6, tipo: 'carton' }],
    ['maceta', { en: [5.0, 0, -2.3], alto: 1.2, semilla: 6 }],
    ['papelera', { en: [3.4, 0, -4.9], color: '#2fa866', papeles: 4 }],

    // --- equipo de TV ---
    ['estudio_camara_tv', { en: [-4.3, 0, 1.6], gira: 140, id: 'camara_tv1' }],
    ['estudio_camara_tv', { en: [3.6, 0, 3.1], gira: -150, id: 'camara_tv2' }],
    ['estudio_parrilla', { en: [0, 5.1, -2.5], largo: 9, n: 7 }],
    ['estudio_parrilla', { en: [0, 5.1, 1.0], largo: 9, n: 7 }],

    // --- focos de pie (luces) ---
    ['lampara', { tipo: 'pie', en: [-5.0, 0, -5.3], alto: 2.5, color: '#ffe08a', fuerza: 2.0, alcance: 9 }],
    ['lampara', { tipo: 'pie', en: [5.0, 0, -5.3], alto: 2.5, color: '#ffe08a', fuerza: 2.0, alcance: 9 }],
    ['lampara', { tipo: 'pie', en: [-4.9, 0, 0.2], alto: 2.5, color: '#ffe08a', fuerza: 1.6, alcance: 8 }],
    ['lampara', { tipo: 'pie', en: [4.9, 0, 3.2], alto: 2.5, color: '#ffe08a', fuerza: 1.6, alcance: 8 }],

    // --- suelo: alfombras ---
    ['alfombra', { en: [0, 0.015, -1.6], ancho: 7.2, largo: 3.8, color: '#c8202c', borde: '#ffd23f', motivo: '#7a1020' }],
    ['alfombra', { en: [0, 0.02, 0.6], ancho: 5, largo: 5, color: '#2fa8e0', borde: '#ffffff', motivo: '#1b6a9a', redonda: true }],
    ['alfombra', { en: [-4.0, 0.016, 2.0], ancho: 2, largo: 3, color: '#f2c230', borde: '#d9232d', motivo: '#c89a20' }],

    // --- público: dos filas de sillas, de espaldas a cámara ---
    ['silla', { fila: { desde: [-3.3, 0, 4.1], hasta: [3.3, 0, 4.1], n: 7 }, gira: 180, color: '#ff5d3f' }],
    ['silla', { fila: { desde: [-3.0, 0, 5.0], hasta: [3.0, 0, 5.0], n: 7 }, gira: 180, color: '#ffd23f' }],
  ],
  banco: {
    centro: [0, 1.5, -3], amplitud: 12,
    figurantes: [[-1.8, 0, -1.0], [2.4, 0, -1.6]],
    camaras: [
      // 1 · planos 2/6/25: frente a la máquina (lado 0, altura 8°), toda la máquina en cuadro
      { a: 'maquina', alto: 7.2, lado: 0, altura: 8, focal: 35 },
      // 2 · primer plano de un bombo (foco)
      { a: [0, 1.62, -3.0], alto: 2.4, apunta: 0, lado: 0, altura: 6, focal: 40, foco: [0, 1.62, -3.0] },
      // 3 · plano 3: general bajo y ancho del estudio con el letrero
      { pos: [0.5, 1.1, 8.5], mira: [0, 2.3, -3.5], focal: 24 },
      // 4 · plano 14: el cartel del premio
      { a: 'premio', alto: 6.5, lado: -50, focal: 35 },
      // 5 · plano 9: general baja, entra el tramoyista
      { pos: [1.6, 0.9, 7.0], mira: [2.5, 1.2, -0.5], focal: 24 },
      // 6 · plano 10: bombo derecho desde ligeramente arriba
      { a: [1.2, 1.62, -3.0], alto: 2.4, apunta: 0, lado: 8, altura: 22, focal: 40 },
      // 7 · plano 13: los tres tubos
      { a: [0, 2.7, -3.0], alto: 7.0, apunta: 0, lado: 0, altura: 4, focal: 35 },
      // 8 · plano 3: medio del presentador con el letrero detrás
      { a: 'figurante1', plano: 'medio', lado: 0, altura: 4, focal: 35 },
    ],
  },
};
