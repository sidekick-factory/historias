// sala-guerra — la sala de guerra del Almirantazgo (Londres, Inglaterra, 1943)
// Cuartel de guerra británico: mesa-mapa del Mediterráneo con Sicilia en rojo, retrato tachado, ventana por donde entra el amanecer.
import '../piezas/salaguerra-mesamapa.js';
import '../piezas/salaguerra-marcador.js';
import '../piezas/salaguerra-sombrero.js';
import '../piezas/salaguerra-retrato.js';
import '../piezas/salaguerra-cana.js';
import '../piezas/salaguerra-telegrama.js';
import '../piezas/salaguerra-vigas.js';
import '../piezas/salaguerra-luzventana.js';

// punto sobre el tablero inclinado 14° de la mesa-mapa (x, z locales del tablero; alt = metros sobre la superficie)
const TH = (14 * Math.PI) / 180;
const enMapa = (x, z, alt = 0.02) => [x, +(0.92 + alt * Math.cos(TH) - z * Math.sin(TH)).toFixed(3), +(-1.5 + alt * Math.sin(TH) + z * Math.cos(TH)).toFixed(3)];
const FONDO = -3.5;     // cara interior de la pared del fondo
const VENT = 1.85;       // x de la ventana

export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.6, grosor: 0.25, sombra: true,
    pared: '#d4ad52', suelo: { tipo: 'tablones', color: '#8a5a36' }, techo: '#e3cf9c', zocalo: '#5b3420', zocaloAlto: 1.0,
    huecos: [{ pared: 'fondo', x: VENT, y: 0.65, ancho: 1.5, alto: 1.7 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 60, alto: 8, base: -1, color: '#6d5f86', color2: '#8c6f8d', bruma: 0.25, luces: true, encendidas: 0.15 },
  ],
  marcas: {
    mapa: [0, 0.9, -1.5],
    general: [-1.3, 0, 0.5],
    agente: [1.3, 0, 0.5],
    churchill: [0.4, 0, -0.2],
    ventana: [VENT, 1.5, FONDO],
  },
  piezas: [
    // --- lo grande ---
    ['alfombra', { en: [0, 0.012, 0.5], ancho: 5.4, largo: 6.0, color: '#2f6b4a', borde: '#e0b640', motivo: '#214c35' }],
    ['salaguerra_mesamapa', { en: [0, 0, -1.5], id: 'mapa' }],
    ['salaguerra_marcador', { en: [0.152, 0.855, -1.214], id: 'sicilia' }],
    ['salaguerra_sombrero', { en: [0.152, 0.9, -1.2], gira: [14, 0, 0], id: 'sombrero' }],
    ['salaguerra_telegrama', { en: enMapa(1.2, 0.5), gira: [14, -12, 0], tumbado: true, id: 'telegrama' }],
    // --- pared del fondo ---
    ['ventana', { en: [VENT, 0.65, FONDO - 0.125], ancho: 1.5, alto: 1.7, marco: '#f3efe6', cortinas: '#8e2a3a' }],
    ['salaguerra_retrato', { en: [-1.5, 2.45, FONDO + 0.01], id: 'cuadro_hitler' }],
    ['salaguerra_cana', { en: [0, 0, FONDO + 0.01], id: 'cana' }],
    ['cuadro', { en: [-0.1, 2.0, FONDO + 0.01], ancho: 1.2, alto: 0.85, tipo: 'mapa', marco: '#5b3420', semilla: 3 }],
    ['reloj_pared', { en: [3.5, 2.9, FONDO + 0.01], radio: 0.32 }],
    ['pizarra', { en: [-2.85, 0, -3.05], pie: true, ancho: 1.7, alto: 1.1, texto: 'HUSKY ?' }],
    ['estanteria', { en: [-3.9, 0, -3.3], ancho: 1.0, alto: 2.3, semilla: 4 }],
    ['estanteria', { en: [3.55, 0, -3.3], ancho: 1.0, alto: 2.3, semilla: 9 }],
    ['estante', { en: [-3.9, 2.55, FONDO + 0.01], ancho: 1.2, semilla: 2 }],
    ['archivador', { en: [-3.3, 0, -3.25], color: '#7e8f6a' }],
    ['lampara', { en: [-1.9, 0, -3.1], tipo: 'pie', color: '#c0392b', luz: false }],
    ['salaguerra_vigas', { en: [0, 3.6, 0] }],
    ['salaguerra_luzventana', { en: [VENT, 1.7, FONDO + 0.5] }],
    // --- luces de techo ---
    ['lampara', { en: [-0.45, 3.6, -1.5], tipo: 'techo', alto: 1.0, color: '#2f7d5b', fuerza: 1.5, alcance: 7 }],
    ['lampara', { en: [2.0, 3.6, -1.6], tipo: 'techo', alto: 1.0, color: '#2f7d5b', fuerza: 1.5, alcance: 7 }],
    ['lampara', { en: [-0.2, 3.6, 1.4], tipo: 'techo', alto: 0.55, color: '#2f7d5b', luz: false }],
    // --- mediano: alrededor de la mesa ---
    ['silla', { en: [-2.35, 0, -1.5], gira: 90, color: '#7b3a22', cojin: '#2f6b4a' }],
    ['silla', { en: [2.35, 0, -1.5], gira: -90, color: '#7b3a22', cojin: '#2f6b4a' }],
    ['silla', { en: [-2.1, 0, -2.4], gira: 60, color: '#7b3a22' }],
    ['mesa_simple', { en: [-2.9, 0, -0.5], gira: 90, ancho: 1.3, fondo: 0.7, color: '#6b3d21' }],
    ['telefono', { en: [-2.9, 0.75, -0.3], tumbado: true, alto: 0.3, color: '#22242e', pantalla: 'texto', texto: '☎' }],
    ['lampara', { en: [-2.9, 0.75, -0.8], tipo: 'mesa', color: '#2f7d5b', luz: false }],
    ['libros', { en: [-2.85, 0.75, -0.55], n: 4, semilla: 5 }],
    ['papelera', { en: [2.2, 0, -0.35] }],
    ['caja', { en: [3.0, 0, -2.4], tam: 0.7, tipo: 'madera' }],
    ['caja', { en: [3.0, 0.7, -2.4], tam: 0.5, tipo: 'carton', gira: 20 }],
    ['libros', { en: [2.6, 0, -2.9], n: 5, semilla: 8 }],
    // --- primer término y marcos ---
    ['silla', { en: [-1.95, 0, 2.7], gira: 180, color: '#7b3a22', cojin: '#2f6b4a' }],
    ['silla', { en: [2.0, 0, 2.5], gira: 165, color: '#7b3a22', cojin: '#2f6b4a' }],
    ['planta', { en: [-2.3, 0, 1.3], alto: 1.25, semilla: 3 }],
    ['planta', { en: [2.4, 0, 1.1], alto: 1.1, semilla: 6 }],
    ['maceta', { en: [3.3, 0, -0.5], alto: 1.2, tipo: 'hojas' }],
    ['cartel', { en: [3.0, 1.9, 0.0], tipo: 'pared', gira: -90, texto: 'SALA DE GUERRA', ancho: 0.9, altoCartel: 0.3, fondo: '#a9372b' }],
    // --- paredes laterales ---
    ['pizarra', { en: [-4.49, 0.8, -1.5], pie: false, gira: 90, ancho: 1.8, alto: 1.1, texto: 'TÚNEZ - SICILIA' }],
    ['cuadro', { en: [-4.49, 2.2, 0.6], gira: 90, tipo: 'paisaje', marco: '#5b3420', semilla: 2 }],
    ['pizarra', { en: [4.49, 0.8, -1.2], pie: false, gira: -90, ancho: 1.8, alto: 1.1, semilla: 4 }],
    ['cuadro', { en: [4.49, 2.2, 0.8], gira: -90, tipo: 'mapa', marco: '#5b3420', semilla: 7 }],
  ],
  montar(plato) {
    const s = plato.piezas.sombrero;   // el sombrero del agente: oculto hasta que el plano 4 lo posa sobre Sicilia
    if (s) s.visible = false;
  },
  multitudes: {},
  banco: {
    centro: [0, 1.2, -1],
    amplitud: 6,
    figurantes: [[-1.3, 0, 0.5], [1.3, 0, 0.5]],
    camaras: [
      // plano 3: conjunto, general a la izquierda y agente a la derecha delante del mapa
      { pos: [0.2, 2.2, 6.3], mira: [0, 1.15, 0], focal: 35 },
      // plano 3 (ráfaga al mapa, p25)
      { pos: [0.3, 2.3, 2.3], mira: [0.15, 0.9, -1.3], focal: 35 },
      // plano 4: medio del agente (bufanda), con la ventana detrás
      { a: 'figurante2', plano: 'medio', lado: -8, focal: 40 },
      // plano 4: giro seco al cuadro de Hitler
      { pos: [-0.6, 2.0, 2.2], mira: [-1.5, 2.3, -3.5], focal: 45 },
      // plano 10: medio del general desde abajo
      { a: 'figurante1', plano: 'medio', altura: -8, lado: 8, focal: 40 },
      // plano 22: medio de Churchill (marca) con la caña detrás y la ventana
      { a: [0.4, 1.0, -0.2], alto: 2.5, apunta: 0.75, lado: -6, focal: 40 },
      // plano 22: ráfaga a su primer plano
      { a: [0.4, 1.0, -0.2], alto: 1.4, apunta: 0.85, focal: 55 },
      // plano 22: americano de Churchill y el agente con la ventana al fondo
      { a: [0.85, 1.0, 0.1], alto: 3.0, apunta: 0.7, lado: -4, focal: 35 },
      // plano 11: primer plano del agente
      { a: 'figurante2', plano: 'primer', focal: 50 },
    ],
  },
};
