// oficina: la oficina de Parker, despacho de aspecto notarial (Nueva York, EE. UU., 1900)
import { tex } from '../motor/src/motor.js';
import '../piezas/oficina-escritura.js';
import '../piezas/oficina-sello.js';
import '../piezas/oficina-persiana.js';
import '../piezas/oficina-rotulo.js';
import '../piezas/oficina-rayo.js';

// la escritura se apoya en el escritorio, inclinada hacia la cámara
const ESC = { x: -0.15, z: -0.62, y: 0.76, ancho: 0.95, inc: 25 };
const H = ESC.ancho * 0.6875, rad = (ESC.inc * Math.PI) / 180;
const centroHoja = [ESC.x, ESC.y + 0.012 + (H / 2) * Math.sin(rad), ESC.z];
// punto sobre la hoja: u a la derecha, v hacia el borde de arriba (en la hoja), n metros por encima
const enHoja = (u, v, n = 0) => [centroHoja[0] + u, centroHoja[1] + v * Math.sin(rad) + n * Math.cos(rad), centroHoja[2] - v * Math.cos(rad) + n * Math.sin(rad)];

export default {
  luz: { base: 'interior_calido', sol: { az: 205, el: 30, color: [1.0, 0.86, 0.6] }, grado: { saturacion: 1.18, contraste: 1.08 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: 7, fondo: 6, alto: 3.2,
    pared: '#17694a', zocalo: '#7a4a24', zocaloAlto: 0.9,
    suelo: tex.tablones({ color: '#5a3320', tablas: 9, metros: 2.2 }),
    techo: '#e6d2a4',
    sombra: true,
    huecos: [{ pared: 'fondo', x: -1.95, y: 0.95, ancho: 1.1, alto: 1.6 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 34, base: -2, color: '#b9a3c9', color2: '#e0b090', bruma: 0.35, semilla: 4 },
  ],
  marcas: {
    parker: [0, 0, -1.3], mateo: [1.2, 0, 1.2], lucia: [-0.3, 0, 1.3],
    contrato: [ESC.x, ESC.y + 0.1, ESC.z], saco: [0.78, 0.76, -0.6], escritorio: [-0.1, 0.75, -0.62],
    ventana: [-1.95, 1.8, -2.9], lampara: [-1.0, 0.76, -0.8],
    centro: [0.2, 0, -0.2],
  },
  piezas: [
    // suelo: alfombra bajo los clientes y el escritorio
    ['alfombra', { en: [0.2, 0.02, 0.4], ancho: 2.8, largo: 2.4, color: '#8e1f33', borde: '#e3b33d', motivo: '#5e1022' }],
    // pared del fondo
    ['ventana', { en: [-1.95, 0.95, -2.99], ancho: 1.1, alto: 1.6, marco: '#f2e6c8', cortinas: '#b5352f', id: 'ventana' }],
    ['oficina_persiana', { en: [-1.95, 2.5, -2.9], ancho: 1.0, alto: 1.5, baja: 0.5, id: 'persiana' }],
    ['cuadro', { en: [0, 2.1, -2.98], ancho: 1.7, alto: 1.05, tipo: 'paisaje', marco: '#c9962f', semilla: 7, id: 'cuadro_puente' }],
    ['oficina_rotulo', { en: [0, 2.93, -2.98], texto: 'OFICINA DEL PUENTE', ancho: 1.9, alto: 0.34, id: 'cartel' }],
    ['oficina_rayo', { en: [-0.2, 0.035, 1.0], ancho: 1.3, largo: 2.0, gira: [0, 20, 0], id: 'rayo' }],
    ['cuadro', { en: [2.75, 2.15, -2.98], ancho: 0.7, alto: 0.9, tipo: 'mapa', marco: '#6e4a2c', semilla: 3, id: 'mapa' }],
    ['reloj_pared', { en: [1.45, 2.55, -2.98], radio: 0.28, hora: 10.17, anda: false, id: 'reloj' }],
    ['archivador', { en: [-0.95, 0, -2.75], color: '#6d5a3c' }],
    ['jarron', { en: [-0.95, 1.33, -2.75] }],
    ['estanteria', { en: [1.5, 0, -2.8], ancho: 1.1, alto: 2.0, semilla: 4, id: 'estanteria' }],
    ['planta', { en: [2.45, 0, -2.6], alto: 1.5, semilla: 2 }],
    ['caja_fuerte', { en: [2.7, 0, -2.5], gira: -20 }],
    // paredes laterales
    ['estanteria', { en: [-3.3, 0, -1.4], gira: 90, ancho: 1.2, alto: 2.2, semilla: 9 }],
    ['planta', { en: [-3.1, 0, -2.6], alto: 1.3, semilla: 5 }],
    ['estante', { en: [-3.45, 1.9, 0.2], gira: 90 }],
    ['cuadro', { en: [-3.48, 1.9, 1.4], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'retrato', semilla: 2 }],
    ['estanteria', { en: [3.3, 0, -0.8], gira: -90, ancho: 1.2, alto: 2.2, semilla: 12 }],
    ['cuadro', { en: [3.48, 1.9, 0.9], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'abstracto', semilla: 6 }],
    ['papelera', { en: [1.15, 0, -1.9] }],
    // escritorio y lo que hay encima
    ['escritorio', { en: [-0.1, 0, -0.62], gira: 180, ancho: 2.2, fondo: 0.85, color: '#7d4a28', patas: '#3a2414', id: 'escritorio' }],
    ['silla_oficina', { en: [0, 0, -1.6], color: '#8e1f2f', base: '#2c2418', brazos: true, id: 'silla_parker' }],
    ['lampara', { en: [-0.95, 0.76, -0.8], tipo: 'mesa', color: '#1f7d56', fuerza: 1.4, alcance: 5, id: 'lampara' }],
    ['libros', { en: [-0.68, 0.76, -0.85], n: 5, semilla: 2 }],
    ['oficina_escritura', { en: [ESC.x, ESC.y, ESC.z], ancho: ESC.ancho, inclina: ESC.inc, id: 'contrato' }],
    ['oficina_sello', { en: enHoja(0.05, -0.28 * H, 0.025), ancho: 0.55, gira: [-(90 - ESC.inc), 0, 0], id: 'sello_falso' }],
    ['monedas', { en: [0.48, 0.76, -0.45], n: 18, tipo: 'pilas', id: 'monedas' }],
    ['saco_dinero', { en: [0.8, 0.76, -0.62], alto: 0.5, abierto: true, id: 'saco' }],
    ['vela', { en: [-1.1, 0.76, -0.4] }],
    // delante: las dos sillas de los clientes y un par de cosas más
    ['silla', { en: [2.0, 0, 0.5], gira: -20, color: '#8a5a30', cojin: '#b5352f', id: 'silla_mateo' }],
    ['silla', { en: [-0.85, 0, 0.5], gira: 15, color: '#8a5a30', cojin: '#b5352f', id: 'silla_lucia' }],
    ['lampara', { en: [1.5, 3.2, 0.1], tipo: 'techo', alto: 0.75, color: '#1f7d56', fuerza: 1.1, alcance: 7, id: 'lampara_techo' }],
    ['cortina', { en: [-3.1, 0, -2.97], ancho: 0.4, alto: 2.6, color: '#b5352f', abierta: false }],
    ['maceta', { en: [3.0, 0, 1.6] }],
  ],
  montar(plato) {
    const s = plato.piezas.sello_falso;
    if (s) { s.visible = false; plato.reposo(s, { visible: false }); }
  },
  banco: {
    centro: [0.2, 1.0, -0.4], amplitud: 6,
    figurantes: [[0, 0, -1.3], [1.2, 0, 1.2], [-0.3, 0, 1.3]],
    camaras: [
      { pos: [0.6, 1.7, 3.9], mira: [0.6, 1.2, -0.3], focal: 32 },
      { pos: [-0.15, 1.75, 1.0], mira: [-0.15, 0.85, -0.55], focal: 30 },
      { pos: [0.95, 1.3, 0.55], mira: [0.78, 0.95, -0.6], focal: 32 },
      { pos: [0.25, 1.35, 2.7], mira: [0, 1.3, -1.3], focal: 36 },
    ],
  },
};
