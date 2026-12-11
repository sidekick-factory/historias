// La puerta de un club de Las Vegas de noche: la metáfora del móvil al que engañan (el portero que se fía de la lista).
// Mira a +Z; la fachada está en z = −3,2. Alfombra roja hacia la cámara, cuerdas, móvil gigante en pedestal (izquierda),
// atril con la lista junto al portero (derecha), edificios con ventanas y neones rosa y azul al fondo.
import '../piezas/club-fachada.js';
import '../piezas/club-neon.js';
import '../piezas/club-cuerda.js';
import '../piezas/club-movil.js';
import '../piezas/club-micro.js';
import '../piezas/club-lista.js';
import reparto from '../reparto.js';

const sidewalk = { textura: { tipo: 'baldosa', color: '#6a5aa8', color2: '#4a3c86', junta: '#2b2152', metros: 2.4 } };

// Las cámaras reales de los planos 15 a 20 (con lo que se ve en cada una, solo para el banco de pruebas).
const CAMARAS = [
  { a: [-1.1, 1.3, 0.9], alto: 9.5, altura: 4, focal: 28, apunta: 0, desplaza: [0, 0.07], actores: {
    grant: { en: 'grant', mira: 'der', pose: 'abajo', expresion: 'pensativo' },
    mom: { en: 'mom', mira: 'der', pose: 'cruzados', expresion: 'sospecha' } } },
  { a: [-1.0, 1.05, 0.3], alto: 1.9, apunta: 0, focal: 40, pantalla: 'calling' },
  { a: [-1.0, 1.05, 0.3], alto: 1.5, apunta: 0, focal: 40, pantalla: 'group' },
  { a: [-1.0, 2.2, 0.2], alto: 1.7, apunta: 0, focal: 40, pantalla: 'group', micro: true },
  { a: [0.8, 1.1, -1.0], alto: 3.4, apunta: 0, focal: 35, actores: {
    bouncer: { en: 'portero', mira: 'izq', pose: 'abrir', expresion: 'serio' },
    intruso: { en: 'intruso', mira: 'der', pose: 'alto', expresion: 'pillo' } } },
  { a: ['bouncer', 'intruso'], plano: 'americano', focal: 35, actores: {
    bouncer: { en: 'portero', mira: 'izq', pose: 'encoger', expresion: 'neutro' },
    intruso: { en: 'intruso', mira: 'der', pose: 'alto', expresion: 'guino' } } },
];

