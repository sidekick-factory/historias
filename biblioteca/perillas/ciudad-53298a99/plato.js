// Plató ciudad: la plaza de la ciudad que recibe el email (planos 3, 10 y 11). Ficha en planos.md.
// Plaza adoquinada abierta a +Z; al fondo (z ≈ −12) el edificio de la pantalla gigante (id `pantallon`), una calle con
// paso de cebra delante, bloques a los lados y rascacielos detrás. Luz por defecto `dia`; el plano 3 la pone en `noche`.
import '../piezas/ciudad-pantalla.js';

const PLAZA = [0, 0, 3];
const COLORES = ['#e23b3b', '#f2c230', '#2fa866', '#3d7fd9', '#ff8a3d', '#1fb5b0', '#f25c8a', '#8fd14f'];   // sin morado
const gente = (extra) => ({
  tipo: 'grupo', en: 'plaza', n: 30, zona: [11, 6], separa: 0.85, semilla: 7, variantes: 8, mira: 'mezcla',
  base: { ropa: { color: '#e23b3b' }, pelo: 'corto',
    variantes: { colores: COLORES, pelos: ['corto', 'largo', 'rizado', 'coleta', 'calvo', 'mono', 'tupe'], sombreros: [null, null, null, 'gorra', 'gorro', 'boina'] } },
  ...extra,
});

