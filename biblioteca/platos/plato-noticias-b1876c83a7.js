// El estudio de un informativo de televisión de los 90 (Nueva York, EE. UU., 1994): decorado azul y violeta con neón, videopared con «PENTIUM BUG», mesa de presentadora y focos.
//
// MARCAS:  pres [0,0,-1.8]  (donde está la presentadora, tras la mesa)   ·   tv [0,1.8,-3.2]  (centro de la pantalla grande)
//          mesa [0,0.78,-1.25] (tablero)  ·  camara1 [-2.4,0,0.3]  ·  camara2 [2.7,0,-0.4]
// IDS:     tv (noticias_pantalla, sin partes: se encuadra con a:'tv')  ·  mesa (noticias_mesa)  ·  pc (ordenador de la mesa)
//          cam1, cam2 (noticias_camara)  ·  neonNews (cartel NEWS)  ·  foco1..foco4 (noticias_foco; partes.cuerpo: rotation.x los orienta)  ·  fondo (noticias_fondo)
// LUZ:     interior_frio (la del plano 11). Sala 10 × 7,4 × 4,2: la cámara mira desde +Z.
import '../piezas/noticias-pantalla.js';
import '../piezas/noticias-mesa.js';
import '../piezas/noticias-foco.js';
import '../piezas/noticias-camara.js';
import '../piezas/noticias-fondo.js';

