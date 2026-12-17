// La puerta de una discoteca de noche (Los Ángeles, EE. UU., 2005)
// MARCAS: portero [1.2,0,0] · navegador [-1.8,0,0.6] · puerta_m [0,0,-3] · cola [-5,0,2.5] · cuerda_m [0,0,0.8]
// IDS: `puerta` (hojas: partes.hoja_izq rotation.y = +a, partes.hoja_der rotation.y = −a, hacia dentro, a ≈ 0..1.5 rad), `neon`, `cuerda`, `farola_izq`, `farola_der`.
// LUZ: `noche` con neón magenta/cian. Alfombra roja de la puerta (z = −3) hacia la cámara; la cuerda va en z = 0,8 con un hueco de x = −3,6 a 2,0.
import '../piezas/palabra-javascript.js';   // (registrada en su propio fichero; solo se importa para el banco)
import '../piezas/discoteca-fachada.js';
import '../piezas/discoteca-puerta.js';
import '../piezas/discoteca-neon.js';
import '../piezas/discoteca-cuerda.js';
import '../piezas/discoteca-alfombra.js';
import '../piezas/discoteca-foco.js';

export default {
  luz: { base: 'noche', grado: { saturacion: 1.3, contraste: 1.1, resplandor: 1.0 } },
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'hormigon', color: '#6a5fa8' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 420, alto: 120, base: -4, color: '#2a2f78', color2: '#4a2a8a', luces: true, encendidas: 0.5, bruma: 0.25, semilla: 4 },
    { tipo: 'ciudad', distancia: 240, alto: 70, base: -2, color: '#3a2a8a', luces: true, encendidas: 0.45, bruma: 0.2, semilla: 9 },
  ],
  marcas: { portero: [1.2, 0, 0], navegador: [-1.8, 0, 0.6], puerta_m: [0, 0, -3], cola: [-5, 0, 2.5], cuerda_m: [0, 0, 0.8] },
  piezas: [
    // el edificio y su puerta
    ['discoteca_fachada', { en: [0, 0, -3] }],
    ['discoteca_puerta', { en: [0, 0, -3.25], id: 'puerta' }],
    ['discoteca_neon', { en: [0, 3.35, -2.95], id: 'neon', ancho: 3.0, alto: 1.5 }],
    ['discoteca_alfombra', { en: [0, 0, 1.85] }],
    ['discoteca_cuerda', { en: [0, 0, 0.8], id: 'cuerda' }],
    // vecinos más altos, a los lados y detrás
    ['edificio', { en: [-15.5, 0, -6.5], ancho: 13, fondo: 7, pisos: 4, color: '#5a3aa8', ventana: '#ffe08a', encendidas: 0.55, portal: false, semilla: 3 }],
    ['edificio', { en: [15.5, 0, -6.5], ancho: 13, fondo: 7, pisos: 3, color: '#2f63b8', ventana: '#9fe8ff', encendidas: 0.5, portal: false, semilla: 5, colorLuz: '#9fe8ff' }],
    ['edificio', { en: [-32, 0, -9], ancho: 16, fondo: 9, pisos: 6, color: '#3a3a9a', encendidas: 0.4, portal: false, semilla: 8 }],
    ['edificio', { en: [32, 0, -9], ancho: 16, fondo: 9, pisos: 5, color: '#8a2f9a', encendidas: 0.4, portal: false, semilla: 11 }],
    ['rascacielos', { en: [-26, 0, -60], encendidas: 0.5, color: '#3a4aa8', semilla: 3 }],
    ['rascacielos', { en: [30, 0, -75], encendidas: 0.45, color: '#6a3aa8', semilla: 5 }],
    ['rascacielos', { en: [4, 0, -110], encendidas: 0.5, color: '#2f5fb0', ancho: 20, semilla: 7 }],
    // carteles y flyers de la fachada
    ['cartel', { en: [-4.5, 1.6, -2.97], tipo: 'pared', texto: 'DJ 404', ancho: 1.1, altoCartel: 1.5, fondo: '#12c8d8', colorTexto: '#2a0a4a' }],
    ['cartel', { en: [-6.0, 1.5, -2.97], tipo: 'pared', texto: 'FRI\n10PM', ancho: 1.0, altoCartel: 1.3, fondo: '#ffd23f', colorTexto: '#8a0a4a' }],
    ['cartel', { en: [4.4, 1.6, -2.97], tipo: 'pared', texto: 'LIVE\nMIX', ancho: 1.1, altoCartel: 1.5, fondo: '#ff4fa8', colorTexto: '#ffffff' }],
    ['cartel', { en: [6.0, 1.5, -2.97], tipo: 'pared', texto: '21+', ancho: 1.0, altoCartel: 1.3, fondo: '#5a3cff', colorTexto: '#ffffff' }],
    ['cartel', { en: [-7.7, 1.55, -2.97], tipo: 'pared', texto: 'VIP', ancho: 1.1, altoCartel: 0.9, fondo: '#f2c230', colorTexto: '#3a0a5a' }],
    ['cartel', { en: [7.7, 1.55, -2.97], tipo: 'pared', texto: 'ABIERTO', ancho: 1.1, altoCartel: 0.9, fondo: '#2fe4a8', colorTexto: '#102a4a' }],
    // calle: acera, bordillo y carretera
    ['carretera', { en: [0, 0.01, 11], largo: 90, ancho: 8, aceras: false, color: '#3a3358' }],
    ['coche', { en: [-16, 0, 9.4], color: '#e0409a', faros: true }],
    ['senal', { en: [-6.8, 0, 6.3], tipo: 'cartel', texto: 'CLUB →', alto: 2.4 }],
    ['senal', { en: [5.6, 0, 6.2], tipo: 'ceda', alto: 2.4 }],
    ['coche', { en: [8.5, 0, 12.4], color: '#26b6ff', faros: true, gira: 180 }],
    ['coche', { en: [-22, 0, 12.4], color: '#f2e04a', techo: 'taxi', faros: true, gira: 180 }],
    ['arbol', { en: [-9.7, 0, -1.8], alto: 6.5, tipo: 'palmera', semilla: 4 }],
    // farolas (el brazo mira a +X; la derecha se gira para que apunte al centro)
    ['farola', { en: [-2.6, 0, 0.1], alto: 4.6, brazo: 0.8, id: 'farola_izq', colorLuz: '#ffe3b0', fuerza: 2.0, alcance: 10 }],
    ['farola', { en: [7.6, 0, 1.0], alto: 4.6, gira: 180, id: 'farola_der', colorLuz: '#ffe3b0', fuerza: 2.0, alcance: 10 }],
    // atrezo de acera
    ['arbol', { en: [-10.5, 0, 3.6], alto: 7.5, tipo: 'palmera', semilla: 2 }],
    ['arbol', { en: [11, 0, 3.4], alto: 8.5, tipo: 'palmera', semilla: 5 }],
    ['arbol', { en: [-17, 0, 3.8], alto: 7, tipo: 'palmera', semilla: 7 }],
    ['arbol', { en: [18, 0, 3.8], alto: 6.5, tipo: 'palmera', semilla: 9 }],
    ['maceta', { en: [-2.6, 0, -2.5], alto: 1.3, color: '#2fbf5a', tiesto: '#ffd23f', semilla: 2 }],
    ['maceta', { en: [2.7, 0, -2.5], alto: 1.3, color: '#2fbf5a', tiesto: '#ffd23f', semilla: 4 }],
    ['banco_calle', { en: [9.2, 0, -1.8], color: '#e63a8a' }],
    ['contenedor', { en: [-8.6, 0, -2.3], color: '#2a8fd8' }],
    ['cartel', { en: [6.2, 0, 2.8], tipo: 'poste', texto: 'GUEST\nLIST', ancho: 1.3, altoCartel: 0.8, alto: 1.8, fondo: '#1c1240', colorTexto: '#4df0ff', dosCaras: true }],
    ['arbusto', { en: [-6.4, 0, -2.4], alto: 1.1, color: '#2fb04a', flores: '#ff4fa8', semilla: 3 }],
    ['arbusto', { en: [5.4, 0, -2.4], alto: 1.1, color: '#2fb04a', flores: '#33e8ff', semilla: 6 }],
    ['arbusto', { fila: { desde: [-4.8, 0, 5.9], hasta: [-2.6, 0, 5.9], n: 2 }, escala: 0.6, alto: 0.9, color: '#27b04a', flores: '#ff4fa8', semilla: 12 }],
    ['arbusto', { fila: { desde: [2.6, 0, 5.9], hasta: [6.0, 0, 5.9], n: 3 }, escala: 0.6, alto: 0.9, color: '#27b04a', flores: '#33e8ff', semilla: 15 }],
    ['banco_calle', { en: [3.6, 0, 4.4], color: '#33c8ff' }],
    ['charco', { en: [-3.4, 0.012, 4.4], ancho: 1.8, fondo: 0.9, color: '#7a5cff', borde: '#3a2a88' }],
    ['charco', { en: [3.8, 0.012, 5.2], ancho: 2.2, fondo: 1.2, color: '#ff5ac8', borde: '#3a2a88' }],
    ['charco', { en: [-6.2, 0.012, 1.0], ancho: 1.8, fondo: 1.0, color: '#33d8ff', borde: '#3a2a88' }],
    // luz de relleno que viene de la calle (azul) para que los personajes no se pierdan
    ['discoteca_foco', { en: [0, 2.3, 4.2], color: '#7fb0ff', fuerza: 1.5, alcance: 9 }],
  ],
  multitudes: {
    cola: { tipo: 'fila', en: [-5, 0, 2.5], hasta: [-7.9, 0, 2.5], n: 4, mira: 'der', accion: 'quieto', variantes: 5, semilla: 7,
      base: { ropa: { color: '#e83fa8', patron: 'liso' }, pelo: 'largo', colorPelo: '#3a2a55', cuerpo: 'tubo', variantes: { colores: ['#e83fa8', '#33c8ff', '#7a4cff', '#f2e04a', '#2fe4a8'] } },
      estado: { expresion: 'contento', pose: 'abajo' } },
  },
  banco: {
    centro: [-1, 2, 0], amplitud: 14, figurantes: [[1.2, 0, 0], [-1.8, 0, 0.6]],
    camaras: [
      { pos: [-3.0, 2.3, 11.5], mira: [-3.2, 2.9, -3], focal: 24 },
      { pos: [-0.3, 1.75, 5.8], mira: [0.5, 1.75, -0.5], focal: 35 },
      { pos: [-1.0, 1.7, 6.2], mira: [-1.6, 1.7, 0.1], focal: 35 },
      { pos: [-0.4, 1.3, 4.6], mira: [0, 1.5, -3], focal: 28 },
    ],
  },
};
