// Vigas de madera y moldura del techo de la sala, y la prolongación de suelo, techo y paredes laterales hacia la cámara
// (la sala del motor no tiene pared de frente: sin esto, un plano general ve el borde del techo y el vacío).
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('sala_vigas', {
  mundo: 'comun',
  desc: 'Vigas de techo cruzadas, moldura perimetral y prolongación hacia +Z (`extiende` m más allá de la sala) de suelo, techo y paredes laterales. `ancho`, `fondo` y `y` (altura del techo) de la sala; origen en el centro de la sala.',
  op: { ancho: 9, fondo: 5.6, y: 4.4, color: '#6a3a20', extiende: 7, techo: '#d9b58a', pared: { color: '#b8643a', color2: '#9e5230', rayas: 10, metros: 1.5 }, suelo: '#8a5530' },
}, (o) => {
  const p = new Pieza('sala_vigas');
  const W = o.ancho, D = o.fondo, y = o.y - 0.24, F = D / 2, L = o.extiende;
  for (let i = -2; i <= 2; i++) p.caja({ tam: [0.26, 0.24, D + L], en: [i * (W / 5), y, L / 2], color: o.color });
  for (const z of [-D / 4, D / 4, D / 4 + 2.6, D / 4 + 5.2]) p.caja({ tam: [W, 0.2, 0.22], en: [0, y - 0.02, z], color: o.color });
  // moldura
  p.caja({ tam: [W, 0.16, 0.12], en: [0, o.y - 0.16, -F + 0.06], color: '#d9b36a' });
  for (const s of [-1, 1]) p.caja({ tam: [0.12, 0.16, D + L], en: [s * (W / 2 - 0.06), o.y - 0.16, L / 2], color: '#d9b36a' });
  // prolongación hacia la cámara
  if (L > 0) {
    p.caja({ tam: [W + 0.5, 0.1, L], en: [0, o.y, F + L / 2], color: o.techo, tinta: false });
    p.caja({ tam: [W, 0.06, L], en: [0, -0.06, F + L / 2], textura: tex.tablones({ color: o.suelo }), tinta: false });
    for (const s of [-1, 1]) {
      p.caja({ tam: [0.25, o.y, L], en: [s * (W / 2 + 0.125), 0, F + L / 2], textura: tex.papel(o.pared), tinta: false });
      p.caja({ tam: [0.06, 0.95, L], en: [s * (W / 2 - 0.03), 0, F + L / 2], color: '#5a3320', tinta: false });
    }
  }
  return p.fin();
});