// cámaras de los planos reales (las usa el banco; el montador puede copiarlas)
const CAM3 = { pos: [4, 38, 42], mira: [0, 17, -18], focal: 24 };                 // 3: gran general desde arriba, de noche
const CAM10 = { pos: [0, 6.5, 16], mira: [0, 0.7, 2], focal: 26 };               // 10: general de la plaza con la gente
const CAM11 = { pos: [0.5, 1.0, 10.8], mira: [0, 8.4, -12], focal: 30 };           // 11: contrapicado a la pantalla, espaldas delante
const FIG = [[-1.6, 0, 6.6], [1.8, 0, 6.3]];

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#cdb9a4' } },
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 60, base: -4, color: '#7fa8c9', bruma: 0.6 },
    { tipo: 'ciudad', distancia: 260, alto: 70, base: -2, luces: true, encendidas: 0.45, semilla: 3 },
    { tipo: 'ciudad', distancia: 150, alto: 42, base: -1, luces: true, encendidas: 0.35, semilla: 8, color: '#8d9fc4' },
  ],
  marcas: {
    plaza: PLAZA,                 // centro de la multitud
    pantallon: [0, 8.75, -11.6],  // centro de la pantalla gigante
    cielo: [0, 25, -6],           // punto alto sobre la ciudad (vuelo de sobres del plano 3)
    centro: [0, 0, 0],
  },
  piezas: [
    // --- edificios alrededor de la plaza ---
    ['edificio', { id: 'edificio_pantalla', en: [0, 0, -17.5], ancho: 16, pisos: 6, color: '#f3dfbf', encendidas: 0.35, semilla: 2 }],
    ['ciudad-pantalla', { id: 'pantallon', en: [0, 7, -12.15] }],
    ['edificio', { en: [-17.5, 0, -16], ancho: 14, pisos: 8, color: '#e98a6a', encendidas: 0.4, semilla: 4 }],
    ['edificio', { en: [17, 0, -15.5], ancho: 13, pisos: 9, color: '#86c7c1', encendidas: 0.35, semilla: 5 }],
    ['edificio', { en: [-19.5, 0, 3], gira: 90, ancho: 16, pisos: 5, color: '#f2cf6b', encendidas: 0.4, semilla: 6 }],
    ['edificio', { en: [19.5, 0, 2], gira: -90, ancho: 18, pisos: 7, color: '#9ab8e6', encendidas: 0.35, semilla: 7 }],
    ['edificio', { en: [-19, 0, 24], gira: 90, ancho: 14, pisos: 6, color: '#e7a3a3', encendidas: 0.4, semilla: 8 }],
    ['edificio', { en: [21, 0, 30], gira: -90, ancho: 14, pisos: 4, color: '#c9d98a', encendidas: 0.4, semilla: 9 }],
    // --- la ciudad detrás ---
    ['rascacielos', { en: [-30, 0, -52], pisos: 26, encendidas: 0.35, semilla: 2 }],
    ['rascacielos', { en: [6, 0, -70], pisos: 32, color: '#2f6f8f', cristal: '#7fd3e8', encendidas: 0.3, semilla: 3 }],
    ['rascacielos', { en: [34, 0, -50], pisos: 22, ancho: 14, fondo: 14, color: '#4a5a8a', encendidas: 0.35, aguja: false, semilla: 4 }],
    ['edificio', { en: [-12, 0, -40], ancho: 14, pisos: 10, color: '#d7c7b0', encendidas: 0.4, semilla: 11 }],
    ['edificio', { en: [16, 0, -34], ancho: 12, pisos: 12, color: '#e0b48a', encendidas: 0.4, semilla: 12 }],
    // --- calle del fondo ---
    ['carretera', { en: [0, 0.01, -7.6], largo: 60, ancho: 6, anchoAcera: 2 }],
    ['paso_cebra', { en: [0, 0.02, -7.6], ancho: 5.6, largo: 3.6 }],
    ['coche', { en: [-7, 0, -8.8], color: '#f2c230', techo: 'taxi' }],
    ['coche', { en: [7.5, 0, -6.4], gira: 180, color: '#2fa866' }],
    ['furgoneta', { en: [-13.5, 0, -6.4], gira: 180, color: '#f4f4f0', rotulo: 'PIZZA', colorRotulo: '#e23b3b' }],
    ['semaforo', { en: [-2.8, 0, -4.3], estado: 'verde' }],
    ['semaforo', { en: [3, 0, -4.3], estado: 'rojo' }],
    // --- la plaza ---
    ['kiosco', { en: [-8.2, 0, 1.5], gira: 35, texto: 'NEWS' }],
    ['farola', { en: [-6.2, 0, -2.6] }],
    ['farola', { en: [6.2, 0, -2.6], gira: 180 }],
    ['farola', { en: [-6.8, 0, 9.5] }],
    ['farola', { en: [6.8, 0, 9.5], gira: 180 }],
    ['arbol', { en: [-10.5, 0, -3.5], alto: 6, semilla: 2 }],
    ['arbol', { en: [10.5, 0, -3.5], alto: 6.4, semilla: 3 }],
    ['arbol', { en: [-11, 0, 10], alto: 5.6, semilla: 4 }],
    ['arbol', { en: [11, 0, 9.5], alto: 6, semilla: 5 }],
    ['banco_calle', { en: [-8.6, 0, 6], gira: 90 }],
    ['banco_calle', { en: [8.6, 0, 6], gira: -90 }],
    ['banco_calle', { en: [9.2, 0, -1], gira: -90 }],
    ['cabina', { en: [12.5, 0, 4.5], gira: -90 }],
    ['maquina_vending', { en: [-13.3, 0, 7], gira: 90, texto: 'SODA' }],
    ['contenedor', { en: [12.8, 0, -4.5], gira: -90 }],
    ['senal', { en: [-9.5, 0, -4.4], tipo: 'cartel', texto: 'MAIN ST' }],
    ['arbusto', { en: [-9.4, 0, 3.6], flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [9.5, 0, 2.6], flores: '#ffd23f', semilla: 3 }],
    ['aire_acondicionado', { en: [-6.5, 4.2, -12.15] }],
    ['aire_acondicionado', { en: [5.2, 4.2, -12.15] }],
    // --- borde de delante de la plaza (se ve en el plano 3) ---
    ['carretera', { en: [0, 0.01, 17], largo: 60, ancho: 6, anchoAcera: 2 }],
    ['coche', { en: [-4, 0, 15.8], color: '#3d7fd9' }],
    ['coche', { en: [9, 0, 18.2], gira: 180, color: '#e23b3b' }],
    ['arbol', { en: [-7.5, 0, 13.2], alto: 5, semilla: 7 }],
    ['arbol', { en: [7.5, 0, 13.4], alto: 5.4, semilla: 8 }],
    // --- primer término (plano 10) ---
    ['buzon', { en: [-2.5, 0, 10.1], color: '#2456c8', texto: 'MAIL' }],
    ['flores', { en: [2.6, 0.01, 10.2], ancho: 1.8, semilla: 4 }],
    ['arbusto', { en: [3.9, 0, 10.9], alto: 0.9, flores: '#ffffff', semilla: 6 }],
    ['papelera', { en: [-1.3, 0, 10.6], escala: 2.4, color: '#2f3340' }],
    ['banco_calle', { en: [0.6, 0, 11.4] }],
  ],
  multitudes: {
    gente: gente({ estado: { objeto: 'telefono', pose: 'sostener', expresion: 'neutro' } }),                 // plano 10: mirando el móvil
    gente_risa: gente({ accion: 'vitorea', estado: { objeto: 'telefono', expresion: 'risa' } }),            // plano 10 desde «laugh»
    gente_espaldas: gente({ espaldas: true, estado: { objeto: 'telefono', pose: 'sostener', expresion: 'risa' } }), // plano 11
  },
  banco: {
    centro: PLAZA, amplitud: 16, figurantes: FIG,
    camaras: [CAM3, CAM10, CAM11],
    // cada cámara con su multitud (en la historia se elige con `multitudes: [...]` en cada plano)
    corto: {
      planos: [[CAM3, ['gente']], [CAM10, ['gente']], [CAM11, ['gente_espaldas']]].map(([c, m], i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, multitudes: m, desenfoque: 0, radioSombra: i === 0 ? 70 : undefined,
        actores: { figurante1: { en: FIG[0], mira: 'der', pose: 'jarras', expresion: 'neutro' }, figurante2: { en: FIG[1], mira: 'izq', pose: 'saludar', expresion: 'contento' } },
      })),
    },
  },
};
