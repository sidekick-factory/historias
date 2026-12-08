// Plató «filtro»: la nave-laboratorio azul de noche donde se explica el truco (planos 18, 19, 20 y 22).
// Embudo gigante en el centro (tolva INBOX encima, cascada de sobres), papelera gigante a la izquierda con la fila de
// dudosos, y la pizarra de la investigadora en el rincón de la derecha.
import '../piezas/sobre.js';
import '../piezas/filtro-embudo.js';
import '../piezas/filtro-papelera.js';
import '../piezas/filtro-pizarra.js';
import '../piezas/filtro-monton.js';

const EMB = [0, 0, -2.5];
const PIZ = [4.6, 0, -2.6], PIZ_GIRA = -25;
// un punto de la pizarra (local) al mundo
const enPizarra = ([x, y, z]) => {
  const a = (PIZ_GIRA * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [+(PIZ[0] + x * c + z * s).toFixed(2), y, +(PIZ[2] - x * s + z * c).toFixed(2)];
};

export default {
  luz: { base: 'noche', grado: { exposicion: 1.12, saturacion: 1.1 } },
  sala: {
    ancho: 18, fondo: 14, alto: 9.5,
    pared: { tipo: 'chapa', color: '#3150a6' },
    suelo: { tipo: 'baldosa', color: '#7f93c4' },
    techo: '#1d2654', zocalo: '#f2c230', zocaloAlto: 0.25,
    huecos: [-6, -2.8, 2.8, 6].map((x) => ({ pared: 'fondo', x, y: 4.4, ancho: 2.2, alto: 3.4 })),
  },
  marcas: {
    centro: [0, 0, -2],
    embudo: EMB,
    boca: [0, 5.0, -2.5],
    salida: [0, 1.2, -2.5],
    credulo: [0.6, 0, -1.7],
    cola: [-2.5, 0, -2.9],
    papelerona: [-4.0, 0, -1.5],
    pizarra: PIZ,
    investigadora: enPizarra([-1.25, 0, 0.8]),
    barra_dumb: enPizarra([0.45, 1.45, 0.05]),
    barra_smart: enPizarra([-0.45, 1.0, 0.05]),
  },
  piezas: [
    // lo grande
    ['filtro_embudo', { en: EMB, id: 'embudo' }],
    ['filtro_papelera', { en: [-4.0, 0, -1.5], id: 'papelerona' }],
    ['filtro_pizarra', { en: PIZ, gira: PIZ_GIRA, id: 'pizarra' }],
    // diana pintada bajo el embudo
    ['alfombra', { en: [0, 0.01, -2.5], redonda: true, ancho: 4.8, borde: '#f2c230', color: '#24337a', motivo: '#24337a' }],
    // ventanas altas del fondo
    ...[-6, -2.8, 2.8, 6].map((x) => ['ventana', { en: [x, 4.4, -7.125], ancho: 2.2, alto: 3.4, marco: '#d9e2f2' }]),
    // pared del fondo: pantallas del laboratorio
    ['monitor_pared', { en: [-3.4, 1.6, -7.0], ancho: 2.6, alto: 1.4, pantalla: 'grafica', acento: '#ffd23f', luz: true }],
    ['monitor_pared', { en: [3.2, 1.6, -7.0], ancho: 2.6, alto: 1.4, pantalla: 'tabla', acento: '#5cf2c2' }],
    // izquierda: correo por tirar
    ['saco', { en: [-6.6, 0, -4.4], color: '#d8b57a' }],
    ['saco', { en: [-5.9, 0, -5.3], color: '#c9a468', gira: 30 }],
    ['saco', { en: [-7.2, 0, -5.4], color: '#d8b57a', tumbado: true, gira: 70 }],
    ['caja', { en: [-7.9, 0, -6.3], tipo: 'carton', tam: 1.1 }],
    ['caja', { en: [-7.9, 1.1, -6.3], tipo: 'carton', tam: 0.9, gira: 14 }],
    ['caja', { en: [-6.7, 0, -6.4], tipo: 'carton', tam: 0.9, gira: -8 }],
    ['contenedor', { en: [-7.8, 0, -2.2], gira: 90, color: '#2fa866' }],
    ['filtro_monton', { en: [-3.7, 0, 0.3], n: 12, radio: 1.4, semilla: 2 }],
    ['filtro_monton', { en: [-5.7, 0, -1.0], n: 6, radio: 0.8, semilla: 5, pila: 2 }],
    ['filtro_monton', { en: [-1.2, 0, -4.4], n: 5, radio: 0.7, semilla: 9 }],
    ['planta', { en: [-8.2, 0, 1.2], alto: 1.5, semilla: 3 }],
    // derecha: el rincón de la investigadora
    ['rack', { fila: { desde: [6.3, 0, -6.5], hasta: [8.1, 0, -6.5], n: 3 } }],
    ['escritorio', { en: [7.6, 0, -3.9], gira: -90 }],
    ['ordenador', { en: [7.65, 0.75, -3.9], gira: -90, pantalla: 'grafica', luz: true }],
    ['silla_oficina', { en: [6.8, 0, -3.8], gira: -90, color: '#e8833a' }],
    ['archivador', { en: [8.6, 0, -1.4], gira: -90 }],
    ['archivador', { en: [8.6, 0, -0.8], gira: -90, color: '#e2b34a' }],
    ['planta', { en: [6.1, 0, -5.2], alto: 1.3, semilla: 5 }],
    ['papelera', { en: [6.4, 0, -2.1] }],
    ['lampara', { en: [6.3, 0, -1.3], tipo: 'pie', colorLuz: '#ffe2a8', fuerza: 1.8, alcance: 5, color: '#e8833a' }],
    ['libros', { en: [7.6, 0.75, -4.5], n: 4 }],
    ['mesa_simple', { en: [5.3, 0, 0.3], gira: -70, ancho: 1.2 }],
    ['portatil', { en: [5.3, 0.75, 0.3], gira: -70, pantalla: 'grafica', acento: '#ffd23f' }],
    ['jarra', { en: [5.2, 0.75, 0.75], tipo: 'copa', color: '#f2c230' }],
    ['filtro_monton', { en: [3.9, 0, -0.6], n: 6, radio: 0.7, semilla: 21 }],
    ['filtro_monton', { en: [-6.0, 0, -2.7], n: 9, radio: 1.0, semilla: 31, pila: 2 }],
    ['saco', { en: [-5.6, 0, -4.0], color: '#c9a468', tumbado: true, gira: 20 }],
    ['caja', { en: [2.5, 0, 0.9], tipo: 'carton', tam: 0.6, gira: -12 }],
    ['planta', { en: [2.3, 0, -4.8], alto: 1.4, semilla: 8 }],
    // techo: campanas de nave
    ['lampara', { en: [-4.2, 9.5, -2.2], tipo: 'techo', alto: 3, color: '#2e3a66', colorLuz: '#d3e4ff', fuerza: 2.2, alcance: 11 }],
    ['lampara', { en: [4.2, 9.5, -2.2], tipo: 'techo', alto: 3, color: '#2e3a66', colorLuz: '#d3e4ff', fuerza: 2.2, alcance: 11 }],
    ['lampara', { en: [0, 9.5, -5.6], tipo: 'techo', alto: 2.6, color: '#2e3a66', colorLuz: '#d3e4ff', fuerza: 1.8, alcance: 10 }],
    // primer término
    ['caja', { en: [2.9, 0, 2.6], tipo: 'carton', tam: 0.7, gira: 20 }],
    ['filtro_monton', { en: [1.6, 0, 2.2], n: 5, radio: 0.7, semilla: 12 }],
    ['saco', { en: [-1.8, 0, 3.0], color: '#d8b57a', gira: -15 }],
  ],
  multitudes: {
    dudosos: {
      tipo: 'fila', en: [-2.5, 0, -2.9], hasta: [-2.0, 0, -6.6], n: 7, mira: 'der', accion: 'marcha', variantes: 6, semilla: 4,
      base: { ropa: { color: '#e8833a' }, pelo: 'corto', variantes: { colores: ['#e8833a', '#3fae6a', '#d9534f', '#f2c230', '#2fb8a0', '#f07c9a'], sombreros: [null, null, 'gorra', 'boina'], pelos: ['corto', 'rizado', 'coleta', 'calvo', 'tupe'] } },
      estado: { objeto: 'telefono', pose: 'sostener', expresion: 'sospecha' },
    },
  },
  banco: {
    centro: [0, 0, -2.5], amplitud: 11,
    figurantes: [[0.6, 0, -1.7], enPizarra([-1.25, 0, 0.8])],
    camaras: [
      // 18: general del embudo (tolva, cascada y boca arriba)
      { a: [0, 4.6, -2.5], alto: 11, apunta: 0.5, lado: 0, altura: 6, focal: 30 },
      // 19: conjunto lateral de la fila y la papelera
      { pos: [-8.2, 1.9, -3.4], mira: [-2.6, 1.5, -2.3], focal: 21 },
      // 20: detalle de la salida del embudo
      { pos: [-0.5, 0.9, 0.0], mira: [0, 1.15, -2.5], focal: 40 },
      // 20: medio del crédulo
      { a: 'figurante1', plano: 'medio', lado: -12, focal: 45 },
      // 22: medio de la investigadora con la pizarra
      { pos: [3.7, 1.25, 1.9], mira: [4.05, 1.45, -2.5], focal: 30 },
    ],
  },
};
