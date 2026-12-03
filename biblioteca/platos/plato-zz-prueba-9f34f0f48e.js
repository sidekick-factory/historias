import '../piezas/hielo.js';
export default {
  luz: 'dia', cielo: { nubes: 4 }, suelo: 'hierba',
  piezas: [
    ['barco_hielo', { en: [-2, 0, -6] }],
    ['hielo', { en: [-3.5, 0, 1] }],
    ['pila_hielo', { en: [-1.8, 0, 1], n: 6 }],
    ['aserrin', { en: [1, 0, 0.5], hielo: 3 }],
    ['cobija', { en: [3.2, 0, 1] }],
    ['calor', { en: [2.2, 1.6, 2] }],
  ],
  banco: { centro: [0, 0, -1], amplitud: 13 },
};
