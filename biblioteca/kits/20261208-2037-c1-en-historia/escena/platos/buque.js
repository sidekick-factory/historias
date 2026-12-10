// Plató «buque»: sala de radio del buque insignia japonés, de noche. Sala de acero de 7 × 5,5 × 2,8 m con luz azul violeta,
// pilotos de colores en el rack, dos ojos de buey, bandera del sol naciente, mesa con radio y manipulador, mapa del Pacífico,
// escotilla con rueda; fuera, la antena alta (id antena_buque) sobre la cubierta y el mar nocturno.
import '../piezas/buque-ojo-buey.js';
import '../piezas/buque-bandera-sol.js';
import '../piezas/buque-radio.js';
import '../piezas/buque-mesa.js';
import '../piezas/buque-antena.js';
import '../piezas/buque-cubierta.js';
import '../piezas/buque-estructura.js';
import '../piezas/buque-escotilla.js';
import { tex } from '../motor/src/motor.js';

const R = 0.42, LADO = R * 1.36;                    // ojo de buey y su hueco cuadrado
const ZF = -2.75;                                  // cara interior de la pared del fondo
const pared = { tipo: 'chapa', color: '#7384a8', metros: 1.4, paneles: 2 };

export default {
  luz: {
    base: 'noche',
    sol: { az: 28, el: 52, color: [0.52, 0.5, 1.0], fuerza: 0.7 },
    ambiente: { cielo: [0.2, 0.22, 0.54], suelo: [0.2, 0.12, 0.38] },
    tarjeta: { dir: 0.7, amb: 2.8 },
    grado: { exposicion: 1.12, saturacion: 1.25, contraste: 1.08, vineta: 0.3, resplandor: 1.0 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 7, fondo: 5.5, alto: 2.8,
    pared: pared,
    suelo: { tipo: 'chapa', color: '#3d4766', metros: 1.2, paneles: 3, junta: '#1f2740' },
    techo: { tipo: 'chapa', color: '#47547a', metros: 1.5 },
    zocalo: '#2a3350', zocaloAlto: 0.28,
    huecos: [
      { pared: 'fondo', x: -1.25, y: 1.7, ancho: LADO, alto: LADO },
      { pared: 'fondo', x: -0.3, y: 1.7, ancho: LADO, alto: LADO },
    ],
  },
  suelo: false,
  fondos: [],
  marcas: {
    japones: [0, 0, 0.6],
    rack: [2.0, 0, -2.2],
    antena: [0.2, 4, -3.4],
    radio: [-0.65, 0.8, -1.05],
    mesa: [-0.55, 0, -0.85],
    mapa: [-2.65, 1.65, ZF],
    centro: [0, 0, 0],
  },
  piezas: [
    // exterior: casco y cubierta, mar, antena
    ['buque_cubierta', { en: [0, 0, 0], id: 'cubierta' }],
    ['mar', { en: [0, -5, -80], ancho: 500, fondo: 300, color: '#143a9a', velocidad: 0.5 }],
    ['buque_antena', { en: [0.2, 0, -3.4], id: 'antena_buque' }],
    // estructura de la sala
    ['buque_estructura', { en: [0, 0, 0] }],
    // pared del fondo, de izquierda a derecha: mapa, ojos de buey, bandera, racks
    ['cuadro', { en: [-2.65, 1.65, ZF + 0.01], ancho: 1.3, alto: 0.95, tipo: 'mapa', marco: '#d9b45a', semilla: 4, id: 'mapa' }],
    ['buque_ojo_buey', { en: [-1.25, 1.7 + LADO / 2, ZF + 0.0], radio: R, id: 'ojo1' }],
    ['buque_ojo_buey', { en: [-0.3, 1.7 + LADO / 2, ZF + 0.0], radio: R, id: 'ojo2' }],
    ['buque_bandera_sol', { en: [0.9, 1.7, ZF + 0.03], ancho: 1.3, alto: 0.9, id: 'bandera' }],
    ['rack', { en: [2.0, 0, -2.2], id: 'rack', luz: true, colorLuz: '#3dffb0', color2: '#ffb02e', fuerza: 1.5, semilla: 3 }],
    ['rack', { en: [2.62, 0, -2.2], colorLuz: '#ff4a4a', color2: '#4db8ff', semilla: 9 }],
    ['rack', { en: [3.2, 0, -2.3], ancho: 0.5, alto: 1.6, colorLuz: '#ffb02e', color2: '#3dffb0', semilla: 6 }],
    ['reloj_pared', { en: [3.49, 2.1, -1.2], gira: -90, radio: 0.26, hora: 3.0, anda: true }],
    // mesa, radio, papeles
    ['buque_mesa', { en: [-0.55, 0, -0.85], id: 'mesa' }],
    ['buque_radio', { en: [-0.65, 0.8, -1.05], id: 'radio_buque', transmite: false }],
    ['lampara_flexo', { en: [0.3, 0.8, -1.15], gira: -20, color: '#2e8a5f', colorLuz: '#ffc27a', fuerza: 1.6, alcance: 3.6 }],
    ['silla', { en: [-1.95, 0, -0.5], gira: 78, color: '#5a6a8f' }],
    ['taburete', { en: [1.2, 0, -1.3], color: '#5a6a8f' }],
    // lado izquierdo: escotilla, extintor, archivador
    ['buque_escotilla', { en: [-3.49, 0, -1.0], gira: 90, id: 'escotilla' }],
    ['archivador', { en: [-3.2, 0, 0.55], gira: 90, color: '#6e7fa6' }],
    ['papelera', { en: [-2.9, 0, 1.4], color: '#4a5878' }],
    ['caja', { en: [-3.0, 0, 2.15], tam: [0.7, 0.5, 0.6], tipo: 'madera', color: '#8a6a3f' }],
    // techo
    ['lampara', { en: [-0.2, 2.8, 0.3], tipo: 'techo', alto: 0.35, color: '#3a4768', colorLuz: '#9ab4ff', fuerza: 1.1, alcance: 6 }],
    // lado derecho
    ['cuadro', { en: [3.49, 1.5, 0.6], gira: -90, ancho: 0.8, alto: 0.6, tipo: 'retrato', marco: '#c9962f', semilla: 2 }],
    ['caja', { en: [3.0, 0, 1.5], tam: [0.6, 0.4, 0.5], tipo: 'carton', color: '#b99a6a', gira: 20 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.2, 0], amplitud: 8,
    figurantes: [[0, 0, 0.6], [2.0, 0, -0.9]],
    camaras: [
      { a: 'japones', plano: 'medio', lado: -10, focal: 35 },
      { a: 'rack', plano: 'medio', lado: -10, focal: 35 },
      { a: 'antena', plano: 'general', altura: -6, focal: 30 },
      { a: [0.2, 4, -3.4], plano: 'general', lado: 40, altura: 4, focal: 28 },
      { a: [0, 1.2, -0.3], alto: 6.2, lado: 32, altura: 6, focal: 30 },
    ],
  },
};
