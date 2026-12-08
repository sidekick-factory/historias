// Rayuela (avión) pintada en el suelo del patio (plató «patio»): casillas de colores con su raya blanca y el «cielo» en
// medio círculo al final. A lo largo de X (empieza en x = 0 y avanza hacia +X); va pegada al suelo (1,5 cm), sin tinta.
//   ['patio_rayuela', { en: [2, 0, 1.6] }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('patio_rayuela', {
  mundo: 'comun',
  desc: 'Rayuela pintada en el suelo, a lo largo de X (unos 4 m), pegada al suelo y sin tinta.',
  op: { casilla: 0.5, colores: ['#ff6b5a', '#ffd23f', '#5ec26a', '#58b6ff', '#b07cff', '#ff9f3a'], raya: '#fbf7ee' },
}, (o) => {
  const p = new Pieza('patio_rayuela', { tinta: 'suelo' });
  const c = o.casilla, y = 0.012, g = 0.045;
  const filas = [1, 2, 1, 2, 1, 2];
  let x = 0, k = 0;
  const casilla = (cx, cz) => {
    p.plano({ suelo: true, tam: [c, c], en: [cx, y + 0.002, cz], color: o.colores[k++ % o.colores.length], tinta: false, sombra: false });
    p.plano({ suelo: true, tam: [c + g, c + g], en: [cx, y, cz], color: o.raya, tinta: false, sombra: false });
  };
  for (const n of filas) {
    if (n === 1) casilla(x + c / 2, 0);
    else { casilla(x + c / 2, -c / 2 - g / 2); casilla(x + c / 2, c / 2 + g / 2); }
    x += c + g;
  }
  // el cielo: medio círculo
  p.cilindro({ radio: c * 1.05, alto: 0.004, arco: 180, en: [x - g / 2, y + 0.002, 0], color: '#58b6ff', tinta: false, sombra: false, lados: 24 });
  p.cilindro({ radio: c * 1.05 + g, alto: 0.004, arco: 180, en: [x - g, y - 0.002, 0], color: o.raya, tinta: false, sombra: false, lados: 24 });
  return p.fin();
});
