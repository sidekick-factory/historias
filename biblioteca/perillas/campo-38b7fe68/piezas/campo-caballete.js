import { Pieza, tex, hacer, registrar } from '../motor/src/motor.js';

// Caballete de campaña con el mapa de operaciones (tablero inclinado sobre trípode de madera).
registrar('campo_caballete', { mundo: 'comun', desc: 'Caballete de madera con un mapa grande (1,3 m de ancho, tablero a 1,5 m). Mira a +Z.', op: { ancho: 1.4, alto: 1.1, semilla: 3 } }, (o) => {
  const p = new Pieza('campo_caballete');
  const m = '#7a5230';
  for (const s of [-1, 1]) p.caja({ tam: [0.07, 1.75, 0.07], en: [s * (o.ancho / 2 - 0.1), 0, 0.12], gira: [0, 0, 0], color: m });
  p.caja({ tam: [0.07, 1.8, 0.07], en: [0, 0, -0.55], gira: [14, 0, 0], color: m });
  p.caja({ tam: [o.ancho + 0.1, 0.07, 0.07], en: [0, 0.7, 0.12], color: m });
  p.caja({ tam: [o.ancho + 0.2, 0.07, 0.18], en: [0, 0.62, 0.14], color: m });
  const mapa = hacer('cuadro', { ancho: o.ancho, alto: o.alto, tipo: 'mapa', semilla: o.semilla, marco: '#5b3a29' });
  p.pon(mapa, { en: [0, 1.25, 0.2], gira: [-6, 0, 0] });
  return p.fin();
});
