import '../piezas/velero_dos_mastiles.js';

export default {
  luz: { base: 'atardecer', sol: { az: 120, el: 9 } },
  cielo: { nubes: 8 },
  suelo: '#1d4a8c',
  fondos: [
    { tipo: 'colinas', distancia: 320, alto: 50, base: -3, color: '#2a4a8a', bruma: 0.4 },
    { tipo: 'pueblo', distancia: 200, alto: 22, base: -1, color: '#e0763a', color2: '#2b3f7a', luces: true, encendidas: 0.5 },
  ],
  marcas: { centro: [0, 0, 1.5], pasarela: [-3, 0, -2], barco: [3.5, 0, -2.5], baules: [-6, 0, 1.5] },
  piezas: [
    ['mar', { en: [0, -0.7, -60] }],
    ['velero_dos_mastiles', { en: [1.5, -0.2, -9.5], id: 'velero' }],
    ['caja', { tam: [18, 0.4, 10], en: [0, -0.4, 0], tipo: 'madera', id: 'muelle' }],
    ['barril', { en: [6, 0, -2.5], id: 'barriles' }],
    ['barril', { en: [7, 0, -1.8], escala: 0.9 }],
    ['barril', { en: [6.6, 1, -2.2], escala: 0.9 }],
    ['cofre', { en: [-6.8, 0, 0.5], id: 'baules' }],
    ['cofre', { en: [-5.3, 0, 0.3], gira: 15, escala: 0.9 }],
    ['caja', { en: [-6, 0, 2.5], tam: [1, 0.7, 0.8] }],
    ['caja', { en: [-3.8, 0, -3.2], tam: 0.8 }],
    ['cartel', { en: [-8, 0, 3], texto: 'MUELLE', id: 'cartel_muelle' }],
    ['farola', { en: [8, 0, 3] }],
    ['farola', { en: [-8.5, 0, -3.5] }],
  ],
  montar(plato) {
    plato.pon(['caja', { tam: [1.3, 0.1, 3.2], en: [-3, 0.9, -5.4], gira: [-20, 0, 0], tipo: 'madera', id: 'pasarela' }]);
  },
  banco: { centro: [0, 2, -4], amplitud: 16 },
};
