// Plató «techo» (planos 9 y 18): el techo de un tanque alto (radio 4, alto 9), con la escotilla abierta hacia delante,
// la barandilla roja y, más abajo, la granja de tanques y la bahía. Luz `dia` (9) y `noche` (18).
// Techo cónico: en z = 2.4 (la marca `obrero`) la chapa está a y ≈ 9.65. La escotilla (z 1.8, y ≈ 10.1) deja ver el aceite dorado.
import '../piezas/tanque.js';
import '../piezas/techo-cinta.js';
import '../piezas/granja-tuberia.js';
import { Pieza } from '../motor/src/motor.js';

const mar = () => { const p = new Pieza('orilla', { tinta: 'suelo' }); p.caja({ tam: [900, 2, 40], en: [0, -1, 0], color: '#7f8db0' }); return p.fin(); };

export default {
  luz: { base: 'dia', sol: { az: 40, el: 38 } },
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'hormigon', color: '#c9c1b2' } },
  fondos: [
    { tipo: 'ciudad', distancia: 380, alto: 70, base: -2, color: '#5d6fb0', luces: true, encendidas: 0.3, semilla: 7 },
  ],
  marcas: {
    obrero: [-0.9, 9.62, 2.5],        // el obrero, junto a la escotilla (a su izquierda), sobre la chapa del techo
    asomado: [0.9, 9.9, 2.3],         // el inspector, inclinado sobre la escotilla
    escotilla: [0, 10.1, 1.8],        // la boca de la escotilla
    mano: [-0.55, 10.7, 2.1],         // el carrete en la mano del obrero
  },
  piezas: [
    // el tanque del techo (id `t`) y la cinta que baja por la escotilla (id `cintaT`)
    ['tanque', { id: 't', en: [0, 0, 0], radio: 4, alto: 9, abierta: 70, rotulo: 'SALAD OIL', escalera: 28 }],
    ['techo_cinta', { id: 'cintaT', en: [0, 0, 0] }],
    // la granja de tanques, más bajos, a los pies
    ['tanque', { en: [-14, 0, -14], radio: 3.6, alto: 6.5, rotulo: false, escalera: 20, franja: '#3fae6a' }],
    ['tanque', { en: [12, 0, -13], radio: 3.6, alto: 7, rotulo: 'SALAD OIL', escalera: -20 }],
    ['tanque', { en: [-2, 0, -26], radio: 4, alto: 6, rotulo: false, escalera: 10, franja: '#e0463a' }],
    ['tanque', { en: [-22, 0, -30], radio: 3.4, alto: 6, rotulo: false, escalera: 0 }],
    ['tanque', { en: [20, 0, -29], radio: 3.6, alto: 6.5, rotulo: false, escalera: 0, franja: '#3d7fd9' }],
    ['tanque', { en: [-12, 0, 16], radio: 3.2, alto: 5.5, rotulo: false, escalera: 30 }],
    ['tanque', { en: [13, 0, 17], radio: 3.2, alto: 6, rotulo: false, escalera: -30, franja: '#3fae6a' }],
    ['granja_tuberia', { puntos: [[-10.4, 1.4, -14], [8.4, 1.4, -13]], radio: 0.22, color: '#a3acbb', bridas: 1.03, soportes: 3 }],
    ['granja_tuberia', { puntos: [[-30, 1.0, -40], [34, 1.0, -40]], radio: 0.22, color: '#f2c230', soportes: 5 }],
    ['camino', { en: [0, 0.012, 14], largo: 30, ancho: 4, textura: 'hormigon', color: '#d9d6d0' }],
    ['farola', { en: [6, 0, 8], alto: 5 }],
    ['furgoneta', { en: [-5, 0, 21], gira: 20, color: '#f2c230', rotulo: 'SALAD OIL', colorRotulo: '#c0392b' }],
    // la bahía y Nueva York
    ['mar', { en: [0, 0, -186], ancho: 700, color: '#2b86d6' }],
    [mar, { en: [0, 0, -310] }],
    ['rascacielos', { en: [-90, 0, -300], escala: 0.8, semilla: 1, color: '#4a6fb5', encendidas: 0.2 }],
    ['rascacielos', { en: [-30, 0, -306], escala: 1.3, semilla: 2, color: '#3f5f9a', encendidas: 0.2 }],
    ['rascacielos', { en: [20, 0, -300], escala: 1.5, semilla: 4, color: '#5a7cc0', encendidas: 0.2 }],
    ['rascacielos', { en: [70, 0, -308], escala: 1.0, semilla: 6, color: '#3f6f8a', encendidas: 0.2 }],
  ],
  banco: {
    centro: [0, 9, 0],
    amplitud: 12,
    figurantes: [[-0.9, 9.62, 2.5], [0.9, 9.9, 2.3]],
    camaras: [
      { a: [-0.9, 10.5, 2.5], plano: 'entero', lado: 15, altura: 10, focal: 35 },
      { a: [0, 10.1, 1.8], plano: 'medio', lado: 0, altura: 55, focal: 35 },
      { pos: [0, 16, 22], mira: [0, 6, -6], focal: 28 },
    ],
  },
};
