// Plató «mapa»: Tiro desde el cielo, como un mapa vivo en miniatura (planos 14, 15, 16, 23 y 24).
// Cámara casi cenital en vertical: la costa abajo (+Z, orilla en z = 40), la isla arriba (−Z, centro en z = −40) y el dique
// recto entre las dos a lo largo de x = 0 (de z = 40,5 a z = −26,2). Escala de maqueta: costa–isla 80 m, isla 34 m.
// Luces: `noche` (14: se encienden solas las antorchas del dique y los fuegos de la isla), `dia` (15-16), `amanecer` (23-24).
// En reposo están OCULTAS `arena_hoy` y `ciudad_hoy` (las saca el montador en 23-24, ver el pie de este fichero).
import '../piezas/barca.js';
import '../piezas/mapa-isla.js';
import '../piezas/mapa-dique.js';
import '../piezas/mapa-calma.js';
import '../piezas/mapa-barra.js';
import '../piezas/mapa-olas.js';
import '../piezas/mapa-arena_hoy.js';
import '../piezas/mapa-ciudad_hoy.js';
import '../piezas/mapa-costa.js';

const PURPURA = '#8e3fb0';

// Cámaras de los planos (focal 35, formato vertical). La 14 y la 23 son la misma: el mapa entero.
const CAM = {
  p14: { pos: [0, 150, 32], mira: [0, 0, -6], focal: 35 },    // isla 23-38 %, mitad del dique 55 %, orilla 80 %
  p15: { pos: [0, 72, -20], mira: [0, 0, -31], focal: 35 },   // la isla llena el ancho, arriba (21-56 %)
  p16: { pos: [0, 120, 10], mira: [0, 0, -18], focal: 35 },   // mar abierto arriba, isla 24-43 %, calma 43-70 %
  p23: { pos: [0, 150, 32], mira: [0, 0, -6], focal: 35 },
  p24: { pos: [0, 300, 70], mira: [0, 0, -10], focal: 35 },   // gran general: la península entera (isla 41 %)
};

