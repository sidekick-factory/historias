// Plató «bodega»: bodega de madera de un bergantín, de noche. Luna fría desde la izquierda-delante y una lámpara cálida
// colgada a la derecha. El centro (x −1.5..1.5, z −1..1.6) queda despejado para el bloque / el montón; el calor viene
// por la izquierda, la cobija y Tudor están a la derecha.
//
// Marcas:  centro [0,0,0] · bloque [0,0,0] · monton [0,0,0] · calor [-3,1,0.3] · tudor [1.4,0,1.2]
//          cobija [2.45,0,1.3] · tudor_cobija [2.45,0,1.1] · escotilla [-2,3.2,-3.3]
// Ids:     bloque (hielo tam 1)  monton (aserrín con un bloque asomando; OCULTO de entrada: el plano 19/20 lo muestra y
//          oculta `bloque` si quiere)  calor (partes.onda0..2)  cobija (a la derecha; Tudor se pone en `tudor_cobija`)
//          lampara_pie, escalera, mastil, charco_fusion
import '../piezas/hielo.js';
import '../piezas/bodega-viga.js';
import '../piezas/bodega-mastil.js';
import '../piezas/bodega-escotilla.js';
import '../piezas/bodega-soga.js';

export default {
  luz: {
    base: 'noche',
    sol: { az: -48, el: 50, fuerza: 1.3 },
    ambiente: { cielo: [0.24, 0.28, 0.6], suelo: [0.2, 0.16, 0.36] },
    puntuales: 1.15,
    grado: { exposicion: 1.12, saturacion: 1.25, contraste: 1.1, vineta: 0.24 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 10, fondo: 9, alto: 3.5,
    pared: { tipo: 'tablones', color: '#6a3f62', metros: 1.5, semilla: 2 },
    suelo: { tipo: 'tablones', color: '#7a4630', vertical: false, metros: 1.8, semilla: 6 },
    zocalo: '#3a2040', zocaloAlto: 0.35,
    sombra: true,
    huecos: [{ pared: 'fondo', x: 2.0, y: 1.5, ancho: 0.9, alto: 0.9 }],
  },
  marcas: {
    centro: [0, 0, 0],
    bloque: [0, 0, 0],
    monton: [0, 0, 0],
    calor: [-3, 1, 0.3],
    tudor: [1.4, 0, 1.2],
    cobija: [2.45, 0, 1.3],
    tudor_cobija: [2.45, 0, 1.1],
    escotilla: [-2, 3.2, -3.3],
  },
  piezas: [
    // ---- lo de la historia (centro despejado)
    ['hielo', { en: [0, 0, 0], tam: 1, id: 'bloque' }],
    ['aserrin', { en: [0, 0, 0], radio: 1.4, alto: 1.1, hielo: 1, id: 'monton' }],
    ['calor', { en: [-3, 1, 0.3], id: 'calor' }],
    ['cobija', { en: [2.45, 0, 1.3], alto: 1.35, radio: 0.62, id: 'cobija' }],

    // ---- estructura: cuadernas, vigas y cubierta con escotilla
    ['bodega-viga', { fila: { desde: [-4.82, 0, -3.8], hasta: [-4.82, 0, 3.8], n: 5 }, largo: 3.4, vertical: true, rodilla: 1 }],
    ['bodega-viga', { fila: { desde: [4.82, 0, -3.8], hasta: [4.82, 0, 3.8], n: 5 }, largo: 3.4, vertical: true, rodilla: -1 }],
    ['bodega-viga', { fila: { desde: [0, 3.0, -0.6], hasta: [0, 3.0, 3.4], n: 3 }, largo: 9.8, grosor: 0.32 }],
    ['bodega-escotilla', { en: [0, 0, -3.3], ancho: 10, fondo: 2.4, hueco: 1.6, hx: -2, hz: 0, y: 3.2 }],
    ['bodega-viga', { fila: { desde: [0, 2.96, -4.3], hasta: [0, 2.96, -2.6], n: 2 }, largo: 9.8, grosor: 0.26 }],

    // ---- el palo mayor, el ventanuco y la escalera a la escotilla
    ['bodega-mastil', { en: [-0.9, 0, -3.7], alto: 3.2, id: 'mastil' }],
    ['ventana', { en: [2.0, 1.5, -4.62], ancho: 0.9, alto: 0.9, marco: '#d9a35a' }],
    ['escalera_mano', { en: [-2.7, 0, -2.0], alto: 3.3, gira: 0, id: 'escalera' }],

    // ---- luces cálidas
    ['lampara', { en: [0.9, 3.0, -0.6], tipo: 'techo', alto: 1.0, color: '#e0902f', colorLuz: '#ffb35c', fuerza: 2.6, alcance: 9 }],
    ['barril', { en: [3.9, 0, -3.0], alto: 1, id: 'barril_lampara' }],
    ['lampara', { en: [3.9, 1.0, -3.0], tipo: 'mesa', color: '#e0902f', colorLuz: '#ffb35c', fuerza: 1.4, alcance: 5, id: 'lampara_pie' }],

    // ---- fondo: barriles, fardos, cajas, estante
    ['barril', { fila: { desde: [-4.3, 0, -3.8], hasta: [-2.0, 0, -4.05], n: 4 }, color: '#a9703c' }],
    ['barril', { en: [-3.7, 1.0, -3.85], color: '#8d5a2e' }],
    ['barril', { en: [-4.3, 0, -2.7], color: '#b57a40' }],
    ['barril', { en: [-4.3, 0, -1.9], color: '#a9703c' }],
    ['fardo', { en: [2.7, 0, -3.9], n: 4, escala: 1.25 }],
    ['fardo', { en: [-1.9, 0, -4.1], n: 3, color: '#c9a575' }],
    ['caja', { en: [4.3, 0, -1.6], tam: 0.9, gira: 8 }],
    ['caja', { en: [4.35, 0.9, -1.6], tam: 0.75, gira: -6, tipo: 'carton' }],
    ['caja', { en: [4.0, 0, -0.6], tam: [0.8, 0.6, 0.8], gira: -4 }],
    ['saco', { en: [4.5, 0, -2.5], tumbado: true, gira: 50 }],
    ['saco', { en: [3.5, 0, -2.2], gira: 20 }],
    ['estante', { en: [-1.3, 1.5, -4.48], ancho: 1.6 }],
    ['jarra', { en: [-1.0, 1.52, -4.3], tipo: 'jarra', color: '#c9683f' }],
    ['bodega-soga', { en: [-0.2, 3.0, -2.2], colgante: true, alto: 1.2 }],

    // ---- primer término (fuera del centro)
    ['barril', { en: [-4.3, 0, 2.7], color: '#9a6535' }],
    ['caja', { en: [-3.5, 0, 3.2], tam: 0.8, gira: 14 }],
    ['bodega-soga', { en: [-3.2, 0, 2.0], radio: 0.4 }],
    ['fardo', { en: [4.0, 0, 3.1], n: 3, escala: 1.1 }],
    ['saco', { en: [3.2, 0, 3.5], gira: -25 }],
    ['cubo', { en: [3.3, 0, 2.2], agua: null, color: '#b0793d' }],
    ['bodega-soga', { en: [3.0, 3.0, 1.6], colgante: true, alto: 1.5 }],
    ['bodega-soga', { en: [-3.0, 3.0, 1.6], colgante: true, alto: 1.4 }],

    // ---- suelo: agua de deshielo y tablas sueltas
    ['charco', { en: [-2.0, 0.02, 1.9], ancho: 1.8, fondo: 1.0, color: '#5fb8ff' }],
    ['charco', { en: [-0.5, 0.02, 3.0], ancho: 0.9, fondo: 0.6, color: '#5fb8ff', id: 'charco_fusion' }],
  ],
  montar(plato) {
    // el montón de aserrín sale de entrada oculto (comparte sitio con el bloque); los planos 19 y 20 lo muestran
    plato.piezas.monton.visible = false;
  },
  banco: {
    centro: [0, 1.1, 0], amplitud: 9,
    figurantes: [[1.4, 0, 1.2], [2.45, 0, 1.1]],
    camaras: [
      { a: 'bloque', alto: 2.6, altura: 6, focal: 40 },
      { a: [1.4, 1.1, 1.2], alto: 2.6, focal: 40 },
      { a: [0, 0.9, 0], alto: 3.2, altura: 8, focal: 40 },
      { a: [0, 1.4, 0], plano: 'general', focal: 28 },
      { a: [-1.6, 1.0, 0.3], alto: 3.8, focal: 40 },
    ],
  },
};
