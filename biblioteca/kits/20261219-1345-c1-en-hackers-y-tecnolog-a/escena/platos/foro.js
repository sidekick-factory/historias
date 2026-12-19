// Foro Romano, Roma, 354 d. C.: plaza con templo y columnas
import '../piezas/foro-arco.js';
import '../piezas/foro-portico.js';
import '../piezas/foro-arboles.js';
import '../piezas/foro-menudo.js';

// La plaza del Foro al final de la tarde del solsticio. Se mira hacia -Z: los personajes (marcas `vec` y `sen`) están en
// z = 0 sobre el mosaico; delante de ellos (+Z) va la cámara a 3-4 m. El TEMPLO (marca `templo`, id `templo`) queda a la
// izquierda del eje (x = -5, z = -25, frontón hacia la cámara, ~12 m de alto) y el SOL a la derecha de él (az 168),
// para que en los tres planos el disco esté a la vista: bajo y pequeño al atardecer, subiendo al amanecer, alto en el día.
// Para que el sol salga sobre el templo hay que usar estas luces (el preajuste a secas lo pone detrás de cámara):
//   luces.atardecer  { base:'atardecer', sol:{ az:168, el:9 } }       (es la luz por defecto del plató)
//   luces.amanecer   { base:'amanecer',  sol:{ az:168, el:26 } }
//   luces.dia        { base:'dia',       sol:{ az:168, el:40 } }
//   P4:  luz: { de: luces.atardecer, a: luces.amanecer, desde: 'p21', hasta: 'p26' }
const LUCES = {
  atardecer: { base: 'atardecer', sol: { az: 168, el: 9, color: [1.0, 0.5, 0.2], fuerza: 1.6 } },
  amanecer: { base: 'amanecer', sol: { az: 168, el: 26, color: [1.0, 0.72, 0.42], fuerza: 1.3 } },
  dia: { base: 'dia', sol: { az: 168, el: 40, color: [1.0, 0.93, 0.78], fuerza: 1.1 } },
};

const MARMOL = '#ffd9a2', LADRILLO = '#c9603a', TEJA = '#d1532f';

