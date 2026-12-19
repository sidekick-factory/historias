// plaza con quiosco de prensa, Nueva York, EE. UU., 1849
// Amanecer dorado y rosa: adoquín, quiosco «NEWS» (id kiosco) con el cartel «CONFIDENCE» escondido dentro (id cartel_con),
// farolas de gas aún encendidas, fuente, árboles, bancos y casas de ladrillo alrededor. Sin multitudes: las pone el montador.
import '../piezas/plaza-casa.js';
import '../piezas/plaza-fuente.js';
import '../piezas/plaza-diarios.js';

const ocres = ['#b4533a', '#e2c791', '#8d9cc4', '#d9a441', '#9db57a', '#c4694a'];

export default {
  luz: { base: 'amanecer', sol: { az: 52, el: 15, color: [1.0, 0.72, 0.45], fuerza: 1.5 }, ambiente: { cielo: [0.55, 0.5, 0.72], suelo: [0.55, 0.42, 0.44] }, puntuales: 0.9, grado: { exposicion: 1.1, saturacion: 1.2, resplandor: 0.8 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#cdb9ae', metros: 1.6 }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, color: '#8a7a9e', color2: '#c9909a', luces: true, encendidas: 0.35, bruma: 0.5, semilla: 4 },
    { tipo: 'ciudad', distancia: 75, alto: 26, base: -1, color: '#a56a62', color2: '#d9a089', luces: true, encendidas: 0.3, bruma: 0.3, semilla: 9 },
  ],
  marcas: {
    corro: [0, 0, 1],
    timador: [0.4, 0, 0.8],
    agente_izq: [-0.9, 0, 0.8],
    agente_der: [1.7, 0, 0.8],
    gente: [0, 0, 3],
    cartel_alto: [0, 4.5, -2.2],      // dónde luce el cartel cuando se enseña (en reposo está escondido dentro del quiosco)
  },
  piezas: [
    // --- el quiosco y el cartel escondido ---
    ['kiosco', { en: [0, 0, -3], escala: 1.4, color: '#a65a30', toldo: '#d93a3a', texto: 'NOTICIAS', id: 'kiosco' }],
    ['cartel', { tipo: 'pared', texto: 'CONFIANZA', ancho: 3.6, altoCartel: 0.9, fondo: '#b3202c', colorTexto: '#ffe9a8', en: [0, 2.2, -4.4], escala: 0.3, id: 'cartel_con' }],
    ['plaza_diarios', { en: [-0.95, 1.32, -1.62], escala: 0.9, gira: 6 }],
    ['plaza_diarios', { en: [0.95, 1.32, -1.62], escala: 0.8, n: 3, gira: -8 }],
    ['estante', { en: [0, 1.5, -4.04], ancho: 2.6, semilla: 3 }],
    ['estante', { en: [0, 2.3, -4.04], ancho: 2.6, semilla: 5 }],
    ['lampara', { en: [0, 3.18, -2.9], tipo: 'techo', alto: 0.5, color: '#d9a441', luz: false }],
    ['plaza_hojas', { en: [-0.3, 0, 2.2], n: 4, semilla: 2 }],
    ['plaza_hojas', { en: [1.8, 0, 3.0], n: 3, semilla: 5 }],
    ['plaza_hojas', { en: [-1.9, 0, 0.2], n: 3, semilla: 8 }],
    ['plaza_diarios', { en: [2.15, 0, -2.0], gira: -12 }],
    ['plaza_diarios', { en: [-2.2, 0, -1.9], gira: 10, n: 4 }],
    ['saco', { en: [-1.95, 0, -2.5], escala: 0.8, gira: 20 }],
    ['barril', { en: [2.5, 0, -3.1], alto: 0.9 }],
    ['caja', { en: [2.2, 0, -3.6], tipo: 'madera', tam: 0.7, gira: 18 }],

    // --- farolas de gas, encendidas ---
    ['farola', { en: [-3.0, 0, -2.4], color: '#26382f', fuerza: 3.0, alcance: 13 }],
    ['farola', { en: [3.2, 0, -2.2], gira: 180, color: '#26382f', fuerza: 3.0, alcance: 13 }],
    ['farola', { en: [-7.2, 0, -6.4], color: '#26382f', fuerza: 2.4 }],
    ['farola', { en: [7.4, 0, -6.2], gira: 180, color: '#26382f', fuerza: 2.4 }],

    // --- fuente al fondo a la izquierda ---
    ['plaza_fuente', { en: [-4.6, 0, -7.6] }],
    ['arbusto', { en: [-1.2, 0, -8.2], alto: 1.4, flores: '#ff8fa8', semilla: 3 }],
    ['arbusto', { en: [1.3, 0, -8.4], alto: 1.2, flores: '#ffe27a', semilla: 5 }],

    // --- casas de ladrillo: fondo (frente en z = -11), costados ---
    ['plaza_casa', { en: [-11.5, 0, -14.5], color: ocres[0], pisos: 4, semilla: 1 }],
    ['plaza_casa', { en: [-6.9, 0, -14.5], color: ocres[1], pisos: 5, puerta: '#7a2a3a', semilla: 2 }],
    ['plaza_casa', { en: [-2.3, 0, -14.5], color: ocres[2], pisos: 4, puerta: '#8a1f2a', semilla: 3 }],
    ['plaza_casa', { en: [2.3, 0, -14.5], color: ocres[3], pisos: 5, puerta: '#2f4a7a', semilla: 4 }],
    ['plaza_casa', { en: [6.9, 0, -14.5], color: ocres[5], pisos: 4, puerta: '#3f5f3a', semilla: 5 }],
    ['plaza_casa', { en: [11.5, 0, -14.5], color: ocres[4], pisos: 5, semilla: 6 }],
    ['plaza_casa', { en: [-12.4, 0, -6.2], gira: 90, color: ocres[3], pisos: 4, semilla: 7 }],
    ['plaza_casa', { en: [-12.4, 0, -1.6], gira: 90, color: ocres[0], pisos: 3, puerta: '#7a2a3a', semilla: 8 }],
    ['plaza_casa', { en: [-12.4, 0, 3.0], gira: 90, color: ocres[2], pisos: 4, semilla: 9 }],
    ['plaza_casa', { en: [12.4, 0, -6.2], gira: -90, color: ocres[1], pisos: 4, puerta: '#3f5f3a', semilla: 10 }],
    ['plaza_casa', { en: [12.4, 0, -1.6], gira: -90, color: ocres[5], pisos: 5, semilla: 11 }],
    ['plaza_casa', { en: [12.4, 0, 3.0], gira: -90, color: ocres[4], pisos: 3, puerta: '#8a1f2a', semilla: 12 }],

    // --- acera del fondo, valla, charcos ---
    ['camino', { en: [0, 0.015, -10.1], gira: 90, largo: 40, ancho: 2.0, textura: 'baldosa', color: '#d9cdbd' }],
    ['valla', { fila: { desde: [-9, 0, -9.0], hasta: [9, 0, -9.0], n: 5 }, tipo: 'metal', largo: 3.6, alto: 0.9, color: '#26382f' }],
    ['charco', { en: [1.9, 0.02, 2.4], ancho: 2.6, fondo: 1.5, color: '#f4b3c2', borde: '#a9856e' }],
    ['charco', { en: [-2.3, 0.02, 3.6], ancho: 2.0, fondo: 1.2, color: '#ffd08a', borde: '#a9856e' }],

    // --- árboles y vegetación ---
    ['arbol', { en: [-5.6, 0, -3.4], alto: 6.8, color: '#3f8a3a', semilla: 2 }],
    ['arbol', { en: [5.8, 0, -3.8], alto: 7.2, color: '#3f8a3a', semilla: 5 }],
    ['arbol', { en: [-8.4, 0, 1.0], alto: 6.2, color: '#3f8a3a', semilla: 7 }],
    ['arbol', { en: [8.6, 0, 0.6], alto: 6.6, color: '#3a8236', semilla: 9 }],
    ['arbusto', { en: [-2.5, 0, -1.0], alto: 1.0, flores: '#ff8fa8', semilla: 2 }],
    ['arbusto', { en: [2.6, 0, -1.1], alto: 1.0, flores: '#ffe27a', semilla: 4 }],
    ['flores', { en: [-4.3, 0, 4.6], ancho: 1.6, semilla: 2 }],
    ['flores', { en: [4.4, 0, 4.2], ancho: 1.6, semilla: 5 }],

    // --- mobiliario de la plaza ---
    ['banco_calle', { en: [-4.3, 0, 1.6], gira: 90, color: '#9a5d32', metal: '#26382f' }],
    ['banco_calle', { en: [4.4, 0, 2.0], gira: -90, color: '#9a5d32', metal: '#26382f' }],
    ['banco_calle', { en: [-5.4, 0, -5.0], gira: 20, color: '#9a5d32', metal: '#26382f' }],
    ['carro', { en: [7.0, 0, -7.6], carga: 'heno', largo: 2.4 }],
    ['cubo', { en: [-2.7, 0, -3.3], agua: '#7bd0f0' }],
  ],
  multitudes: {
    // plano 22: un corro de señores ricos leyendo el diario y, detrás, la gente corriente que se ríe de ellos
    ricos: { tipo: 'grupo', en: [-0.2, 0, 1.5], n: 5, zona: [3, 1.2], mira: 'mezcla', accion: 'quieto', semilla: 4, variantes: 5,
      base: { cuerpo: 'tubo', ropa: { color: '#7b2d8e', color2: '#f2c230', patron: 'chaleco' }, sombrero: 'chistera', bigote: 'grande', cejas: 'gruesas',
        variantes: { sombreros: ['chistera'], colores: ['#7a1f2b', '#2456c8', '#5b3a8c', '#1f6f7a', '#c26a1e'] } },
      estado: { expresion: 'sorpresa', pose: 'sostener', objeto: 'pergamino' } },
    gente: { tipo: 'grupo', en: [0, 0, -0.8], n: 16, zona: [9, 1.8], mira: 'mezcla', accion: 'vitorea', semilla: 9, variantes: 6,
      base: { cuerpo: 'tubo', ropa: { color: '#d9822b', patron: 'liso' }, sombrero: 'gorra',
        variantes: { sombreros: ['gorra', 'boina', 'gorro', 'sombrero'], colores: ['#d9822b', '#3e8fb0', '#c0392b', '#6a9a3a', '#e0b03a'] } },
      estado: { expresion: 'risa', pose: 'senalar' } },
    // plano 23: el segundo agente
    agentes: { tipo: 'grupo', en: [1.7, 0, 0.8], n: 1, zona: [0.05, 0.05], mira: 'izq', accion: 'quieto',
      base: { cuerpo: 'tubo', ropa: { color: '#2456c8', color2: '#f2c230', patron: 'botones' }, sombrero: 'policia', bigote: 'grande' },
      estado: { expresion: 'serio', pose: 'jarras' } },
  },
  banco: {
    centro: [0, 0, -2],
    amplitud: 16,
    figurantes: [[0.4, 0, 0.8], [-0.9, 0, 0.8]],
    camaras: [
      { a: [0, 0, 1], plano: 'medio', lado: 0, focal: 35 },                 // medio del corro (plano 22)
      { a: [0.4, 0, 0.8], plano: 'americano', lado: 0, focal: 35 },         // americano del timador (plano 23, inicio)
      { a: [0.4, 0, 0.8], plano: 'conjunto', lado: 0, altura: 4, focal: 35 }, // conjunto (plano 23, final)
      { a: [0, 2, -3], alto: 16, apunta: 0.4, lado: 24, altura: 6, focal: 30 }, // general de control
    ],
  },
};
