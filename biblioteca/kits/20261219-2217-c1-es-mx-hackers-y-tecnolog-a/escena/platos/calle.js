// Calle de una ciudad conectada (San Francisco, EE. UU., 2010): acera ancha con farola con cámara de seguridad, buzón con router, edificios de colores, rascacielos al fondo y un cartelón gigante «4 300 000 000» sobre la calzada con una multitud de celulares debajo.
// MARCAS: peaton1 [-1.6,0,0.5] · peaton2 [1.4,0,0.8] (acera, sin nada alto delante) · farola [3,0,-1.2] · buzon [-3,0,-1] · cifra [0,4.5,-4] (centro del letrero)
//         gente [0,0,-3.2] (centro de la multitud, sobre la calzada, bajo el cartelón)
// IDS: cifra (calle_cartelon, letrero entre y 3,2 y 5,9; en [0,0,-4]), camara (camara_seguridad en el poste, apunta hacia abajo a los peatones),
//   router (sobre el buzón, escala 2,2 para que se vea), farola, buzon, senal, semaforo, dron_a, dron_b
// MULTITUD: gente (24 personas con telefono, mira a cámara)
// LUZ: dia por defecto; atardecer lo pone el plano 9. Cámaras: general (plano 8), medio y gran_general sobre cifra (plano 9).
import '../piezas/calle-cartelon.js';

const COL = ['#ff8a5c', '#ffd23f', '#3fc1d6', '#ee5fa4', '#8a6bff', '#7fd44a', '#ff5252', '#4f8bff'];
const VENT = ['#8fd8ff', '#a9f0e0', '#ffe9a8', '#b8c4ff'];

// fachada de edificios a lo largo de X (frente en z = -12)
const edificios = [];
let x = -62, k = 0;
const anchos = [13, 11, 15, 12, 14, 10, 13, 12, 15, 11, 13, 14, 12, 10, 14];
const pisos = [6, 9, 5, 8, 11, 7, 6, 10, 5, 8, 12, 6, 9, 7, 8];
for (let i = 0; i < anchos.length; i++) {
  const a = anchos[i];
  edificios.push(['edificio', { en: [x + a / 2, 0, -16], ancho: a, fondo: 8, pisos: pisos[i], color: COL[(i * 3) % COL.length], ventana: VENT[i % VENT.length], semilla: 3 + i, id: i === 7 ? 'edificio_c' : undefined }]);
  x += a + 0.3; k++;
}

