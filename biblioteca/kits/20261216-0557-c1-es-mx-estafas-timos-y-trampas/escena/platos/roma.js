// roma — la sala de calendarios (Roma, Italia, 354)
import '../piezas/calendario.js';
import '../piezas/roma-nota.js';
import '../piezas/roma-arquitrabe.js';
import '../piezas/roma-nichos.js';
import '../piezas/roma-mosaico.js';
import '../piezas/roma-rollos.js';

// Sala de mármol de la Roma del siglo IV al atardecer: sol bajo por una ventana alta a la izquierda (sombras largas violetas),
// calendario gigante en la pared del fondo entre dos columnas, atril, mesa de lado con rollos, candelabros y braseros.
// Calendario: ancho 2.0 × alto 2.5, base en y 0.5 (centro 1.75). La casilla del 25 cae en [0, 1.14, -3.95] (marca dia25).
export default {
  luz: { base: 'atardecer', sol: { az: 280, el: 15, color: [1.0, 0.58, 0.26], fuerza: 1.75 },
    ambiente: { cielo: [0.5, 0.4, 0.74], suelo: [0.56, 0.38, 0.46] },
    grado: { saturacion: 1.16, contraste: 1.08 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: 10, fondo: 8, alto: 4.8,
    pared: { tipo: 'marmol', color: '#f0d4a8', veta: '#e0b080', metros: 3 },
    suelo: { tipo: 'marmol', color: '#e6d2ac', veta: '#a8704c', metros: 2.5 },
    techo: '#9a4630',
    zocalo: { tipo: 'marmol', color: '#9b2f2b', veta: '#e8b27a', metros: 2 }, zocaloAlto: 1.1,
    sombra: true,
    huecos: [{ pared: 'izq', x: -1.4, y: 2.3, ancho: 2.4, alto: 2.0 }],
  },
  fondos: [
    { tipo: 'colinas', distancia: 150, alto: 30, base: -2, color: '#b0704a', bruma: 0.45 },
    { tipo: 'ciudad', distancia: 90, alto: 24, base: -2, bruma: 0.35 },
  ],
  marcas: {
    centro: [0, 0, 0],
    obispo: [-1.2, 0, 0.6],
    sabio: [-2.8, 0, 1.0],
    maestro: [2.8, 0, 1.0],
    calendario: [0, 1.75, -3.9],
    dia25: [0, 1.14, -3.93],
    atril: [1.7, 0, -0.6],
  },
  piezas: [
    // --- el fondo: calendario entre columnas
    ['calendario', { en: [0, 0.5, -3.99], ancho: 2.0, alto: 2.5, mes: 'AÑO 354', titulo: '', dia: null, color: '#c9701e', id: 'calendario' }],
    ['roma_nota', { en: [0, 1.14, -3.945], gira: [0, 0, -4], ancho: 0.85, oculta: false, id: 'nota25' }],
    ['cartel', { en: [0, 3.3, -3.97], tipo: 'pared', texto: 'KALENDARIUM', ancho: 2.2, altoCartel: 0.4, fondo: '#7a1f24', colorTexto: '#f2c230' }],
    ['columna', { en: [-2.15, 0, -3.45], alto: 3.9, radio: 0.34, color: '#f3e7d2' }],
    ['columna', { en: [2.15, 0, -3.45], alto: 3.9, radio: 0.34, color: '#f3e7d2' }],
    ['roma_arquitrabe', { en: [0, 3.9, -3.45], largo: 4.9 }],
    ['candelabro', { en: [-1.6, 0, -3.5], fuerza: 1.5, alcance: 4.5 }],
    ['candelabro', { en: [1.6, 0, -3.5], fuerza: 1.5, alcance: 4.5 }],
    ['estandarte', { en: [-3.5, 0, -2.9], mastil: true, ancho: 1.0, alto: 2.2, color: '#a3302a', color2: '#f2c230', emblema: 'corona' }],
    ['estandarte', { en: [3.5, 0, -2.9], mastil: true, ancho: 1.0, alto: 2.2, color: '#d98a1f', color2: '#7a1f24', emblema: 'sol' }],
    ['brasero', { en: [-3.7, 0, -3.3], fuerza: 2.2, alcance: 6 }],
    ['estatua', { en: [4.15, 0, -3.4], escala: 0.62, color: '#e4d6bd', espada: false }],
    // --- lado izquierdo: ventana alta por donde entra el sol
    ['ventana', { en: [-4.99, 2.3, -1.4], gira: 90, ancho: 2.4, alto: 2.0, cruz: false, cristal: false, marco: '#f2e2c0' }],
    ['cortina', { en: [-4.96, 0, -2.95], gira: 90, ancho: 0.8, alto: 4.2, color: '#9b2f2b' }],
    ['cortina', { en: [-4.96, 0, 0.15], gira: 90, ancho: 0.8, alto: 4.2, color: '#9b2f2b' }],
    ['banco_madera', { en: [-4.45, 0, -1.4], gira: 90, largo: 2.2, color: '#b9783a' }],
    ['jarra', { en: [-4.45, 0.45, -0.6], tipo: 'anfora' }],
    ['tapiz', { en: [-4.97, 3.75, 1.4], gira: 90, ancho: 1.5, alto: 2.4, color: '#d98a1f', color2: '#7a1f24', emblema: 'estrella' }],
    // --- lado derecho: nichos de rollos y mesa de lado
    ['roma_nichos', { en: [4.97, 0, -2.2], gira: -90, ancho: 2.2, alto: 2.4, semilla: 3 }],
    ['mesa', { en: [4.0, 0, -0.2], gira: 90, largo: 2.0, ancho: 0.8, color: '#a9703c', mantel: '#9b2f2b', id: 'mesa' }],
    ['roma_rollos', { en: [4.0, 0.78, -0.55], gira: 90, n: 5 }],
    ['libros', { en: [4.0, 0.78, 0.35], n: 4, semilla: 3 }],
    ['candelabro', { en: [4.15, 0.78, -0.15], palmatoria: true, fuerza: 1.0, alcance: 3 }],
    ['jarra', { en: [3.85, 0.78, 0.8], tipo: 'copa' }],
    ['tapiz', { en: [4.97, 3.75, 1.4], gira: -90, ancho: 1.5, alto: 2.4, color: '#a3302a', color2: '#f2c230', emblema: 'sol' }],
    ['caja', { en: [4.3, 0, -3.0], tam: 0.7 }],
    ['saco', { en: [3.55, 0, -3.5], alto: 0.7 }],
    // --- medio: columnas de primer término, mosaico, atril
    ['columna', { en: [-3.95, 0, 2.3], alto: 3.9, radio: 0.34, color: '#f3e7d2' }],
    ['columna', { en: [3.95, 0, 2.3], alto: 3.9, radio: 0.34, color: '#f3e7d2' }],
    ['roma_mosaico', { en: [0, 0, 0.4], ancho: 4.6, largo: 3.4 }],
    ['atril', { en: [1.7, 0, -0.6], gira: -12, texto: 'ANNO', color: '#8a5a2c' }],
    ['roma_rollos', { en: [1.7, 1.12, -0.6], n: 3, largo: 0.4, gira: 20 }],
    // --- primer término
    ['jarra', { en: [-3.5, 0, 3.2], tipo: 'anfora', color: '#c0562a' }],
    ['jarra', { en: [3.4, 0, 3.4], tipo: 'anfora', color: '#b0602a' }],
    ['maceta', { en: [-4.35, 0, 3.4], alto: 1.2, semilla: 2 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.5, -1], amplitud: 8,
    figurantes: [[-1.2, 0, 0.6], [2.8, 0, 1.0]],
    camaras: [
      { a: [0, 1.7, -1.0], alto: 5.6, apunta: 0, lado: 10, altura: 3, focal: 28 },
      { a: 'calendario', alto: 3.2, lado: -5, altura: 2, focal: 40 },
      { a: 'figurante1', plano: 'medio', lado: -10, balanceo: -6, focal: 40 },
      { a: [0, 1.5, -0.5], alto: 7.2, lado: 38, altura: 4, focal: 26 },
      { a: [0, 1.5, -0.5], alto: 7.2, lado: -36, altura: 4, focal: 26 },
    ],
  },
};