export default {
  luz: { base: 'dia', sol: { az: 40, el: 42 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'hierba', color: '#78bf48' } },
  marcas: {
    centro: [0, 0, -10],
    isla: [0, 1.2, -40],          // centro de la isla (su suelo)
    calma: [0, 0.2, -12],         // en medio de la zona de calma, detrás de la isla
    mitad_dique: [0, 1.0, 2],     // sobre el dique, entre isla y costa (por encima de la franja de subtítulos en la cámara 14)
    costa: [0, 0.15, 46],         // la playa, donde arranca el dique
  },
  piezas: [
    // el agua
    ['mar', { en: [0, 0, -106], ancho: 520, fondo: 300, color: '#2b86d6', velocidad: 0.25 }],
    ['mapa_calma', { id: 'calma' }],
    ['mapa_barra', { id: 'barra' }],
    ['mapa_olas', { id: 'olas' }],
    // la isla, el dique y lo de hoy
    ['mapa_isla', { en: [0, 0, -40], id: 'isla', bandera: PURPURA }],
    ['mapa_dique', { en: [0, 0, 7.15], largo: 66.7, id: 'dique' }],
    ['mapa_arena_hoy', { id: 'arena_hoy' }],
    ['mapa_ciudad_hoy', { id: 'ciudad_hoy' }],
    // barcos en el mar
    ['barco', { en: [-31, 0, -6], gira: 25, escala: 0.5, vela: PURPURA, color2: '#f2c230', escudos: false }],
    ['barco', { en: [31, 0, -68], gira: -150, escala: 0.5, vela: '#f6eedb', color2: PURPURA, escudos: false }],
    ['barco', { en: [-29, 0, -74], gira: 160, escala: 0.5, vela: PURPURA, color2: '#f6eedb', escudos: false }],
    ['barca', { en: [26, 0, 14], gira: 70 }],
    ['barca', { en: [14, 0, 37.6], gira: 20 }],
    ['barca', { en: [-19, 0, 38], gira: -30 }],
    // la costa
    ['mapa_playa', { id: 'playa' }],
    ['mapa_pueblo', { en: [0, 0, 66], id: 'pueblo' }],
    ['camino', { en: [0, 0.03, 76], largo: 52, ancho: 3.4, textura: 'tierra', color: '#d9bf8a' }],
    ['roca', { dispersa: { n: 14, zona: [-90, 40, 90, 45], semilla: 4, libre: [[0, 43, 9], [14, 38, 4], [-19, 38, 4]], escala: [0.9, 1.9] }, color: '#a89c8c' }],
    ['roca', { dispersa: { n: 9, zona: [-8, 44, 8, 49], semilla: 9, libre: [[0, 46, 2.8]], escala: [0.45, 0.9] }, color: '#a8926c' }],
    ['carro', { en: [5.2, 0.15, 47.5], gira: 90, escala: 0.75 }],
    ['fardo', { en: [-4.6, 0.15, 47], n: 4 }],
    ['antorcha', { en: [2.7, 0.15, 42.5], pie: true, fuerza: 2.4, alcance: 9 }],
    ['antorcha', { en: [-2.7, 0.15, 42.5], pie: true, fuerza: 2.4, alcance: 9 }],
    // el campamento macedonio, a la izquierda de la playa
    ['tienda', { fila: { desde: [-47, 0.15, 51], hasta: [-31, 0.15, 51], n: 4 }, escala: 0.62, color2: '#8a3a2a' }],
    ['tienda', { fila: { desde: [-44, 0, 56.5], hasta: [-34, 0, 56.5], n: 3 }, escala: 0.62, color2: '#b8873a' }],
    ['hoguera', { en: [-39, 0.15, 53.8], tam: 1.1, fuerza: 3, alcance: 12 }],
    // palmeras, matorral, huertas y colinas
    ['arbol', { tipo: 'palmera', alto: 4, dispersa: { n: 20, zona: [-85, 46, 85, 53], semilla: 3, libre: [[0, 48, 7], [-39, 53, 11]], separa: 5, escala: [0.8, 1.2] } }],
    ['arbol', { tipo: 'palmera', alto: 3.6, fila: { desde: [-28.5, 0, 58], hasta: [-28.5, 0, 77], n: 4 } }],
    ['arbol', { tipo: 'palmera', alto: 3.6, fila: { desde: [28.5, 0, 59], hasta: [28.5, 0, 78], n: 4 } }],
    ['trigal', { en: [-44, 0, 88] }],
    ['trigal', { en: [-34, 0, 95], gira: 10 }],
    ['trigal', { en: [40, 0, 90], gira: -8 }],
    ['trigal', { en: [52, 0, 84], gira: 5 }],
    ['arbusto', { dispersa: { n: 26, zona: [-95, 80, 95, 112], semilla: 6, libre: [[0, 95, 4], [-39, 91, 10], [46, 87, 11]], separa: 4, escala: [0.9, 1.6] }, flores: '#ff8fb0' }],
    ['arbol', { dispersa: { n: 16, zona: [-110, 100, 110, 135], semilla: 8, libre: [[0, 110, 4]], separa: 7, escala: [0.8, 1.3] }, alto: 5 }],
    ['colina', { en: [-62, 0, 128], radio: 30, alto: 6 }],
    ['colina', { en: [58, 0, 132], radio: 34, alto: 7 }],
  ],
  montar(plato) {
    // La cámara está a 120-320 m: la niebla de los preajustes (empieza a 22-50 m) lavaría el mapa. Se aparta en cualquier
    // luz, también la que traiga cada plano.
    const aplicar = plato.aplicarLuz.bind(plato);
    plato.aplicarLuz = (luz) => { aplicar(luz); const f = plato.escena.fog; f.near = Math.max(f.near, 190); f.far = Math.max(f.far, 900); };
    // lo de hoy, oculto en reposo
    for (const id of ['arena_hoy', 'ciudad_hoy']) { const g = plato.piezas[id]; g.visible = false; plato.reposo(g, { visible: false }); }
  },
  banco: {
    centro: [0, 0, -10],
    amplitud: 120,
    figurantes: [[230, 0, 230], [234, 0, 230]],   // fuera de cuadro: aquí no actúa nadie
    camaras: [CAM.p14, CAM.p15, CAM.p16, CAM.p23, CAM.p24],
  },
};

export const camaras = CAM;

// Para el montador (en `alFotograma` de los planos 23-24):
//   const k = suave(tLocal, 0.2, 2.2);                    // 0 → 1
//   piezas.arena_hoy.visible = true; piezas.arena_hoy.scale.x = 0.05 + 0.95 * k;   // la arena crece desde el dique
//   piezas.ciudad_hoy.visible = true;                      // plano 24 (con arena_hoy a escala 1)
