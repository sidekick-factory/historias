// Plató «opera»: el palco de Ella en la Ópera, con la herradura de palcos detrás. Plano 12 (planos.md).
// Piezas propias: opera-palco (id palco) y opera-teatro (las dejó el primer constructor; este fichero, el director).
import '../piezas/opera-palco.js';
import '../piezas/opera-teatro.js';

const PUBLICO = { cuerpo: 'tubo', ropa: { color: '#2f3f66', patron: 'traje' }, sombrero: 'chistera',
  variantes: { sombreros: ['chistera', null, null, 'boina'], colores: ['#2f3f66', '#f2c230', '#2fa866', '#8e5bd6', '#5fc4e8', '#e8603c'] } };
const palcos = (y, z, n, semilla) => ({ tipo: 'fila', en: [-6, y, z], hasta: [6, y, z], n, mira: 'mezcla', semilla, variantes: 6,
  base: PUBLICO, estado: { expresion: 'contento' } });

export default {
  luz: 'interior_calido',
  suelo: '#3e0a16',
  marcas: { ella: [0, 0, 0] },
  piezas: [
    ['opera-palco', { en: 'ella', id: 'palco' }],
    ['opera-teatro', { en: [0, 0, -2] }],
    ['lampara', { en: [0, 10.4, -11], tipo: 'techo', alto: 1.6, escala: 2.6, color: '#f2c230', fuerza: 2.2, alcance: 16 }],
  ],
  multitudes: {
    piso2: palcos(1.4, -17.4, 9, 3),
    piso3: palcos(4.4, -17.4, 9, 6),
  },
  banco: { centro: [0, 1.2, 0], amplitud: 6, figurantes: [[0, 0, 0], [0.8, 0, 0]],
           camaras: [{ a: [0, 1.3, 0], plano: 'medio', lado: 8, focal: 35 }, { pos: [0.4, 1.2, 4.2], mira: [0, 1.5, -6], focal: 28 }] },
};