export default {
  luz: 'dia',
  cielo: { nubes: 10 },
  suelo: { textura: { tipo: 'baldosa', color: '#f2c79a' }, y: -0.02 },
  fondos: [
    { tipo: 'ciudad', distancia: 330, alto: 120, base: -4, color: '#5a7ad6', color2: '#7a64c8', bruma: 0.45, semilla: 4, luces: true, encendidas: 0.25 },
    { tipo: 'ciudad', distancia: 230, alto: 80, base: -3, color: '#3f86d8', color2: '#d65aa0', bruma: 0.3, semilla: 9, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    peaton1: [-1.6, 0, 0.5], peaton2: [1.4, 0, 0.8], farola: [3.0, 0, -1.2], buzon: [-3.0, 0, -1.0], cifra: [0, 4.5, -4],
    gente: [0, 0, -3.2],
  },
  piezas: [
    // suelo: calzada, aceras, bordillo, paso de cebra
    ['carretera', { en: [0, 0, -5.5], largo: 140, ancho: 7, aceras: false, color: '#4b4f8f' }],
    ['camino', { en: [0, 0.015, 1.0], gira: 90, largo: 140, ancho: 6, textura: 'baldosa', color: '#f6d3a8' }],
    ['camino', { en: [0, 0.015, -10.5], gira: 90, largo: 140, ancho: 3, textura: 'baldosa', color: '#f6d3a8' }],
    ['paso_cebra', { en: [7.5, 0.01, -5.5], ancho: 6.6, largo: 3.4, rayas: 6 }],
    ['paso_cebra', { en: [-12, 0.01, -5.5], ancho: 6.6, largo: 3.4, rayas: 6 }],

    // el cartelón y su gente
    ['calle_cartelon', { en: [0, 0, -4], id: 'cifra' }],

    // edificios de la acera de enfrente
    ...edificios,
    // rascacielos de fondo
    ['rascacielos', { en: [-20, 0, -38], ancho: 16, pisos: 27, color: '#3f6fd0', cristal: '#78d2ff', semilla: 2 }],
    ['rascacielos', { en: [-1, 0, -48], ancho: 18, pisos: 33, color: '#7a4fd6', cristal: '#9fe3ff', semilla: 5 }],
    ['rascacielos', { en: [19, 0, -40], ancho: 16, pisos: 26, color: '#18a3a8', cristal: '#8af0e6', semilla: 8 }],
    ['rascacielos', { en: [38, 0, -50], ancho: 15, pisos: 30, color: '#d6498f', cristal: '#ffb8e0', semilla: 11 }],
    ['rascacielos', { en: [-42, 0, -52], ancho: 15, pisos: 30, color: '#e8802c', cristal: '#ffe0a0', semilla: 13 }],

    // acera cercana: farola con cámara, buzón con router
    ['farola', { en: [3.0, 0, -1.2], id: 'farola', color: '#233a96', alto: 4.6, brazo: 1.0 }],
    ['camara_seguridad', { en: [2.99, 4.0, -1.1], gira: -18, escala: 1.8, id: 'camara', color: '#ffffff' }],
    ['buzon', { en: [-3.0, 0, -1.0], id: 'buzon', color: '#2a57c9', texto: 'MAIL' }],
    ['router', { en: [-3.0, 1.2, -1.0], escala: 2.3, id: 'router', color: '#ffffff', colorLuz: '#49ffa1' }],
    // otras farolas con su cámara, a los lados (casi apagadas de día)
    ['farola', { en: [-9.5, 0, -1.4], color: '#233a96', alto: 4.6, luz: false }],
    ['farola', { en: [11.0, 0, -1.4], color: '#233a96', alto: 4.6, luz: false }],
    ['camara_seguridad', { en: [-9.5, 4.0, -1.3], gira: 15, escala: 1.6 }],
    ['camara_seguridad', { en: [11.0, 4.0, -1.3], gira: -20, escala: 1.6 }],

    // mobiliario urbano
    ['senal', { en: [-6.0, 0, -1.4], tipo: 'limite', texto: '25', id: 'senal' }],
    ['semaforo', { en: [6.2, 0, -2.3], estado: 'rojo', id: 'semaforo' }],
    ['semaforo', { en: [-13.0, 0, -2.3], estado: 'verde' }],
    ['kiosco', { en: [-8.2, 0, -2.2], texto: 'NEWS', toldo: '#ff3d81', color: '#1fb37a' }],
    ['cabina', { en: [8.6, 0, -1.9], color: '#ff5252', texto: 'PHONE' }],
    ['maquina_vending', { en: [-4.9, 0, -2.0], color: '#2a57c9', texto: 'SODA' }],
    ['cajero', { en: [5.0, 0, -2.0], texto: 'ATM', mensaje: '$' }],
    ['contenedor', { en: [-11.0, 0, -1.8], color: '#2fa866' }],
    ['banco_calle', { en: [10.2, 0, 3.4], color: '#ff9f43' }],
    ['arbol', { en: [-7.0, 0, -1.7], alto: 5.2, color: '#43bd3a', semilla: 2 }],
    ['arbol', { en: [7.2, 0, -1.9], alto: 5.6, color: '#59c948', semilla: 4 }],
    ['arbol', { en: [-14.0, 0, -1.8], alto: 5.0, color: '#43bd3a', semilla: 6 }],
    ['arbol', { en: [13.5, 0, -1.8], alto: 5.4, color: '#59c948', semilla: 7 }],
    ['arbol', { dispersa: { n: 6, zona: [-30, -11.2, 30, -10], semilla: 3, escala: [0.8, 1.1], separa: 6 }, alto: 4.5, tipo: 'redondo', color: '#4fb83c' }],
    ['arbusto', { en: [-5.0, 0, 3.2], color: '#3fb04a', flores: '#ff5d73' }],
    ['arbusto', { en: [5.0, 0, 3.4], color: '#3fb04a', flores: '#ffd23f', semilla: 3 }],
    ['flores', { en: [-3.8, 0.02, 3.6], colores: ['#ff5d73', '#ffd23f', '#ffffff', '#b06cff'] }],

    // tráfico en el carril lejano
    ['coche', { en: [-7.5, 0, -7.4], color: '#ff4d6d', faros: false }],
    ['furgoneta', { en: [8.0, 0, -7.4], color: '#ffffff', rotulo: 'WIFI', colorRotulo: '#2a57c9' }],
    ['coche', { en: [-19, 0, -7.4], color: '#ffd23f', techo: 'taxi' }],
    ['coche', { en: [19, 0, -7.4], color: '#3fc1d6' }],

    // aparatos conectados en las fachadas
    ['televisor', { en: [-6.0, 4.6, -11.97], pie: false, ancho: 3.2, pantalla: 'grafica', texto: 'LIVE', acento: '#ff3d81' }],
    ['televisor', { en: [9.5, 4.6, -11.97], pie: false, ancho: 3.0, pantalla: 'tabla', texto: 'WIFI', acento: '#5cf2c2' }],
    ['camara_seguridad', { en: [-1.0, 5.2, -11.95], gira: 8, escala: 1.6 }],
    ['camara_seguridad', { en: [-13.0, 5.2, -11.95], gira: -10, escala: 1.6 }],
    ['camara_seguridad', { en: [15.0, 5.2, -11.95], gira: 12, escala: 1.6 }],
    ['aire_acondicionado', { en: [-3.5, 8.5, -11.95], escala: 1.3 }],
    ['aire_acondicionado', { en: [13.0, 8.5, -11.95], escala: 1.3 }],
    ['antena', { en: [-10.0, 22.5, -16], escala: 2 }],
    ['antena', { en: [4.0, 22.5, -16], escala: 2.2 }],
    ['dron', { en: [-1.5, 6.5, -2.5], altura: 1.0, id: 'dron_a' }],
    ['dron', { en: [6.5, 8.5, -6.5], altura: 1.0, id: 'dron_b' }],
    ['banderines', { en: [-6, 7.5, -3.2], largo: 12, caida: 0.8 }],
  ],
  multitudes: {
    gente: {
      tipo: 'grupo', en: [0, 0, -3.2], n: 24, zona: [9, 1.7], separa: 0.7, accion: 'quieto', variantes: 8, semilla: 7, altura: 1.7,
      base: { ropa: { color: '#ff5252' }, pelo: 'corto', variantes: { colores: ['#ff5252', '#8a6bff', '#ff8a3d', '#4f8bff', '#7fd44a', '#ee5fa4', '#ffffff'], pelos: ['corto', 'largo', 'rizado', 'coleta', 'calvo'] } },
      estado: { objeto: 'telefono', pose: 'sostener', expresion: 'neutro' },
    },
  },
  banco: {
    centro: [0, 2, -3], amplitud: 12,
    figurantes: [[-1.6, 0, 0.5], [1.4, 0, 0.8]],
    camaras: [
      // plano 8: general sobre los peatones, con la farola/cámara y el buzón/router
      { a: [0, 0, 0.5], plano: 'general', lado: 0, apunta: 0.3, altura: 4, focal: 35, desplaza: [0, -0.05] },
      // plano 8 más cerrado hacia el router y la farola
      { a: [0, 0, -0.5], plano: 'general', lado: 12, apunta: 0.25, altura: 2, focal: 30 },
      // plano 9: medio con la multitud y el cartel arriba
      { a: [0, 0, -3.2], plano: 'americano', lado: 0, apunta: 0.6, altura: 4, focal: 30 },
      // plano 9: gran general al cartel
      { a: [0, 4.5, -4], plano: 'gran_general', lado: 0, apunta: 0.5, altura: 0, focal: 30 },
    ],
  },
};