export default {
  luz: { base: 'noche', grado: { vineta: 0.3 } },
  cielo: { nubes: 0 },
  suelo: sidewalk,
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 120, base: -4, color: '#2b2f78', color2: '#46309a', luces: true, encendidas: 0.55, bruma: 0.35 },
    { tipo: 'ciudad', distancia: 150, alto: 70, base: -3, color: '#3a2a86', color2: '#5a2f9e', luces: true, encendidas: 0.5, bruma: 0.2, semilla: 4 },
  ],
  marcas: {
    centro: [0, 0, 0.4],
    portero: [1.3, 0, -1],
    intruso: [-1.6, 0, 1.4],
    movil: [-1.0, 0, 0.2],
    grant: [-2.0, 0, 1.8],
    mom: [-3.0, 0, 1.8],
    lista: [1.2, 1.2, -0.8],
    pantalla: [-1.0, 1.05, 0.3],
    boton_add: [-1.0, 0.6, 0.3],
    micro: [-1.0, 2.2, 0.2],
    puerta: [0.55, 1.3, -3.1],
  },
  piezas: [
    // --- fachada del club y su entorno ---
    ['club_fachada', { en: [0.55, 0, -3.2], id: 'fachada' }],
    ['alfombra', { en: [0.55, 0.02, 0.3], ancho: 1.5, largo: 6.4, color: '#d4123a', borde: '#f2c230', motivo: '#8a0f2a' }],
    // cuerda de la puerta (el portero la levanta) y dos filas de postes que forman la cola
    ['club_cuerda', { en: [0.45, 0, -1.0], largo: 1.2, id: 'cuerda' }],
    ['club_cuerda', { en: [-0.2, 0, 1.65], largo: 1.1, gira: 90 }],
    ['club_cuerda', { en: [-0.2, 0, 2.95], largo: 1.1, gira: 90 }],
    ['club_cuerda', { en: [1.35, 0, 1.65], largo: 1.1, gira: 90 }],
    ['club_cuerda', { en: [1.35, 0, 2.95], largo: 1.1, gira: 90 }],
    // atril con la lista y el micro/móvil
    ['club_lista', { en: [1.2, 0, -0.8], id: 'lista' }],
    ['club_movil', { en: [-1.0, 0, 0.2], gira: -8, id: 'movil_gigante' }],
    ['club_micro', { en: [-1.0, 1.86, 0.2], gira: -8, id: 'micro' }],

    // --- vecinos: edificios con ventanas encendidas a ambos lados y detrás ---
    ['edificio', { en: [-8.2, 0, -7.7], ancho: 8.4, fondo: 9, pisos: 7, color: '#35a6b4', encendidas: 0.65, colorLuz: '#ffd1f0', semilla: 4 }],
    ['edificio', { en: [9.3, 0, -7.7], ancho: 8.4, fondo: 9, pisos: 8, color: '#e0852f', encendidas: 0.6, colorLuz: '#a8f0ff', semilla: 9 }],
    ['edificio', { en: [-1.0, 0, -13], ancho: 13, fondo: 8, pisos: 12, color: '#4a4fc4', encendidas: 0.55, colorLuz: '#ffe27a', semilla: 2, portal: false }],
    ['edificio', { en: [14, 0, -16], ancho: 10, fondo: 8, pisos: 10, color: '#c43a8c', encendidas: 0.5, colorLuz: '#fff2b8', semilla: 6, portal: false }],
    ['rascacielos', { en: [-16, 0, -30], ancho: 14, fondo: 14, pisos: 30, color: '#2f5cc4', cristal: '#6fd0ee', encendidas: 0.6, semilla: 3 }],
    ['rascacielos', { en: [8, 0, -42], ancho: 18, fondo: 18, pisos: 34, color: '#7a3fc4', cristal: '#ff9fe0', encendidas: 0.55, semilla: 8 }],
    ['rascacielos', { en: [30, 0, -34], ancho: 14, fondo: 14, pisos: 26, color: '#2a9fbf', cristal: '#bff4ff', encendidas: 0.5, semilla: 5 }],

    // --- neones y rótulos de la calle (rosa y azul) ---
    ['club_neon', { en: [-8.2, 8.4, -3.15], texto: 'HOTEL', ancho: 4.2, alto: 1.4, color: '#3fb8ff', color2: '#e6f7ff', bombillas: true }],
    ['club_neon', { en: [9.3, 9.6, -3.15], texto: 'CASINO', ancho: 4.6, alto: 1.5, color: '#ffd23f', color2: '#fff8dc', bombillas: true }],
    ['club_neon', { en: [-5.6, 4.6, -3.15], forma: 'estrella', ancho: 1.3, alto: 1.3, color: '#ffd23f', color2: '#fff8dc' }],
    ['club_neon', { en: [-5.9, 0, -2.6], texto: 'BAR', ancho: 1.6, alto: 0.7, color: '#b6ff3b', color2: '#f6ffe0', pie: true, luz: true }],
    ['club_neon', { en: [5.4, 0, -1.6], texto: 'OPEN 24H', ancho: 2.0, alto: 0.8, color: '#ff2fa8', color2: '#fff0fa', pie: true, luz: true, bombillas: true }],
    ['club_neon', { en: [3.1, 6.7, -3.0], forma: 'estrella', ancho: 1.1, alto: 1.1, color: '#ff2fa8', color2: '#fff0fa' }],
    ['club_neon', { en: [-3.4, 6.5, -3.0], forma: 'flecha', ancho: 1.3, alto: 0.9, color: '#3fb8ff', color2: '#e6f7ff' }],

    // --- mobiliario de la acera ---
    ['farola', { en: [-5.0, 0, -0.9], alto: 4.4, colorLuz: '#ffd9a0', fuerza: 2.0, alcance: 10 }],
    ['farola', { en: [5.0, 0, 0.6], alto: 4.4, gira: 180, colorLuz: '#ffd9a0', fuerza: 1.4, alcance: 8 }],
    ['arbol', { en: [-3.5, 0, -2.5], tipo: 'palmera', alto: 6.2, semilla: 2 }],
    ['arbol', { en: [4.7, 0, -2.5], tipo: 'palmera', alto: 5.6, semilla: 5 }],
    ['maceta', { en: [-0.75, 0, -2.75], alto: 1.2, tiesto: '#a0309c' }],
    ['maceta', { en: [1.85, 0, -2.75], alto: 1.2, tiesto: '#a0309c', semilla: 3 }],
    ['maceta', { en: [3.4, 0, 0.0], alto: 0.9, tipo: 'cactus', tiesto: '#2f8fd8' }],
    ['cartel', { en: [3.5, 0, -1.9], texto: 'GUEST LIST\nONLY', tipo: 'poste', ancho: 1.25, altoCartel: 0.7, alto: 1.9, fondo: '#171236', colorTexto: '#ffd23f' }],
    ['charco', { en: [-2.9, 0.02, 0.5], ancho: 2.0, fondo: 1.1, color: '#9a4fe0', borde: '#5a3a98' }],
    ['charco', { en: [2.5, 0.02, 1.7], ancho: 1.5, fondo: 0.9, color: '#ff5fc0', borde: '#5a3a98' }],
    ['charco', { en: [-0.3, 0.02, 4.4], ancho: 1.8, fondo: 0.8, color: '#4a6cf0', borde: '#4a3a98' }],
    ['charco', { en: [-3.8, 0.02, 3.6], ancho: 1.5, fondo: 0.8, color: '#ff5fc0', borde: '#4a3a98' }],
    ['charco', { en: [3.4, 0.02, 3.9], ancho: 1.6, fondo: 0.8, color: '#9a4fe0', borde: '#4a3a98' }],
    ['coche', { en: [-7.4, 0, 0.6], color: '#f2c230', techo: 'taxi', faros: true }],
    ['coche', { en: [7.6, 0, 3.2], color: '#2f5cc4', faros: true, gira: 180 }],
  ],
  montar(plato) {
    // el micrófono está oculto en reposo: lo saca el plano que lo usa (`piezas.micro.visible = true`)
    plato.piezas.micro.visible = false;
  },
  banco: {
    centro: [0, 1, 0.4],
    amplitud: 9,
    figurantes: [[1.3, 0, -1], [-1.6, 0, 1.4]],
    camaras: CAMARAS.map(({ pantalla, micro, actores, ...cam }) => cam),   // las de los planos 15 a 20
    corto: {
      reparto,
      planos: CAMARAS.map(({ pantalla, micro, actores, ...cam }, i) => ({
        plato: 'banco', de: i, camara: { ...cam, empuje: 0 }, desenfoque: 0,
        actores: actores || {},
        alFotograma(t, { piezas }) {
          const g = pantalla === 'group', m = piezas.movil_gigante.userData.partes;
          m.cara_calling.visible = !g; m.cara_group.visible = g; m.boton_add.visible = !g;
          if (micro) piezas.micro.visible = true;
        },
      })),
    },
  },
};