export default {
  luz: 'interior_frio',
  sala: { ancho: 10, fondo: 7.4, alto: 4.2, pared: '#18207e', suelo: { tipo: 'baldosa', color: '#3a3f9a' }, techo: '#0b0f3a', zocalo: '#ff2fa8', zocaloAlto: 0.08 },
  marcas: {
    pres: [0, 0, -1.8],
    tv: [0, 1.8, -3.2],
    mesa: [0, 0.78, -1.25],
    camara1: [-2.4, 0, 0.3],
    camara2: [2.7, 0, -0.4],
  },
  piezas: [
    // fondo y videopared
    ['noticias_fondo', { en: [0, 0, -3.69], id: 'fondo' }],
    ['noticias_pantalla', { en: [0, 1.8, -3.2], id: 'tv' }],
    ['cartel', { tipo: 'pared', texto: 'NOTICIAS', ancho: 1.5, altoCartel: 0.5, fondo: '#e0143a', colorTexto: '#ffffff', en: [-3.0, 2.85, -3.46], id: 'neonNews' }],
    ['cartel', { tipo: 'pared', texto: 'AL AIRE', ancho: 1.2, altoCartel: 0.4, fondo: '#ff2f4f', colorTexto: '#fff6a8', en: [3.0, 2.85, -3.46] }],
    ['monitor_pared', { en: [-3.1, 1.15, -3.5], ancho: 1.3, alto: 0.73, pantalla: 'grafica', acento: '#27e0ff', fondo: '#0c1666', sube: false, luz: false }],
    ['monitor_pared', { en: [3.1, 1.15, -3.5], ancho: 1.3, alto: 0.73, pantalla: 'texto', texto: 'EN VIVO 18:00', acento: '#ffd23f', fondo: '#1a0c5e', luz: false }],
    // la mesa y lo que lleva
    ['alfombra', { en: [0, 0.015, -1.4], ancho: 4.6, largo: 4.6, redonda: true, color: '#2c27c4', borde: '#27e0ff', motivo: '#4a35d6' }],
    ['noticias_mesa', { en: [0, 0, -1.25], id: 'mesa' }],
    ['ordenador', { en: [0.85, 0.84, -1.3], gira: -22, id: 'pc', pantalla: 'codigo', texto: 'FALLA DEL PENTIUM', acento: '#9dffcf', ancho: 0.42, torre: false, luz: true, fuerza: 0.9, alcance: 3 }],
    // focos y barra de luces
    ['caja', { tam: [7.4, 0.1, 0.1], en: [0, 3.55, -1.9], color: '#20222c', tipo: 'madera' }],
    ['caja', { tam: [7.4, 0.1, 0.1], en: [0, 3.95, -1.9], color: '#20222c', tipo: 'madera' }],
    ['noticias_foco', { en: [-2.6, 3.5, -1.9], id: 'foco1', luz: true, color: '#ffd9a0', fuerza: 1.6, gira: 0 }],
    ['noticias_foco', { en: [-0.9, 3.5, -1.9], id: 'foco2', color: '#fff0d6' }],
    ['noticias_foco', { en: [0.9, 3.5, -1.9], id: 'foco3', color: '#fff0d6' }],
    ['noticias_foco', { en: [2.6, 3.5, -1.9], id: 'foco4', luz: true, color: '#ffd9a0', fuerza: 1.4 }],
    ['noticias_foco', { en: [-1.7, 3.9, -1.9], color: '#ff9bd0' }],
    ['noticias_foco', { en: [1.7, 3.9, -1.9], color: '#9be8ff' }],
    // lámparas de pie cálidas
    ['lampara', { tipo: 'pie', en: [-3.5, 0, -2.4], color: '#ffb347', fuerza: 1.6, alcance: 7, alto: 1.9 }],
    ['lampara', { tipo: 'pie', en: [3.5, 0, -2.4], color: '#ffb347', fuerza: 1.6, alcance: 7, alto: 1.9 }],
    // cámaras de televisión
    ['noticias_camara', { en: [-2.4, 0, 0.3], gira: 22, id: 'cam1' }],
    ['noticias_camara', { en: [2.7, 0, -0.4], gira: -28, id: 'cam2' }],
    // atrezo de estudio
    ['caja', { tam: [0.9, 0.55, 0.6], en: [-4.0, 0, -1.0], tipo: 'madera', color: '#2a2e45' }],
    ['caja', { tam: [0.7, 0.45, 0.5], en: [-3.95, 0.55, -1.0], gira: 14, tipo: 'madera', color: '#2a2e45' }],
    ['rack', { en: [4.2, 0, -2.9], luz: false, unidades: 9 }],
    ['mesa_simple', { en: [3.9, 0, -1.4], ancho: 0.7, fondo: 0.7, redonda: true, color: '#b84fd8', alto: 0.55 }],
    ['jarron', { en: [3.9, 0.55, -1.4], alto: 0.4, color: '#ff2fa8', franja: '#ffd23f' }],
    ['planta', { en: [-4.3, 0, -3.0], alto: 1.4, semilla: 2 }],
    ['planta', { en: [4.4, 0, -3.1], alto: 1.2, semilla: 5 }],
    ['reloj_pared', { en: [-4.99, 2.7, -1.6], gira: 90, hora: 6, anda: false, radio: 0.28 }],
    ['reloj_pared', { en: [-4.99, 2.7, -2.5], gira: 90, hora: 11, anda: false, radio: 0.28 }],
    ['reloj_pared', { en: [4.99, 2.7, -1.6], gira: -90, hora: 3, anda: false, radio: 0.28 }],
    ['cartel', { tipo: 'pared', texto: 'N.Y.  LONDRES  TOKIO', ancho: 1.6, altoCartel: 0.2, fondo: '#12163f', colorTexto: '#27e0ff', en: [-4.985, 3.2, -2.05], gira: 90 }],
  ],
  banco: {
    centro: [0, 1.4, -2.4],
    amplitud: 9,
    figurantes: [[0, 0, -1.8], [-1.5, 0, -0.6]],
    camaras: [
      { a: 'pres', plano: 'medio', lado: 14 },                       // plano 11
      { a: 'pres', plano: 'conjunto', lado: 0, altura: 6 },
      { a: 'pres', plano: 'medio', lado: -14 },
      { a: [0, 1.4, -2.2], alto: 8, lado: 24, altura: 2 },
    ],
  },
};
