// El cuarto de Nathan (Tucson, 2019), de noche con la lámpara de la mesilla encendida. Sala pequeña de 4,4 × 3,4 m, paredes
// verdes. La cama (cabecero a la izquierda, colcha de rayas) y la mesilla con el móvil tumbado van contra el muro del fondo;
// Nathan está de pie delante de la cama. Cámaras de los planos 2 y 8: desde la izquierda, mirando a la mesilla.
import '../piezas/nathan-mesilla.js';
import '../piezas/nathan-colcha.js';
import '../piezas/nathan-peluche.js';
import '../piezas/nathan-zapatillas.js';
import '../piezas/nathan-pelota.js';

export default {
  luz: { base: 'interior_calido', grado: { saturacion: 1.15, vineta: 0.2 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 4.4, fondo: 3.4, alto: 2.6, pared: '#16a889', suelo: { tipo: 'tablones', color: '#d99a55' }, techo: '#ffe9a8',
    zocalo: '#fff0c4', zocaloAlto: 0.12,
    huecos: [{ pared: 'fondo', x: 1.25, y: 1.4, ancho: 0.95, alto: 0.85 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 60, alto: 14, base: -2, luces: true, encendidas: 0.5 }],
  marcas: { nathan: [0.6, 0, -0.5], mesilla: [-0.8, 0, -1.4], movil: [-0.8, 0.56, -1.2] },
  piezas: [
    // fondo: muro del fondo (z = -1,7)
    ['cama', { en: [0.8, 0, -1.15], gira: 180, id: 'cama', ancho: 1.1, largo: 2.0, color: '#ff5a36', sabana: '#fff6dc', madera: '#7a4a22', almohadas: 1 }],
    ['nathan_colcha', { en: [0.8, 0, -1.15], gira: 180, ancho: 1.1, largo: 2.0 }],
    ['nathan_peluche', { en: [0.2, 0.575, -1.0], gira: -25, id: 'peluche' }],
    ['nathan_peluche', { en: [1.55, 0.6, -1.4], gira: 20, color: '#8a63d6', vientre: '#f2e0ff', lazo: '#ffd23f', escala: 0.75 }],
    ['nathan_mesilla', { en: [-0.8, 0, -1.4], ancho: 1.0, id: 'mesilla_obj' }],
    ['telefono', { en: [-0.8, 0.565, -1.14], gira: [18, 0, 0], id: 'movil_nathan', alto: 0.46, texto: 'GRANT', pantalla: 'texto', luz: true, acento: '#5cf2c2', fondo: '#12306e', color: '#14161e' }],
    ['lampara', { en: [-0.45, 0.565, -1.5], tipo: 'mesa', color: '#ffd23f', id: 'lampara', alcance: 4.5, fuerza: 1.5 }],
    ['libros', { en: [-1.12, 0.565, -1.5], n: 3, semilla: 4 }],
    ['cuadro', { en: [-0.75, 1.6, -1.69], ancho: 0.75, alto: 0.6, tipo: 'paisaje', marco: '#ffd23f', semilla: 3 }],
    ['cuadro', { en: [2.19, 1.2, -1.0], gira: -90, ancho: 0.6, alto: 0.5, tipo: 'abstracto', marco: '#e23b3b', semilla: 8 }],
    ['ventana', { en: [1.25, 1.4, -1.7], ancho: 0.95, alto: 0.85, cortinas: '#ff5a36' }],
    ['banderines', { en: [-1.1, 2.35, -1.66], largo: 3.0, n: 8, caida: 0.3 }],
    ['reloj_pared', { en: [-1.75, 1.9, -1.69], radio: 0.2 }],
    ['estanteria', { en: [-1.75, 0, -1.5], ancho: 0.7, alto: 1.7, baldas: 4, semilla: 5, color: '#ffd23f' }],
    // derecha: escritorio de gamer
    ['escritorio', { en: [1.87, 0, 0.3], gira: -90, ancho: 1.3, fondo: 0.6, color: '#e6c9a0', patas: '#2b2f3c' }],
    ['ordenador', { en: [1.97, 0.75, 0.3], gira: -90, ancho: 0.5, torre: false, pantalla: 'codigo', acento: '#5cf2c2' }],
    ['silla_oficina', { en: [1.15, 0, 0.45], gira: -70, color: '#e23b3b' }],
    ['cuadro', { en: [2.19, 1.55, -0.6], gira: -90, ancho: 0.8, alto: 1.0, tipo: 'retrato', marco: '#22242e', semilla: 2 }],
    ['pancarta', { en: [2.19, 1.9, 0.9], gira: -90 }],
    // suelo
    ['alfombra', { en: [-0.2, 0.015, 0.0], ancho: 2.3, largo: 2.3, redonda: true, color: '#ffd23f' }],
    ['alfombra', { en: [-0.2, 0.02, 0.0], ancho: 1.5, largo: 1.5, redonda: true, color: '#e8467c' }],
    ['nathan_zapatillas', { en: [-1.1, 0.015, 0.35], gira: 35 }],
    ['nathan_pelota', { en: [-1.5, 0.015, -0.5] }],
    ['papelera', { en: [1.7, 0, -1.55], color: '#2b7bd6' }],
    ['maceta', { en: [-1.95, 0, 0.9], alto: 0.9, semilla: 3 }],
    ['caja', { en: [-1.6, 0, -0.1], tam: [0.45, 0.35, 0.45], tipo: 'carton' }],
    ['libros', { en: [-1.6, 0.35, -0.1], n: 3, semilla: 9 }],
    ['lampara', { en: [0, 2.6, 0.2], tipo: 'techo', alto: 0.3, color: '#f2f6d0', luz: false }],
    ['alfombra', { en: [-1.25, 0.018, -0.9], ancho: 0.55, largo: 0.9, color: '#2b7bd6' }],
  ],
  banco: {
    centro: [-0.4, 0.7, -1.0], amplitud: 5,
    figurantes: [[0.6, 0, -0.5]],
    camaras: [
      // plano 2: plano medio del móvil con Nathan detrás, desde la izquierda (empuje)
      { pos: [-1.95, 0.95, 1.5], mira: [-0.1, 0.9, -0.95], focal: 28, empuje: 0.05 },
      // plano 8: detalle del móvil, Nathan desenfocado al fondo
      { pos: [-1.9, 0.85, 0.9], mira: [-0.3, 0.95, -1.0], focal: 32, foco: [-0.8, 0.6, -1.2], desenfoque: 12 },
      // general
      { pos: [0.2, 1.4, 3.2], mira: [0, 0.9, -0.8], focal: 28 },
    ],
  },
};