export default {
  luces: LUCES,
  luz: LUCES.atardecer,
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#cfa77e', n: 6 }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 300, alto: 62, base: -4, color: '#6fa24a', color2: '#4f8a46', semilla: 3, bruma: 0.5 },
    { tipo: 'ciudad', distancia: 150, alto: 32, base: -2, color: '#d89060', color2: '#b8553c', semilla: 7, bruma: 0.3 },
    { tipo: 'colinas', distancia: 105, alto: 14, base: -2, color: '#79a94a', semilla: 11, bruma: 0.2 },
  ],
  marcas: {
    centro: [0, 0, 0],
    vec: [0.75, 0, 0],
    sen: [-0.75, 0, 0],
    templo: [-5, 0, -25],
    via: [0, 0, -8],
    sol: [60, 20, -300],
  },
  piezas: [
    // --- el fondo grande: el templo, otro templo pequeño, el arco, las arcadas y la basílica
    ['templo', { en: [-5, 0, -25], escala: 1.25, ancho: 11, fondo: 14, alto: 6.5, columnas: 6, color: MARMOL, tejado: TEJA, id: 'templo' }],
    ['templo', { en: [-23, 0, -21], gira: 24, escala: 0.8, ancho: 8, fondo: 10, alto: 5, columnas: 4, color: '#f8d9c0', tejado: '#a8402e', id: 'templo_menor' }],
    ['foro_arco', { en: [13, 0, -19], gira: -22, id: 'arco' }],
    ['foro_portico', { en: [-15, 0, -7], gira: 90, largo: 18, alto: 6, fondo: 3.4, columnas: 7, color: MARMOL, ladrillo: LADRILLO, tejado: TEJA, id: 'portico_izq' }],
    ['foro_portico', { en: [12.5, 0, -13], gira: -90, largo: 14, alto: 5.6, fondo: 3.4, columnas: 6, color: MARMOL, ladrillo: '#d97a3c', tejado: '#b8452f', id: 'portico_der' }],
    ['foro_portico', { en: [0, 0, -52], largo: 34, alto: 7, fondo: 2, arcadas: true, ladrillo: '#cf6a42', id: 'arcada_fondo' }],

    // --- la plaza: mosaico, rostra, columna honoraria, estatuas, fuente
    ['foro_losas', { en: [0, 0, -9], ancho: 13, largo: 28, color: '#f4cf8e', color2: '#b0663a', borde: '#2e3aa0' }],
    ['foro_rostra', { en: [8.8, 0, -11], gira: -18, id: 'rostra' }],
    ['columna', { en: [-3.3, 0, -9.5], alto: 9, radio: 0.55, color: '#f6e2b8', id: 'columna_honoraria' }],
    ['foro_pedestal', { en: [-3.3, 0, -9.5], alto: 1.2, toga: false, color: '#f0d9a8' }],
    ['foro_pedestal', { en: [3.9, 0, -4.2], gira: -25, alto: 1.3, figura: '#e0a52e' }],
    ['foro_pedestal', { en: [-4.2, 0, -5.5], gira: 25, alto: 1.1, figura: '#c9742c' }],
    ['estatua', { en: [8.2, 0, -16], escala: 1.25, gira: -12, color: '#e9d7ae' }],
    ['foro_fuente', { en: [9.5, 0, -2.5], escala: 0.9 }],

    // --- columnas rotas y restos
    ['columna', { en: [-3.4, 0, -1.2], alto: 4, radio: 0.4, rota: true, color: '#f6e9cf', id: 'columna_rota' }],
    ['columna', { en: [5.2, 0, 1.4], alto: 4, radio: 0.4, rota: true, color: '#f0dfb8' }],
    ['foro_ruinas', { en: [-6.8, 0, -1.5], gira: 30 }],
    ['foro_ruinas', { en: [8.0, 0, -8.5], gira: -60, escala: 0.8 }],
    ['columna', { en: [-8.8, 0, -3.5], alto: 5, radio: 0.4, color: '#f6e9cf' }],
    ['columna', { en: [-8.8, 0, -8.5], alto: 5, radio: 0.4, color: '#f6e9cf' }],

    // --- mercado
    ['puesto', { en: [5.0, 0, -5.8], gira: -28, genero: 'fruta', color: '#d93a2c', color2: '#fbefd4', id: 'puesto' }],
    ['puesto', { en: [-5.6, 0, -7.2], gira: 25, genero: 'telas', color: '#e0a21c', color2: '#fbefd4', semilla: 3 }],
    ['puesto', { en: [-8.5, 0, 0.2], gira: 40, genero: 'jarras', color: '#2f55c4', color2: '#fbefd4', semilla: 5 }],
    ['jarra', { en: [3.4, 0, -4.1], tipo: 'anfora', color: '#cf6a3a' }],
    ['jarra', { en: [3.7, 0, -3.7], tipo: 'anfora', color: '#e0a21c' }],
    ['barril', { en: [6.6, 0, -4.4], alto: 0.9 }],
    ['fardo', { en: [6.2, 0, -3.3], n: 3, color: '#d9b57c' }],
    ['saco', { en: [-6.9, 0, -5.5], color: '#d9b57c' }],
    ['saco', { en: [-7.3, 0, -5.9], tumbado: true, color: '#c9ab78' }],
    ['carro', { en: [-9.6, 0, -9.5], gira: 20, carga: 'heno' }],
    ['caja', { en: [-6.3, 0, -3.4], tam: 0.7, gira: 20 }],
    ['jarra', { en: [-2.4, 0, -2.0], tipo: 'anfora', color: '#b94a2c' }],

    // --- banderas del Sol, braseros (charcos de luz) y farolillos
    ['estandarte', { en: [-2.9, 0, -3.2], mastil: true, ancho: 1.1, alto: 2.4, color: '#e8861b', color2: '#7a1f4e', emblema: 'sol' }],
    ['estandarte', { en: [3.0, 0, -3.0], mastil: true, ancho: 1.1, alto: 2.4, color: '#c42a3a', color2: '#f2c230', emblema: 'sol' }],
    ['estandarte', { en: [-10.5, 0, -17], mastil: true, ancho: 1.3, alto: 2.8, color: '#e8861b', color2: '#7a1f4e', emblema: 'sol' }],
    ['brasero', { en: [-2.4, 0, -6.6], fuerza: 2.4, alcance: 8 }],
    ['brasero', { en: [3.1, 0, -7.0], fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [-2.2, 0, -15.5], pie: true, fuerza: 2.4, alcance: 9 }],
    ['antorcha', { en: [2.8, 0, -15.5], pie: true, fuerza: 2.4, alcance: 9 }],

    // --- árboles y verde
    ['foro_pino', { en: [-19, 0, -6], alto: 10, semilla: 1 }],
    ['foro_pino', { en: [19, 0, -9], alto: 9, semilla: 2 }],
    ['foro_pino', { en: [-26, 0, -34], alto: 12, semilla: 3 }],
    ['foro_cipres', { en: [-14.5, 0, -17], alto: 9 }],
    ['foro_cipres', { en: [-17, 0, -12.5], alto: 8, color: '#357f4c' }],
    ['foro_cipres', { en: [11, 0, -30], alto: 9.5 }],
    ['foro_cipres', { en: [22, 0, -22], alto: 8.5 }],
    ['arbusto', { en: [-4.8, 0, 1.5], flores: '#e8456a', color: '#3f9a3a' }],
    ['arbusto', { en: [4.6, 0, 2.2], flores: '#f2c230', color: '#4aa53c', semilla: 2 }],
    ['maceta', { en: [2.6, 0, 1.0], alto: 0.8, tiesto: '#d0642f' }],
    ['hierba', { dispersa: { n: 14, zona: [-9, -16, 9, 3], semilla: 4, libre: [[0, 0, 2.5], [0, -9, 3.5]], separa: 1.5, escala: [0.9, 1.4] } }],
  ],
  multitudes: {
    paseantes: { tipo: 'grupo', en: [1.5, 0, -12], n: 11, zona: [9, 5], accion: 'quieto', mira: 'mezcla', variantes: 6, semilla: 8,
      base: { ropa: { color: '#f2ead6', patron: 'liso' }, variantes: { colores: ['#f2ead6', '#e8b73a', '#d9503c', '#7a5fd0', '#f0ece0', '#e07a3c'] } } },
  },
  banco: {
    centro: [0, 0, -10], amplitud: 30,
    figurantes: [[-0.75, 0, 0], [0.75, 0, 0]],
    camaras: [
      // P3: americano de los dos, atardecer, el sol bajo a la derecha
      { pos: [0.1, 1.15, 3.7], mira: [0.2, 1.3, 0], focal: 30 },
      // P4: contrapicado al templo y al sol
      { pos: [1.5, 0.4, -3.5], mira: [-0.5, 9, -22], focal: 24 },
      // P19: medio de abajo arriba, el sol alto
      { pos: [0, 0.45, 2.6], mira: [0.5, 5.5, -9], focal: 30 },
      // general de control del plató
      { pos: [3, 5, 16], mira: [1, 3, -16], focal: 17 },
      { pos: [2, 3.4, 9], mira: [-1, 3.5, -16], focal: 22 },
    ],
  },
};
